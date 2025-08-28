import { TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEllipsisH } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

const MenuButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.backButtonContainer}
    >
      <FontAwesomeIcon icon={faEllipsisH as IconProp} size={18} />
    </TouchableOpacity>
  )
}

export default MenuButton;