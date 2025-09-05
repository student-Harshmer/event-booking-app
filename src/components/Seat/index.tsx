import { Text, TouchableOpacity, useWindowDimensions } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';

type Props = {
  seatNumber: string;
  isAvailable: boolean;
  onPress?: () => void;
}

const Seat = ({ seatNumber, isAvailable, onPress }: Props) => {
  const [selected, setSelected] = useState(false);
  const { width } = useWindowDimensions();
  const SEAT_SIZE = (width - 142) / 10;

  const selectHandler = () => {
    setSelected(!selected);
    onPress ? onPress() : undefined;
  }

  return (
    <TouchableOpacity
      disabled={isAvailable ? false : true}
      onPress={selectHandler}
      style={[
        styles.seat,
        isAvailable ? selected ? styles.selected : styles.available : styles.disabled,
        { width: width > 600 ? SEAT_SIZE - 20 : SEAT_SIZE, height: width > 600 ? SEAT_SIZE - 20 : SEAT_SIZE }
      ]}
    >
      <Text
        style={[
          styles.seatText,
          width > 600 ? styles.largeSeatText : undefined
        ]}
      >
        {isAvailable ? seatNumber : undefined}
      </Text>
    </TouchableOpacity>
  )
}

export default Seat;