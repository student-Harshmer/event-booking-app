import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { onGoingEvent } from '../../types/eventCard';

type props = {
  item: onGoingEvent;
}

const OnGoingEvent = ({ item }: props) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.imageEventDetailsContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.imageStyle}
        />

        <View style={styles.detailsContainer}>
          <Text style={styles.categoryText}>{item.type}</Text>
          <Text style={styles.titleText}>{item.title}</Text>
          <View style={styles.dateContainer}>
            <Text style={styles.participantNumberText}>{item.participants}
              <Text style={styles.participantText}> Participants</Text>
            </Text>
            <FontAwesomeIcon
              icon={faCircle as IconProp}
              style={styles.circleIconStyle}
              size={6}
              color='#b0b0b0'
            />
            <Text style={styles.participantText}>{item.date}</Text>
          </View>
        </View>
      </View>
      <View style={[styles.priceContainer, item.price === 'Free' ? styles.freePriceContainer : undefined]}>
        <Text style={item.price === 'Free' ? styles.freePriceText : styles.priceText}>
          {item.price}
        </Text>
      </View>
    </TouchableOpacity>
  )
}

export default OnGoingEvent;