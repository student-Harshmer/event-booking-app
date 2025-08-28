
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import React from 'react'
import { View } from 'react-native';
import { styles } from './style';

const SuccessIcon = () => {
  return (
    <View style={styles.container}>
      <FontAwesomeIcon
        icon={faCheck as IconProp}
        size={14}
        color='#1ebe8e'
      />
    </View>
  )
}

export default SuccessIcon;