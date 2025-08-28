import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';

type props = {
  size: number;
  color: string;
}

const AddIcon = ({ size, color }: props) => {
  return (
    <FontAwesomeIcon icon={faCirclePlus as IconProp} size={size} color={color} />
  )
}

export default AddIcon;