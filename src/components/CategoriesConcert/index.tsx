import { View, Text, Image, TouchableOpacity, ImageProps } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type props = {
  img: ImageProps;
  title: string;
  totalEvents: number;
}

const CategoryConcert = ({ img, title, totalEvents }: props) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageTitleContainer}>
        <Image
          source={img}
          style={styles.imageStyle}
        />

        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.eventNumber}>{totalEvents} events</Text>
        </View>
      </View>

      <TouchableOpacity>
        <FontAwesomeIcon icon={faAngleRight as IconProp} color='#a0a0a0' />
      </TouchableOpacity>
    </View>
  )
}

export default CategoryConcert;