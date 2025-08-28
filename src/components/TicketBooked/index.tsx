import { View, Text } from 'react-native'
import React from 'react'
import { styles } from './style';
import RightCircle from '../../assets/icons/RightCircle';

type props = {
  date: string;
}

const TicketBooked = ({ date }: props) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <RightCircle />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.titleText}>
          You have successfully booked a ticket
        </Text>
        <View>
          <Text style={styles.middleText}>
            Thank you for making a purchase with rest.
          </Text>
          <Text style={styles.complementaryText}>
            Enjoy your event 🥳
          </Text>
          <Text style={styles.dateText}>
            {date}
          </Text>
        </View>
      </View>
    </View>
  )
}

export default TicketBooked;