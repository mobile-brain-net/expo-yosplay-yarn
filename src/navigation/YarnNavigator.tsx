import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { FullSwatchScreen } from '../screens/FullSwatchScreen';
import { GaugeCardScreen } from '../screens/GaugeCardScreen';
import { NeedleSizesScreen } from '../screens/NeedleSizesScreen';
import { YarnCardPageScreen } from '../screens/YarnCardPageScreen';
import { yarnColors } from '../theme/yarnColors';

export type YarnStackParamList = {
  GaugeCard: undefined;
  NeedleSizes: undefined;
  FullSwatch: undefined;
  YarnCardPage: undefined;
};

const Stack = createNativeStackNavigator<YarnStackParamList>();

const yarnTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: yarnColors.swamp,
    card: yarnColors.swamp,
    primary: yarnColors.orange,
    text: yarnColors.mark,
    border: yarnColors.gold,
    notification: yarnColors.gold,
  },
};

export function YarnNavigator() {
  return (
    <NavigationContainer theme={yarnTheme}>
      <Stack.Navigator
        initialRouteName="GaugeCard"
        screenOptions={{
          headerStyle: { backgroundColor: yarnColors.swamp },
          headerTintColor: yarnColors.mark,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: yarnColors.swamp },
        }}
      >
        <Stack.Screen
          name="GaugeCard"
          component={GaugeCardScreen}
          options={{ title: 'YosPlay yarn card' }}
        />
        <Stack.Screen name="NeedleSizes" component={NeedleSizesScreen} options={{ title: 'Sizes' }} />
        <Stack.Screen name="FullSwatch" component={FullSwatchScreen} options={{ title: 'Swatch' }} />
        <Stack.Screen name="YarnCardPage" component={YarnCardPageScreen} options={{ title: 'Yarn card' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
