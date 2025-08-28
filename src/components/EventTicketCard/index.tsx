import { View, Text, Image } from 'react-native'
import React from 'react'
import { styles } from './style';
import { Event } from '../../types/eventCard';

type Props = {
  event: Event;
}

const EventTicketCard = ({ event }: Props) => {

  const address: string = event.address;

  return (
    <View style={styles.container}>
      <View style={styles.ticketTop}>
        <View style={styles.imageAndTitleDetailsContainer}>
          <Image
            source={{ uri: event.image }}
            style={styles.imageStyle}
          />

          <View style={styles.titleDetailsContainer}>
            <Text style={styles.categoryText}>{event.category}</Text>
            <Text style={styles.titleText}>{event.title}</Text>
          </View>
        </View>

        <View style={event.price === 'Free' ? styles.freePriceContainer : styles.priceContainer}>
          <Text style={event.price === 'Free' ? styles.freePriceText : styles.priceText}>{event.price}</Text>
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.ticketBottom}>
        <View style={styles.orgDetailsContainer}>
          <Text style={styles.detailsUpperText}>Ticket Holder</Text>
          <Text style={styles.detailsLowerText}>Rachel Johnson</Text>
        </View>
        <View style={styles.orgDetailsContainer}>
          <Text style={styles.detailsUpperText}>Location</Text>
          <Text style={styles.detailsLowerText} numberOfLines={1} ellipsizeMode='tail'>{address}</Text>
        </View>
        <View style={styles.orgDetailsContainer}>
          <Text style={styles.detailsUpperText}>Date</Text>
          <Text style={styles.detailsLowerText}>{event.date}</Text>
        </View>
      </View>
    </View>
  )
}

export default EventTicketCard;