/* eslint-disable react/no-unstable-nested-components */
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabNavigator from './MainTabNavigator';
import Notification from '../screens/Notification';
import BackButton from '../components/BackButton';
import SettingButton from '../components/SettingButton';
import EventStack from './EventStack';
import Search from '../screens/Search';
import FilterButton from '../components/FilterButton';
import SearchMap from '../screens/SearchMap';
import MessageStack from './MessageStack';
import TicketDetails from '../screens/TicketDetails';
import AccountStack from './AccountStack';
import { AppStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack = () => {
  return (
    <Stack.Navigator
      initialRouteName='MainTabNavigator'
    >
      <Stack.Screen
        name='MainTabNavigator'
        component={MainTabNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name='EventStack'
        component={EventStack}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name='Notification'
        component={Notification}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTransparent: false,
          headerShadowVisible: false,
          headerTitleAlign: 'center',
          headerRight: () => <SettingButton />,
        })}
      />
      <Stack.Screen
        name='Search'
        component={Search}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerRight: () => <FilterButton onPress={() => navigation.replaceParams({ showFilterSheet: true })} />
        })}
      />
      <Stack.Screen
        name='SearchMap'
        component={SearchMap}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Search by Map',
          headerRight: () => <FilterButton onPress={() => undefined} />
        })}
      />
      <Stack.Screen
        name='TicketDetails'
        component={TicketDetails}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton iconColor='#fff' onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Detail Ticket',
          headerTintColor: '#fff',
          headerStyle: { backgroundColor: '#171B2E' }
        })}
      />
      <Stack.Screen
        name='Inbox'
        component={MessageStack}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name='AccountStack'
        component={AccountStack}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}

export default AppStack;