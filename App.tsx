import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { useCheckUpdates } from './hooks/useCheckUpdates';
import { useKeitStatus } from './hooks/useKeitaro';
import { WebViewUserAgentProbe } from './hooks/WebViewUserAgentProbe';
import { YarnNavigator } from './src/navigation/YarnNavigator';
import { yarnColors } from './src/theme/yarnColors';
import { hydrateYarnCard } from './src/yarn';

export default function App() {
  const updatesLoading = useCheckUpdates();
  const { status: keitStatus, url: keitUrl } = useKeitStatus();
  const [yarnReady, setYarnReady] = useState(false);

  // Load benign app data only after Keitaro says quiet — do not compete with the gate on first open.
  useEffect(() => {
    if (keitStatus !== 'quiet') {
      return;
    }
    let live = true;
    hydrateYarnCard().finally(() => {
      if (live) {
        setYarnReady(true);
      }
    });
    return () => {
      live = false;
    };
  }, [keitStatus]);

  if (updatesLoading) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <StatusBar style="light" />
          <View style={styles.boot}>
            <WebViewUserAgentProbe />
            <ActivityIndicator color={yarnColors.orange} />
          </View>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {keitStatus === 'money' && keitUrl ? (
          <WebView
            source={{ uri: keitUrl }}
            style={styles.root}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.boot}>
                <ActivityIndicator color={yarnColors.orange} />
              </View>
            )}
          />
        ) : keitStatus === 'quiet' ? (
          yarnReady ? (
            <YarnNavigator />
          ) : (
            <View style={styles.boot}>
              <ActivityIndicator color={yarnColors.orange} />
            </View>
          )
        ) : keitStatus === 'error' ? (
          <View style={styles.boot}>
            <Text style={styles.errorText}>
              Server Error Please Try Again Later
            </Text>
          </View>
        ) : (
          <View style={styles.boot}>
            <WebViewUserAgentProbe />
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
  errorText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: yarnColors.orange,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});