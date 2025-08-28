import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faUser } from '@fortawesome/free-solid-svg-icons';

type props = {
  size: number;
  color: string;
}

const ProfileIcon = ({ size, color }: props) => {
  return (
    <FontAwesomeIcon icon={faUser as IconProp} size={size} color={color} />
  )
}

export default ProfileIcon;