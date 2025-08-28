import { View, Image, TouchableOpacity, Text, } from 'react-native'
import React, { useState } from 'react'
import { Event } from '../../types/eventCard'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type props = {
  event: Event;
  onPress: () => void;
}

const EventCard = ({ event, onPress }: props) => {

  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <View style={styles.imageHeader}>
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryText}>{event.category}</Text>
          </View>
          <TouchableOpacity
            onPress={() => setIsFavourite(!isFavourite)}
            style={styles.iconContainer}
          >
            <FontAwesomeIcon
              icon={faHeart as IconProp}
              color={isFavourite === true ? '#f00' : '#a0a0a0'}
            />
          </TouchableOpacity>
        </View>
        <Image
          source={{ uri: event.image }}
          style={styles.imageStyle}
        />
      </View>
      <View style={styles.cardLowerView}>
        <View style={styles.cardTitlePriceContainer}>
          <Text style={styles.titleText}>{event.title}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>{event.price}</Text>
          </View>
        </View>
        <View style={styles.organizerDetailsContainer}>
          <Image
            source={{ uri: event.organizerAvatar }}
            style={styles.artistImageStyle}
          />
          <Text style={styles.eventOrganizerText}>{event.organizer}</Text>
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.cardBottom}>
        <Text style={styles.participantNumber}>
          {event.participants}
          <Text style={styles.unhighlightedText}> Participants</Text>
        </Text>
        <Text style={styles.unhighlightedText}>{event.date}</Text>
      </View>
    </TouchableOpacity>
  )
}

export default EventCard;