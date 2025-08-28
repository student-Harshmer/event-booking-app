/* eslint-disable react/no-unstable-nested-components */
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react'
import AccountSetting from '../screens/AccountSetting';
import BackButton from '../components/BackButton';
import EditProfile from '../screens/EditProfile';
import SetLocation from '../screens/SetLocation';
import ChangePassword from '../screens/ChangePassword';
import MenuButton from '../components/MenuButton';
import { AccountStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<AccountStackParamList>();

const AccountStack = () => {
  return (
    <Stack.Navigator
      initialRouteName='AccountSetting'
    >
      <Stack.Screen
        name='AccountSetting'
        component={AccountSetting}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Account Setting',
        })}
      />
      <Stack.Screen
        name='EditProfile'
        component={EditProfile}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Edit Profile',
        })}
      />
      <Stack.Screen
        name='SetLocation'
        component={SetLocation}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Set Location',
          headerRight: () => <MenuButton onPress={() => undefined} />
        })}
      />
      <Stack.Screen
        name='ChangePassword'
        component={ChangePassword}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Change Password',
        })}
      />
    </Stack.Navigator>
  )
}

export default AccountStack;