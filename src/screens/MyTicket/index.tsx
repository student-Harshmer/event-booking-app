/* eslint-disable react/no-unstable-nested-components */
import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './style';
import EventTicketCard from '../../components/EventTicketCard';
import { ScrollView } from 'react-native-gesture-handler';
import { events } from '../Explore/data';
import DropdownComponent from '../../components/DropdownComponent';
import { ongoingEventOptions, statusOptions, timeOptions } from './data';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../types/navigation';
import MessageButton from '../../components/MessageButton';

const MyTicket = () => {
  const { bottom } = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <MessageButton onPress={() => navigation.navigate('Inbox', { screen: 'Message' })} />
    })

  }, [navigation]);

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right']}>
      <View style={styles.filterHeader}>
        <DropdownComponent title='Status' options={statusOptions} onChange={() => undefined} />
        <DropdownComponent title='Time' options={timeOptions} onChange={() => undefined} />
        <DropdownComponent title='On Going' options={ongoingEventOptions} onChange={() => undefined} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>

        <View style={styles.ticketContainer}>
          <Text style={styles.ticketContainerHeaderText}>Active Ticket</Text>

          <View style={[styles.eventCardContainer, { paddingBottom: bottom - 16 }]}>
            {events.map((item, index) => (
              <TouchableOpacity key={index} onPress={() => navigation.navigate('TicketDetails', { event: item })}>
                <EventTicketCard event={item} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default MyTicket;