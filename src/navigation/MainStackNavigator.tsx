import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/Splash';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import { MainStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<MainStackParamList>();

const MainStackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName='SplashScreen'
    >
      <Stack.Screen
        name='SplashScreen'
        component={SplashScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name='AuthStack'
        component={AuthStack}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name='AppStack'
        component={AppStack}
        options={{
          headerShown: false
        }}
      />
    </Stack.Navigator>
  )
}

export default MainStackNavigator;