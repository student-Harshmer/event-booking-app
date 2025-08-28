import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faHeart } from '@fortawesome/free-solid-svg-icons';

type Props = {
  size: number;
  color: string;
}

const FavouriteIcon = ({ size, color }: Props) => {
  return (
    <FontAwesomeIcon icon={faHeart as IconProp} size={size} color={color} />
  )
}

export default FavouriteIcon;