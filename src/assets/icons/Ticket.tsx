import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faTicket } from '@fortawesome/free-solid-svg-icons';

type props = {
  size: number;
  color: string;
}

const TicketIcon = ({ size, color }: props) => {
  return (
    <FontAwesomeIcon icon={faTicket as IconProp} size={size} color={color} />
  )
}

export default TicketIcon;