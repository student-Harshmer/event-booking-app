import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faCompass } from '@fortawesome/free-solid-svg-icons';

type props = {
  size: number;
  color: string;
}

const ExploreIcon = ({ size, color }: props) => {
  return (
    <FontAwesomeIcon icon={faCompass as IconProp} size={size} color={color} />
  )
}

export default ExploreIcon;