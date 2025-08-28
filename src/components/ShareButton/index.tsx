import { TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faShare } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

const ShareButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.backButtonContainer}
    >
      <FontAwesomeIcon icon={faShare as IconProp} size={18} />
    </TouchableOpacity>
  )
}

export default ShareButton;