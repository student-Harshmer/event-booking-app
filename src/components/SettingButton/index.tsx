import { TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faGear } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';

const SettingButton = () => {
  return (
    <TouchableOpacity
      style={styles.backButtonContainer}
    >
      <FontAwesomeIcon icon={faGear as IconProp} size={18} />
    </TouchableOpacity>
  )
}

export default SettingButton;