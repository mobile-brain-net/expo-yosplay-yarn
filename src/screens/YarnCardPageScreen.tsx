import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { yarnColors } from '../theme/yarnColors';
import { renderYarnCardPage, useYarnCard } from '../yarn';

export function YarnCardPageScreen() {
  const { needles, held } = useYarnCard();
  const html = renderYarnCardPage({ needles, held });

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: yarnColors.swamp,
  },
});
