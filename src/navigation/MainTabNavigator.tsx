/* eslint-disable react/no-unstable-nested-components */
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Favourite from '../screens/Favourite';
import MyTicket from '../screens/MyTicket';
import Profile from '../screens/Profile';
import ExploreIcon from '../assets/icons/Explore';
import FavouriteIcon from '../assets/icons/Favourite';
import AddIcon from '../assets/icons/Add';
import TicketIcon from '../assets/icons/Ticket';
import ProfileIcon from '../assets/icons/Profile';
import Explore from '../screens/Explore';
import FilterButton from '../components/FilterButton';
import { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName='Explore'
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: { paddingTop: 15, backgroundColor: '#fff', height: 100, },
        tabBarInactiveTintColor: '#cfd9e0',
        tabBarActiveTintColor: '#171b2e',
      }}
    >
      <Tab.Screen
        name='Explore'
        component={Explore}
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => <ExploreIcon size={25} color={color} />
        }}
      />
      <Tab.Screen
        name='Favourite'
        component={Favourite}
        options={({ navigation }) => ({
          tabBarIcon: ({ color }) => <FavouriteIcon size={25} color={color} />,
          headerTitleAlign: 'left',
          headerStyle: { justifyContent: 'center', alignItems: 'center', },
          headerTitleStyle: { fontSize: 20, fontWeight: 600, paddingBottom: 0, },
          headerShadowVisible: false,
          headerRight: () => <FilterButton onPress={() => navigation.replaceParams({ showFilterSheet: true })} />,
          headerRightContainerStyle: {
            paddingRight: 10,
          },
        })}
      />
      <Tab.Screen
        name='Add'
        component={() => null}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
          },
        }}
        options={{
          tabBarIcon: () =>
            <AddIcon size={50} color='#e93dce' />
        }}
      />
      <Tab.Screen
        name='MyTicket'
        component={MyTicket}
        options={() => ({
          tabBarIcon: ({ color }) => <TicketIcon size={25} color={color} />,
          headerTitleAlign: 'left',
          headerStyle: { justifyContent: 'center', alignItems: 'center', },
          headerTitleStyle: { fontSize: 20, fontWeight: 600, paddingBottom: 0, },
          headerShadowVisible: false,
          headerRightContainerStyle: {
            paddingRight: 10,
          },
        })}
      />
      <Tab.Screen
        name='Profile'
        component={Profile}
        options={{
          tabBarIcon: ({ color }) => <ProfileIcon size={25} color={color} />,
          headerTransparent: true,
          headerTitleAlign: 'left',
          headerStyle: { paddingBottom: 30, },
          headerTitleStyle: {
            fontSize: 27, marginTop: 12, fontWeight: 600, color: '#fff'
          }
        }}
      />
    </Tab.Navigator >
  )
}

export default MainTabNavigator;