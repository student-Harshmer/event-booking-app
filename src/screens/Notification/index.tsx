import { ScrollView, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './style'
import { events } from '../Explore/data'
import TicketBooked from '../../components/TicketBooked'
import WeeklyEvent from '../../components/WeeklyEvent'

const Notification = () => {
  return (
    <SafeAreaView style={styles.parentContainer} edges={['left', 'right']}>
      <ScrollView>
        <View style={styles.container}>
          <TicketBooked date={events[0].date.concat(" 8:30 am")} />
          <WeeklyEvent date={events[2].date.concat(" 9:00 am")} />
          <TicketBooked date={events[1].date.concat(" 8:00 pm")} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Notification;