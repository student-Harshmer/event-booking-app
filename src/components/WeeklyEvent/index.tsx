import { View, Text } from 'react-native'
import React from 'react'
import { styles } from './style';
import TicketBooked from '../../assets/icons/TicketBooked';

type props = {
  date: string;
}

const WeeklyEvent = ({ date }: props) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <TicketBooked />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.titleText}>
          Weekly event
        </Text>
        <View>
          <Text style={styles.middleText}>
            You will get cashback after making a
          </Text>
          <Text style={styles.complementaryText}>
            trasaction at least $150.
          </Text>
          <Text style={styles.dateText}>
            {date}
          </Text>
        </View>
      </View>
    </View>
  )
}

export default WeeklyEvent;