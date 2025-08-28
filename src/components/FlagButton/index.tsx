import { TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faFlag } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

const FlagButton = () => {
  return (
    <TouchableOpacity
      style={styles.flagButtonContainer}
    >
      <FontAwesomeIcon icon={faFlag as IconProp} size={18} />
    </TouchableOpacity>
  )
}

export default FlagButton;