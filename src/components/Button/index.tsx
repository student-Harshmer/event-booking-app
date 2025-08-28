import { StyleProp, Text, TextStyle, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';

type Props = {
  input: string;
  onPress: () => void;
  bgColor?: string;
  style?: StyleProp<TextStyle>;
}

const Button = ({ input, onPress, bgColor, style }: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, bgColor ? { backgroundColor: bgColor } : styles.buttonStyle]}
    >
      <Text style={style ? style : styles.textStyle}>{input}</Text>
    </TouchableOpacity>
  )
}

export default Button;