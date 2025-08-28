import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';

type propType = {
  title: string;
}

const FacebookSignIn = ({ title }: propType) => {
  return (
    <TouchableOpacity style={styles.container}>
      <FontAwesomeIcon icon={faFacebook as IconProp} size={28} color='#e93dce' />
      <Text style={styles.innerText}>{title}</Text>
    </TouchableOpacity>
  )
}

export default FacebookSignIn;