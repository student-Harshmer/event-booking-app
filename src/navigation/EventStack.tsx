/* eslint-disable react/no-unstable-nested-components */
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import EventDetails from '../screens/EventDetails';
import MapDirection from '../screens/MapDirection';
import BackButton from '../components/BackButton';
import FavouriteButton from '../components/FavouriteButton';
import { EventStackParamList } from '../types/navigation';
import ShareButton from '../components/ShareButton';
import SeatBooking from '../screens/SeatBooking';
import MenuButton from '../components/MenuButton';
import OrderDetails from '../screens/OrderDetails';

const Stack = createNativeStackNavigator<EventStackParamList>();

const EventStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="EventDetails"
    >
      <Stack.Screen
        name="EventDetails"
        component={EventDetails}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTransparent: true,
          headerTitleAlign: 'center',
          headerTitle: 'Event Details',
          headerRight: () => <FavouriteButton onPress={() => undefined} />,
        })}
      />
      <Stack.Screen
        name="MapDirection"
        component={MapDirection}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          // headerTransparent: true,
          headerTitleAlign: 'center',
          headerTitle: 'Map direction',
          headerRight: () => <ShareButton onPress={() => undefined} />
        })}
      />
      <Stack.Screen
        name="SeatBooking"
        component={SeatBooking}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          // headerTransparent: true,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Book Seat',
          headerRight: () => <MenuButton onPress={() => undefined} />,
        })}
      />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetails}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          // headerTransparent: true,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Order Details',
          headerRight: () => <MenuButton onPress={() => undefined} />,
        })}
      />
    </Stack.Navigator>
  );
};

export default EventStack;