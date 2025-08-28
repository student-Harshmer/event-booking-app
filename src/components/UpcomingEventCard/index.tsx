import { View, Text, Image, TouchableOpacity } from 'react-native'
import { Event } from '../../types/eventCard'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { useState } from 'react';

type Props = {
  event: Event;
  defaultFavourite?: boolean;
  onPress?: () => void;
}

const UpcomingEventCard = ({ event, defaultFavourite, onPress }: Props) => {

  const [isFavourite, setIsFavourite] = useState(defaultFavourite ? true : false);

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <View style={styles.imageHeaderContainer}>
          <View style={styles.categoryContainer}>
            <Text>{event.category}</Text>
          </View>
          <TouchableOpacity
            onPress={onPress ? onPress : () => setIsFavourite(!isFavourite)}
            style={styles.iconContainer}
          >
            <FontAwesomeIcon
              icon={faHeart as IconProp}
              color={isFavourite ? '#f00' : '#a0a0a0'}
            />
          </TouchableOpacity>
        </View>
        <Image
          source={{ uri: event.image }}
          style={styles.imageStyle}
        />
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.titleImageContainer}>
          <Text style={styles.title}>{event.title}</Text>
          <View style={styles.artistDetailsContainer}>
            <Image
              source={{ uri: event.organizerAvatar }}
              style={styles.artistImageStyle}
            />
            <Text>{event.organizer}</Text>
          </View>
        </View>
        <View style={event.price === 'Free' ? styles.freePriceContainer : styles.priceContainer}>
          <Text style={event.price === 'Free' ? styles.freePriceText : styles.priceText}>{event.price}</Text>
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.participantDeatails}>
        <Text style={styles.participantsText}>
          <Text style={styles.participantNumber}>
            {event.participants}
          </Text> Participants
        </Text>
        <Text style={styles.dateText}>
          {event.date}
        </Text>
      </View>
    </View>
  )
}

export default UpcomingEventCard;