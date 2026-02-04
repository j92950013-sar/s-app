# 08 — OCR ENGINE

## 8.1 Architecture

```
Document Image → Document Scanner → Cropped Image → Compress
    ↓
ML Kit OCR (Primary, fast) → Raw Text + Bounding Boxes
    ↓
Field Extraction Engine → Regex + Position Heuristics
    ↓
Confidence Scoring → Per-field confidence
    ↓
Auto-Fill Form → Agent Verification UI
    ↓
If confidence < 75% → Tesseract OCR (Fallback, accurate)
    ↓
Final Verified Data → Stored in database
```

## 8.2 ML Kit Implementation

```typescript
// services/ocr/mlkitOCR.ts
import MlkitOcr from 'react-native-mlkit-ocr';

export interface OCRBlock {
  text: string;
  lines: {
    text: string;
    elements: {
      text: string;
      frame: { x: number; y: number; width: number; height: number };
    }[];
  }[];
}

export interface OCRResult {
  rawText: string;
  blocks: OCRBlock[];
  processingTimeMs: number;
}

export async function performOCR(imageUri: string): Promise<OCRResult> {
  const startTime = Date.now();
  
  const result = await MlkitOcr.detectFromUri(imageUri);
  
  const rawText = result
    .map(block => block.text)
    .join('\n');
  
  return {
    rawText,
    blocks: result,
    processingTimeMs: Date.now() - startTime,
  };
}
```

## 8.3 Tesseract Fallback

```typescript
// services/ocr/tesseractOCR.ts
import TesseractOcr, { LANG_ENGLISH } from 'react-native-tesseract-ocr';

export async function performTesseractOCR(imageUri: string): Promise<string> {
  const tessOptions = {
    // Higher accuracy mode
    psm: 6,  // Assume uniform block of text
    oem: 1,  // LSTM neural net mode
  };
  
  const text = await TesseractOcr.recognize(imageUri, LANG_ENGLISH, tessOptions);
  return text;
}
```

## 8.4 Field Extraction — Regex Patterns Per Document

### PAN Card
```typescript
// services/ocr/extractors/panExtractor.ts

export interface PANFields {
  name: string | null;
  fathersName: string | null;
  dob: string | null;
  panNumber: string | null;
}

export function extractPANFields(rawText: string): PANFields {
  const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
  
  // PAN Number: 5 letters + 4 digits + 1 letter (e.g., ABCDE1234F)
  const panRegex = /\b([A-Z]{5}[0-9]{4}[A-Z])\b/;
  const panMatch = rawText.match(panRegex);
  
  // Date of Birth: DD/MM/YYYY or DD-MM-YYYY
  const dobRegex = /(\d{2})[\/\-](\d{2})[\/\-](\d{4})/;
  const dobMatch = rawText.match(dobRegex);
  
  // Name extraction: Usually the line after "GOVT OF INDIA" or "INCOME TAX"
  // and before "Father's Name" or DOB
  let name: string | null = null;
  let fathersName: string | null = null;
  
  const govtIndex = lines.findIndex(l => 
    /GOVT|GOVERNMENT|INCOME\s*TAX|PERMANENT/i.test(l)
  );
  
  // Name is typically 2-3 lines below header
  for (let i = govtIndex + 1; i < lines.length; i++) {
    const line = lines[i];
    // Skip known headers
    if (/GOVT|INCOME|PERMANENT|TAX|DEPARTMENT|INDIA/i.test(line)) continue;
    // Skip PAN number line
    if (panRegex.test(line)) continue;
    // Skip date line
    if (dobRegex.test(line)) continue;
    // Skip "Signature" line
    if (/signature/i.test(line)) continue;
    
    // First valid name line is cardholder name
    if (!name && /^[A-Z\s]{3,}$/.test(line)) {
      name = line.replace(/\s+/g, ' ').trim();
      continue;
    }
    // Second valid name line is father's name
    if (name && !fathersName && /^[A-Z\s]{3,}$/.test(line)) {
      fathersName = line.replace(/\s+/g, ' ').trim();
      break;
    }
  }
  
  return {
    name,
    fathersName,
    dob: dobMatch ? `${dobMatch[3]}-${dobMatch[2]}-${dobMatch[1]}` : null,  // ISO format
    panNumber: panMatch ? panMatch[1] : null,
  };
}
```

### Aadhaar Card (Front)
```typescript
// services/ocr/extractors/aadhaarFrontExtractor.ts

export interface AadhaarFrontFields {
  name: string | null;
  dob: string | null;
  gender: string | null;
  aadhaarNumber: string | null;
}

export function extractAadhaarFrontFields(rawText: string): AadhaarFrontFields {
  const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
  
  // Aadhaar Number: 12 digits, usually with spaces (XXXX XXXX XXXX)
  const aadhaarRegex = /(\d{4}\s?\d{4}\s?\d{4})/;
  const aadhaarMatch = rawText.match(aadhaarRegex);
  
  // DOB: DD/MM/YYYY or "Date of Birth" prefix
  const dobRegex = /(?:DOB|Date\s*of\s*Birth|Birth)[:\s]*(\d{2})[\/\-](\d{2})[\/\-](\d{4})/i;
  const dobMatch = rawText.match(dobRegex);
  // Fallback: any date pattern
  const dobFallback = rawText.match(/(\d{2})[\/\-](\d{2})[\/\-](\d{4})/);
  
  // Gender
  const genderRegex = /\b(Male|Female|MALE|FEMALE|Transgender)\b/i;
  const genderMatch = rawText.match(genderRegex);
  
  // Name: Line after "Government of India" and before DOB/Gender
  let name: string | null = null;
  const govtIndex = lines.findIndex(l => 
    /Government|Unique|aadhaar|UIDAI|भारत/i.test(l)
  );
  
  for (let i = Math.max(govtIndex + 1, 0); i < lines.length; i++) {
    const line = lines[i];
    if (/Government|Unique|aadhaar|UIDAI|DOB|Male|Female|\d{4}\s?\d{4}/i.test(line)) continue;
    if (/^[A-Z][a-z]+(\s[A-Z][a-z]+){1,3}$/.test(line) || /^[A-Z\s]{4,}$/.test(line)) {
      name = line;
      break;
    }
  }
  
  const dob = dobMatch 
    ? `${dobMatch[3]}-${dobMatch[2]}-${dobMatch[1]}` 
    : dobFallback 
      ? `${dobFallback[3]}-${dobFallback[2]}-${dobFallback[1]}` 
      : null;
  
  return {
    name,
    dob,
    gender: genderMatch ? genderMatch[1].charAt(0).toUpperCase() + genderMatch[1].slice(1).toLowerCase() : null,
    aadhaarNumber: aadhaarMatch ? aadhaarMatch[1].replace(/\s/g, '') : null,
  };
}
```

### Aadhaar Card (Back)
```typescript
// services/ocr/extractors/aadhaarBackExtractor.ts

export interface AadhaarBackFields {
  address: string | null;
  pincode: string | null;
  aadhaarNumber: string | null;  // Sometimes also on back
}

export function extractAadhaarBackFields(rawText: string): AadhaarBackFields {
  const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
  
  // Pincode: 6-digit number (Indian postal code)
  const pincodeRegex = /\b(\d{6})\b/;
  const pincodeMatch = rawText.match(pincodeRegex);
  
  // Aadhaar number (if visible on back)
  const aadhaarRegex = /(\d{4}\s?\d{4}\s?\d{4})/;
  const aadhaarMatch = rawText.match(aadhaarRegex);
  
  // Address: Everything between "Address:" and the pincode/VID
  let address: string | null = null;
  const addressStart = lines.findIndex(l => /^Address|^पता/i.test(l));
  
  if (addressStart >= 0) {
    const addressLines: string[] = [];
    for (let i = addressStart; i < lines.length; i++) {
      const line = lines[i].replace(/^Address[:\s]*/i, '').trim();
      if (!line) continue;
      if (/VID|vid|\d{4}\s\d{4}\s\d{4}/.test(line)) break;
      addressLines.push(line);
    }
    address = addressLines.join(', ');
  } else {
    // Fallback: take all text before pincode
    const allText = lines.filter(l => !/aadhaar|UIDAI|VID/i.test(l)).join(', ');
    if (pincodeMatch) {
      const idx = allText.indexOf(pincodeMatch[1]);
      address = allText.substring(0, idx + 6).trim();
    }
  }
  
  return {
    address,
    pincode: pincodeMatch ? pincodeMatch[1] : null,
    aadhaarNumber: aadhaarMatch ? aadhaarMatch[1].replace(/\s/g, '') : null,
  };
}
```

### Driving License (Front)
```typescript
// services/ocr/extractors/dlFrontExtractor.ts

export interface DLFrontFields {
  name: string | null;
  dob: string | null;
  dlNumber: string | null;
  issueDate: string | null;
  validUntil: string | null;
  bloodGroup: string | null;
}

export function extractDLFrontFields(rawText: string): DLFrontFields {
  // DL Number: State code + digits (e.g., WB-1234567890123, KA01-20220001234)
  const dlRegex = /([A-Z]{2}[-\s]?\d{2}[-\s]?\d{4,}[-\s]?\d{4,})/i;
  const dlMatch = rawText.match(dlRegex);
  
  // Dates
  const dateRegex = /(\d{2})[\/\-](\d{2})[\/\-](\d{4})/g;
  const dates = [...rawText.matchAll(dateRegex)].map(m => ({
    raw: m[0],
    iso: `${m[3]}-${m[2]}-${m[1]}`
  }));
  
  // Blood group
  const bgRegex = /\b(A|B|AB|O)[+-]\b/;
  const bgMatch = rawText.match(bgRegex);
  
  // Name: Line containing "Name" prefix or first capitalized name line
  const nameRegex = /(?:Name|नाम)[:\s]*(.+)/i;
  const nameMatch = rawText.match(nameRegex);
  
  return {
    name: nameMatch ? nameMatch[1].trim() : null,
    dob: dates.length > 0 ? dates[0].iso : null,
    dlNumber: dlMatch ? dlMatch[1].replace(/\s/g, '') : null,
    issueDate: dates.length > 1 ? dates[1].iso : null,
    validUntil: dates.length > 2 ? dates[2].iso : null,
    bloodGroup: bgMatch ? bgMatch[0] : null,
  };
}
```

### Passport
```typescript
// services/ocr/extractors/passportExtractor.ts

export interface PassportFields {
  name: string | null;
  surname: string | null;
  dob: string | null;
  passportNumber: string | null;
  issueDate: string | null;
  expiryDate: string | null;
  placeOfBirth: string | null;
  nationality: string | null;
}

export function extractPassportFields(rawText: string): PassportFields {
  // Passport number: 1 letter + 7 digits (Indian passport: e.g., L1234567)
  const passportRegex = /\b([A-Z]\d{7})\b/;
  const passportMatch = rawText.match(passportRegex);
  
  // MRZ (Machine Readable Zone) — bottom of passport
  // P<INDLASTNAME<<FIRSTNAME<MIDDLENAME<<<<<<<<<<<
  // L1234567<7IND9003201M3012319<<<<<<<<<<<<<<06
  const mrzRegex = /P<IND([A-Z]+)<<([A-Z]+)/;
  const mrzMatch = rawText.match(mrzRegex);
  
  // Dates
  const dateRegex = /(\d{2})[\/\-](\d{2})[\/\-](\d{4})/g;
  const dates = [...rawText.matchAll(dateRegex)].map(m => ({
    raw: m[0],
    iso: `${m[3]}-${m[2]}-${m[1]}`
  }));
  
  return {
    name: mrzMatch ? mrzMatch[2].replace(/<+/g, ' ').trim() : null,
    surname: mrzMatch ? mrzMatch[1].replace(/<+/g, ' ').trim() : null,
    dob: dates.length > 0 ? dates[0].iso : null,
    passportNumber: passportMatch ? passportMatch[1] : null,
    issueDate: dates.length > 1 ? dates[1].iso : null,
    expiryDate: dates.length > 2 ? dates[2].iso : null,
    placeOfBirth: null,  // Complex to extract, rely on agent
    nationality: 'Indian',
  };
}
```

## 8.5 Master Extraction Router

```typescript
// services/ocr/extractFields.ts
import { extractPANFields } from './extractors/panExtractor';
import { extractAadhaarFrontFields } from './extractors/aadhaarFrontExtractor';
import { extractAadhaarBackFields } from './extractors/aadhaarBackExtractor';
import { extractDLFrontFields } from './extractors/dlFrontExtractor';
import { extractPassportFields } from './extractors/passportExtractor';

export function extractFieldsFromOCR(documentType: string, rawText: string) {
  switch (documentType) {
    case 'pan_card':
      return { type: 'pan_card', fields: extractPANFields(rawText) };
    case 'aadhaar_front':
      return { type: 'aadhaar_front', fields: extractAadhaarFrontFields(rawText) };
    case 'aadhaar_back':
      return { type: 'aadhaar_back', fields: extractAadhaarBackFields(rawText) };
    case 'driving_license_front':
      return { type: 'driving_license_front', fields: extractDLFrontFields(rawText) };
    case 'passport_front':
      return { type: 'passport_front', fields: extractPassportFields(rawText) };
    default:
      return { type: documentType, fields: { rawText } };
  }
}
```

## 8.6 Confidence Scoring

```typescript
// services/ocr/confidence.ts

export function calculateFieldConfidence(
  ocrText: string,
  expectedPattern: RegExp,
  fieldValue: string | null
): number {
  if (!fieldValue) return 0;
  
  let confidence = 50; // Base
  
  // Pattern match bonus
  if (expectedPattern.test(fieldValue)) confidence += 30;
  
  // Length sanity check
  if (fieldValue.length >= 2 && fieldValue.length <= 100) confidence += 10;
  
  // No garbage characters
  if (!/[^A-Za-z0-9\s\/\-.,]/.test(fieldValue)) confidence += 10;
  
  return Math.min(confidence, 100);
}

export function getConfidenceLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 90) return 'high';
  if (score >= 75) return 'medium';
  return 'low';
}

// Color mapping for UI
export const CONFIDENCE_COLORS = {
  high: '#22C55E',    // Green
  medium: '#F59E0B',  // Amber/Yellow
  low: '#EF4444',     // Red
};
```

## 8.7 Complete OCR Pipeline

```typescript
// services/ocr/ocrPipeline.ts

import { performOCR } from './mlkitOCR';
import { performTesseractOCR } from './tesseractOCR';
import { extractFieldsFromOCR } from './extractFields';

export async function processDocument(
  imageUri: string,
  documentType: string
): Promise<{
  rawText: string;
  fields: Record<string, any>;
  confidence: number;
  engine: 'ml_kit' | 'tesseract';
}> {
  // Step 1: ML Kit OCR (fast)
  const mlKitResult = await performOCR(imageUri);
  let fields = extractFieldsFromOCR(documentType, mlKitResult.rawText);
  
  // Step 2: Check if key fields were extracted
  const fieldValues = Object.values(fields.fields);
  const extractedCount = fieldValues.filter(v => v !== null).length;
  const totalFields = fieldValues.length;
  const extractionRate = extractedCount / totalFields;
  
  // Step 3: If less than 60% fields extracted, try Tesseract
  if (extractionRate < 0.6) {
    const tesseractText = await performTesseractOCR(imageUri);
    const tesseractFields = extractFieldsFromOCR(documentType, tesseractText);
    
    // Merge: prefer Tesseract for missing fields
    const mergedFields = { ...fields.fields };
    for (const [key, value] of Object.entries(tesseractFields.fields)) {
      if (mergedFields[key] === null && value !== null) {
        mergedFields[key] = value;
      }
    }
    
    return {
      rawText: mlKitResult.rawText + '\n---TESSERACT---\n' + tesseractText,
      fields: mergedFields,
      confidence: Math.round(extractionRate * 100),
      engine: 'tesseract',
    };
  }
  
  return {
    rawText: mlKitResult.rawText,
    fields: fields.fields,
    confidence: Math.round(extractionRate * 100),
    engine: 'ml_kit',
  };
}
```

## 8.8 Auto-Fill Mapping

```typescript
// services/ocr/autoFill.ts

// Maps OCR extracted fields to the KYC form fields
export function mapOCRToFormFields(
  documentResults: Array<{ type: string; fields: Record<string, any> }>
): Record<string, string> {
  const formData: Record<string, string> = {};
  
  for (const doc of documentResults) {
    switch (doc.type) {
      case 'pan_card':
        if (doc.fields.name) formData.investor_name = doc.fields.name;
        if (doc.fields.fathersName) formData.father_name = doc.fields.fathersName;
        if (doc.fields.dob) formData.investor_dob = doc.fields.dob;
        if (doc.fields.panNumber) formData.investor_pan = doc.fields.panNumber;
        break;
        
      case 'aadhaar_front':
        if (!formData.investor_name && doc.fields.name) formData.investor_name = doc.fields.name;
        if (!formData.investor_dob && doc.fields.dob) formData.investor_dob = doc.fields.dob;
        if (doc.fields.gender) formData.investor_gender = doc.fields.gender;
        if (doc.fields.aadhaarNumber) formData.aadhaar_last_four = doc.fields.aadhaarNumber.slice(-4);
        break;
        
      case 'aadhaar_back':
        if (doc.fields.address) formData.investor_address = doc.fields.address;
        if (doc.fields.pincode) formData.investor_pincode = doc.fields.pincode;
        break;
        
      case 'driving_license_front':
        if (!formData.investor_name && doc.fields.name) formData.investor_name = doc.fields.name;
        if (!formData.investor_dob && doc.fields.dob) formData.investor_dob = doc.fields.dob;
        break;
        
      case 'passport_front':
        if (!formData.investor_name && doc.fields.name) {
          formData.investor_name = [doc.fields.name, doc.fields.surname].filter(Boolean).join(' ');
        }
        if (!formData.investor_dob && doc.fields.dob) formData.investor_dob = doc.fields.dob;
        break;
    }
  }
  
  return formData;
}
```

## 8.9 Tesseract Language Data Setup

```
android/app/src/main/assets/tessdata/
├── eng.traineddata     (~10MB — English)
├── hin.traineddata     (~15MB — Hindi, for bilingual documents)
└── osd.traineddata     (~10MB — Orientation and Script Detection)
```

Download from: https://github.com/tesseract-ocr/tessdata

For iOS: Add `.traineddata` files to the app bundle resources.
