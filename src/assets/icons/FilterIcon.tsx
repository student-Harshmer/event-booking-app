import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faFilter } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type Props = {
  size: number;
  color: string;
}

const FilterIcon = ({ size, color }: Props) => {
  return (
    <FontAwesomeIcon icon={faFilter as IconProp} size={size} color={color} />
  )
}

export default FilterIcon;