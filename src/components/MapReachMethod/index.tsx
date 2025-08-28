import { View, Text } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAngleRight, faCar, faCircle, faMotorcycle, faPersonWalking } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';

type reachMethod = 'Walking' | 'Motorcycle' | 'Car';

type Props = {
  method: reachMethod;
  distance: string;
  time: string;
}

const MapReachMethod = ({ method, distance, time }: Props) => {

  const transportIcons: Record<reachMethod, IconProp> = {
    Walking: faPersonWalking as IconProp,
    Motorcycle: faMotorcycle as IconProp,
    Car: faCar as IconProp,
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapIconContainer}>
        <FontAwesomeIcon
          icon={transportIcons[method]}
          size={30}
          color='#e93dce'
        />
      </View>

      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{method}</Text>
        <Text style={styles.distanceText}>{distance}
          <View style={styles.dotIconContainer}>
            <FontAwesomeIcon
              icon={faCircle as IconProp}
              color='#b0b0b0'
              size={5.8} />
          </View>
          <Text>  {time}</Text>
        </Text>
      </View>

      <View style={styles.iconContainer}>
        <FontAwesomeIcon icon={faAngleRight as IconProp} />
      </View>
    </View>
  )
}

export default MapReachMethod;