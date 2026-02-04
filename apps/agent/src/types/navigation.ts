/**
 * Navigation Type Definitions
 */

import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { DrawerScreenProps } from '@react-navigation/drawer';

// Root Stack
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainDrawerParamList>;
};

// Auth Stack
export type AuthStackParamList = {
  Welcome: undefined;
  PhoneLogin: undefined;
  OTPVerify: { phone: string; tempToken?: string };
  Register: { phone: string; tempToken: string };
  ReferralCode: { phone: string; tempToken: string };
};

// Main Drawer
export type MainDrawerParamList = {
  MainTabs: NavigatorScreenParams<MainTabsParamList>;
  Profile: undefined;
  BankDetails: undefined;
  Settings: undefined;
  Help: undefined;
};

// Main Tabs
export type MainTabsParamList = {
  Dashboard: undefined;
  Performance: undefined;
  Portfolio: undefined;
  Documents: undefined;
};

// Modal Stacks (presented modally)
export type KYCFlowStackParamList = {
  Step1_SessionSetup: { sessionId?: string };
  Step2_BasicInfo: { sessionId: string };
  Step3_DocumentCapture: { sessionId: string };
  Step4_OCRReview: { sessionId: string };
  Step5_Questionnaire: { sessionId: string };
  Step6_Liveness: { sessionId: string };
  Step7_FaceMatch: { sessionId: string };
  Step8_ConsentSignature: { sessionId: string };
};

// Screen Props
export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type MainTabsScreenProps<T extends keyof MainTabsParamList> = BottomTabScreenProps<
  MainTabsParamList,
  T
>;

export type MainDrawerScreenProps<T extends keyof MainDrawerParamList> = DrawerScreenProps<
  MainDrawerParamList,
  T
>;

export type KYCFlowScreenProps<T extends keyof KYCFlowStackParamList> = NativeStackScreenProps<
  KYCFlowStackParamList,
  T
>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
