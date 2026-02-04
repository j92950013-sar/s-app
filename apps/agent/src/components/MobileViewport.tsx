import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';

interface MobileViewportProps {
  children: React.ReactNode;
}

export const MobileViewport: React.FC<MobileViewportProps> = ({ children }) => {
  if (Platform.OS !== 'web') {
    return <>{children}</>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.mobileFrame}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileFrame: {
    width: 375,
    height: '100vh' as any,
    maxHeight: 812,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
    boxShadow: '0 0 50px rgba(0,0,0,0.3)' as any,
  },
});
