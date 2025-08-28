import { View, Image, ImageSourcePropType, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';

type Props = {
  img: ImageSourcePropType;
  title: string;
  balance: string;
  hasPressed: boolean;
  canPress: boolean;
  onPress?: () => void;
}

const PaymentCard = ({ img, title, balance, hasPressed, canPress, onPress }: Props) => {
  return (
    <View style={styles.container}>
      <Image
        source={img}
        style={styles.imageStyle}
      />
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.balanceText}>{balance}</Text>
      </View>

      <TouchableOpacity
        disabled={!canPress}
        onPress={onPress}
        style={hasPressed === true ? [styles.selectButton, styles.selected] : [styles.selectButton]}
      >
        <View style={styles.buttonInnerView} />
      </TouchableOpacity>
    </View>
  )
}

export default PaymentCard;