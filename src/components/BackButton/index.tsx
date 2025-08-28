import { TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

const BackButton = ({ onPress, iconColor }: { onPress: () => void, iconColor?: string }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={iconColor ? [styles.backButtonContainer, { borderWidth: 0 }] : styles.backButtonContainer}
    >
      <FontAwesomeIcon icon={faArrowLeft as IconProp} color={iconColor ? iconColor : '#000'} size={18} />
    </TouchableOpacity>
  )
}

export default BackButton;