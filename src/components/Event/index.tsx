import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';

type props = {
  title: string;
}

const Events = ({ title }: props) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  )
}

export default Events;