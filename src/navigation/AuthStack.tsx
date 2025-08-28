/* eslint-disable react/no-unstable-nested-components */
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import AuthOptions from '../screens/AuthOptions';
import SignIn from '../screens/SignIn';
import Register from '../screens/Register';
import BackButton from '../components/BackButton';
import FlagButton from '../components/FlagButton';
import { AuthStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName='AuthOptions'
    >
      <Stack.Screen
        name='AuthOptions'
        component={AuthOptions}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name='SignIn'
        component={SignIn}
        options={({ navigation }) => ({
          title: 'Login',
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerShadowVisible: false,
          headerRight: () => <FlagButton />,
          headerTitleStyle: { fontWeight: 600, },
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#fff',
          }
        })}
      />
      <Stack.Screen
        name='Register'
        component={Register}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerShadowVisible: false,
          headerTitleAlign: 'center',
          headerRight: () => <FlagButton />,
          headerTitleStyle: { fontWeight: 600 }
        })}
      />
    </Stack.Navigator>
  )
}

export default AuthStack;