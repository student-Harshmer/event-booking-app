import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faClock, faClose, } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type Props = {
  title: string;
  onSearch?: (item: string) => void;
}

const RecentSearch = ({ title, onSearch }: Props) => {

  const [close, setClose] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.container, close ? styles.noDisplay : undefined]}
      onPress={() => onSearch?.(title)}
    >
      <View style={styles.iconTitleContainer}>
        <FontAwesomeIcon icon={faClock as IconProp} size={18} color='#a0a0a0' />
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <TouchableOpacity onPress={() => setClose(true)}>
        <FontAwesomeIcon icon={faClose as IconProp} size={18} color='#a0a0a0' />
      </TouchableOpacity>
    </TouchableOpacity>
  )
}

export default RecentSearch;