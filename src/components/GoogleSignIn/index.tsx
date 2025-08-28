import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import { styles } from './style';

type propType = {
  title: string;
}

const GoogleSignIn = ({ title }: propType) => {
  return (
    <TouchableOpacity style={styles.container}>
      <FontAwesomeIcon icon={faGoogle as IconProp} size={25} color='#e93dce' />
      <Text style={styles.innerText}>{title}</Text>
    </TouchableOpacity>
  )
}

export default GoogleSignIn;