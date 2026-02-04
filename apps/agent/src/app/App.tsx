import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Providers } from './Providers';
import { RootNavigator } from '../navigation';
import { MobileViewport } from '../components/MobileViewport';

export default function App() {
  return (
    <Providers>
      <MobileViewport>
        <StatusBar style="dark" />
        <RootNavigator />
      </MobileViewport>
    </Providers>
  );
}
