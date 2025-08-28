import { View, Text, Image } from 'react-native'
import React from 'react'
import { styles } from './style';
import { Event } from '../../types/eventCard';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type Props = {
  event: Event;
  participantsNumber?: number;
}

const EventDetailsCard = ({ event, participantsNumber }: Props) => {
  return (
    <View style={[styles.card,]}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: event.image }}
          style={styles.imageStyle}
        />
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.priceDetailsContainer}>
          <Text style={styles.categoryText}>{event.category}</Text>
          <View style={[styles.priceContainer, event.price === 'Free' ? styles.freePriceContainer : undefined]}>
            <Text style={event.price === 'Free' ? styles.freePriceText : styles.priceText}>{event.price}</Text>
          </View>
        </View>
        <Text style={styles.titleText}>{event.title}</Text>
        <Text style={styles.dateText}>
          {participantsNumber ?
            <Text>
              <Text style={styles.participantDetailsText}>{participantsNumber}</Text> Participants
            </Text>
            : event.address}
          <FontAwesomeIcon
            icon={faCircle as IconProp}
            size={7}
            color='#b0b0b0'
            style={styles.circleIconStyle}
          />
          <Text>{event.date}</Text>
        </Text>
      </View>
    </View>
  )
}

export default EventDetailsCard;