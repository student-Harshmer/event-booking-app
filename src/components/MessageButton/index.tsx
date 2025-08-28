import { TouchableOpacity, View } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

const MessageButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.indicator} />
      <FontAwesomeIcon icon={faEnvelope as IconProp} size={18} />
    </TouchableOpacity>
  )
}

export default MessageButton;