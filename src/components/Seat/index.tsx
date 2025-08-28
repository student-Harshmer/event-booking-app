import { Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';

type Props = {
  seatNumber: string;
  isAvailable: boolean;
  onPress?: () => void;
}

const Seat = ({ seatNumber, isAvailable, onPress }: Props) => {
  const [selected, setSelected] = useState(false);

  const selectHandler = () => {
    setSelected(!selected);
    onPress ? onPress() : undefined;
  }

  return (
    <TouchableOpacity
      disabled={isAvailable ? false : true}
      onPress={selectHandler}
      style={[styles.seat, isAvailable ? selected ? styles.selected : styles.available : styles.disabled]}
    >
      <Text style={styles.seatText}>{isAvailable ? seatNumber : undefined}</Text>
    </TouchableOpacity>
  )
}

export default Seat;