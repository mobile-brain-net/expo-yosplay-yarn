import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { YarnNavigator } from './src/navigation/YarnNavigator';
import { yarnColors } from './src/theme/yarnColors';
import { hydrateYarnCard } from './src/yarn';

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    hydrateYarnCard().finally(() => {
      if (live) {
        setOpen(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? (
          <YarnNavigator />
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={yarnColors.orange} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: yarnColors.swamp,
  },
  boot: {
    flex: 1,
    backgroundColor: yarnColors.swamp,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
