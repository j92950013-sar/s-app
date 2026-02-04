# HDFC Bank Style UI Components

Reusable UI components for building consistent HDFC Bank-style interfaces.

## Components

### BalanceCard

A blue card component for displaying account balance information.

**Props:**
- `title` (string, required): The card title/label
- `balance` (string, required): The balance amount to display (e.g., "₹ 1,23,456.78")
- `accountType` (string, optional): Account type label (e.g., "Savings Account")
- `onMenuPress` (function, optional): Callback when the 3-dot menu is pressed

**Features:**
- Toggle balance visibility with eye icon
- 3-dot menu button
- Blue gradient background (brandBlue)

**Example:**
```tsx
<BalanceCard
  title="Available Balance"
  balance="₹ 1,23,456.78"
  accountType="Savings Account"
  onMenuPress={() => console.log('Menu pressed')}
/>
```

---

### ActionButton

A vertical action button with an icon and label.

**Props:**
- `icon` (LucideIcon, required): Icon component from lucide-react-native
- `label` (string, required): Text label displayed below the icon
- `onPress` (function, required): Callback when button is pressed
- `iconColor` (string, optional): Icon color (default: actionBlue)
- `iconBackgroundColor` (string, optional): Icon background color (default: paleBlue)

**Features:**
- Round icon background
- Label with ellipsis for long text
- Customizable colors

**Example:**
```tsx
import { Send, CreditCard, User } from 'lucide-react-native';

<ActionButton
  icon={Send}
  label="Send Money"
  onPress={() => navigate('SendMoney')}
/>

<ActionButton
  icon={CreditCard}
  label="Pay Bills"
  onPress={() => navigate('PayBills')}
/>
```

---

### ActionGrid

A container component for displaying action buttons in a 3-column grid.

**Props:**
- `title` (string, required): Section title
- `children` (ReactNode, required): Child components (typically ActionButtons)
- `showMore` (boolean, optional): Whether to show the "More" button (default: false)
- `onMorePress` (function, optional): Callback when "More" button is pressed

**Features:**
- Automatic 3-column layout
- Section header with title
- Optional "More" button with chevron icon
- Responsive grid layout

**Example:**
```tsx
import { Send, CreditCard, User, Smartphone, FileText, Gift } from 'lucide-react-native';

<ActionGrid
  title="Quick Actions"
  showMore={true}
  onMorePress={() => navigate('AllActions')}
>
  <View style={{ width: '33.33%', paddingHorizontal: 8 }}>
    <ActionButton icon={Send} label="Send Money" onPress={() => {}} />
  </View>
  <View style={{ width: '33.33%', paddingHorizontal: 8 }}>
    <ActionButton icon={CreditCard} label="Pay Bills" onPress={() => {}} />
  </View>
  <View style={{ width: '33.33%', paddingHorizontal: 8 }}>
    <ActionButton icon={User} label="Profile" onPress={() => {}} />
  </View>
  <View style={{ width: '33.33%', paddingHorizontal: 8 }}>
    <ActionButton icon={Smartphone} label="Recharge" onPress={() => {}} />
  </View>
  <View style={{ width: '33.33%', paddingHorizontal: 8 }}>
    <ActionButton icon={FileText} label="Statement" onPress={() => {}} />
  </View>
  <View style={{ width: '33.33%', paddingHorizontal: 8 }}>
    <ActionButton icon={Gift} label="Rewards" onPress={() => {}} />
  </View>
</ActionGrid>
```

---

### QuickAccessCard

A white card container for displaying icon buttons in a horizontal row.

**Props:**
- `children` (ReactNode, required): Child components
- `style` (ViewStyle, optional): Additional styles to apply

**Features:**
- White background with subtle shadow
- Horizontal layout with space-around alignment
- Rounded corners
- Consistent with HDFC card style

**Example:**
```tsx
import { Smartphone, CreditCard, FileText, Gift } from 'lucide-react-native';

<QuickAccessCard>
  <TouchableOpacity style={styles.quickButton}>
    <View style={styles.quickIconContainer}>
      <Smartphone size={24} color={colors.actionBlue} />
    </View>
    <Text style={styles.quickLabel}>Recharge</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.quickButton}>
    <View style={styles.quickIconContainer}>
      <CreditCard size={24} color={colors.actionBlue} />
    </View>
    <Text style={styles.quickLabel}>Cards</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.quickButton}>
    <View style={styles.quickIconContainer}>
      <FileText size={24} color={colors.actionBlue} />
    </View>
    <Text style={styles.quickLabel}>Statements</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.quickButton}>
    <View style={styles.quickIconContainer}>
      <Gift size={24} color={colors.actionBlue} />
    </View>
    <Text style={styles.quickLabel}>Offers</Text>
  </TouchableOpacity>
</QuickAccessCard>
```

---

## Complete Screen Example

Here's how to compose these components into a full screen:

```tsx
import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Text } from 'react-native';
import {
  BalanceCard,
  ActionButton,
  ActionGrid,
  QuickAccessCard,
} from '../components/ui';
import {
  Send,
  CreditCard,
  User,
  Smartphone,
  FileText,
  Gift,
  Clock,
  Users,
  TrendingUp,
} from 'lucide-react-native';
import { colors, spacing } from '../theme';

export const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Balance Card */}
      <BalanceCard
        title="Available Balance"
        balance="₹ 1,23,456.78"
        accountType="Savings Account - 1234"
        onMenuPress={() => console.log('Menu')}
      />

      {/* Quick Access Row */}
      <QuickAccessCard>
        <TouchableOpacity style={styles.quickButton}>
          <View style={styles.quickIconContainer}>
            <Smartphone size={24} color={colors.actionBlue} />
          </View>
          <Text style={styles.quickLabel}>Recharge</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickButton}>
          <View style={styles.quickIconContainer}>
            <CreditCard size={24} color={colors.actionBlue} />
          </View>
          <Text style={styles.quickLabel}>Cards</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickButton}>
          <View style={styles.quickIconContainer}>
            <FileText size={24} color={colors.actionBlue} />
          </View>
          <Text style={styles.quickLabel}>Statement</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickButton}>
          <View style={styles.quickIconContainer}>
            <Gift size={24} color={colors.actionBlue} />
          </View>
          <Text style={styles.quickLabel}>Offers</Text>
        </TouchableOpacity>
      </QuickAccessCard>

      {/* Action Grid */}
      <ActionGrid
        title="Quick Actions"
        showMore={true}
        onMorePress={() => navigation.navigate('AllActions')}
      >
        <View style={{ width: '33.33%', paddingHorizontal: spacing.sm }}>
          <ActionButton
            icon={Send}
            label="Send Money"
            onPress={() => navigation.navigate('SendMoney')}
          />
        </View>
        <View style={{ width: '33.33%', paddingHorizontal: spacing.sm }}>
          <ActionButton
            icon={CreditCard}
            label="Pay Bills"
            onPress={() => navigation.navigate('PayBills')}
          />
        </View>
        <View style={{ width: '33.33%', paddingHorizontal: spacing.sm }}>
          <ActionButton
            icon={User}
            label="Profile"
            onPress={() => navigation.navigate('Profile')}
          />
        </View>
        <View style={{ width: '33.33%', paddingHorizontal: spacing.sm }}>
          <ActionButton
            icon={Clock}
            label="History"
            onPress={() => navigation.navigate('History')}
          />
        </View>
        <View style={{ width: '33.33%', paddingHorizontal: spacing.sm }}>
          <ActionButton
            icon={Users}
            label="Beneficiary"
            onPress={() => navigation.navigate('Beneficiary')}
          />
        </View>
        <View style={{ width: '33.33%', paddingHorizontal: spacing.sm }}>
          <ActionButton
            icon={TrendingUp}
            label="Invest"
            onPress={() => navigation.navigate('Invest')}
          />
        </View>
      </ActionGrid>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.offWhite,
    padding: spacing.md,
  },
  quickButton: {
    alignItems: 'center',
  },
  quickIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.paleBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  quickLabel: {
    fontSize: 11,
    color: colors.textPrimary,
    fontWeight: '500',
  },
});
```

## Design System

These components use the HDFC Bank color palette:

- **brandBlue** (#1D62B5): Main card backgrounds
- **actionBlue** (#003766): Icons, navbar, headers
- **paleBlue** (#ECF5FD): Icon backgrounds
- **textPrimary** (#0C2F54): Primary text
- **white** (#FFFFFF): Card backgrounds
- **offWhite** (#F7F9FB): Screen background

All components are fully typed with TypeScript and follow React Native best practices.
