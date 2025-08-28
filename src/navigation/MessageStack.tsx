/* eslint-disable react/no-unstable-nested-components */
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Message from '../screens/Message';
import BackButton from '../components/BackButton';
import FilterButton from '../components/FilterButton';
import NewMessages from '../screens/NewMessages';
import Chat from '../screens/Chat';
import { MessageStackParamList } from '../types/navigation';
import ChatHeader from '../components/ChatHeader';

const Stack = createNativeStackNavigator<MessageStackParamList>();

const MessageStack = () => {
  return (
    <Stack.Navigator
      initialRouteName='Message'
    >
      <Stack.Screen
        name='Message'
        component={Message}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'Inbox',
          headerRight: () => <FilterButton plusIcon onPress={() => navigation.replace('NewMessages')} />
        })}
      />
      <Stack.Screen
        name='NewMessages'
        component={NewMessages}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerTitle: 'New Messages',
        })}
      />
      <Stack.Screen
        name='Chat'
        component={Chat}
        options={({ navigation, route }) => ({
          header: () => <ChatHeader navigation={navigation} chat={route.params.chat} />,
        })}
      />
    </Stack.Navigator>
  )
}

export default MessageStack;