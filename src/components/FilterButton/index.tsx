import { TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faFilter, faPlus } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';

const FilterButton = ({ onPress, plusIcon }: { onPress: () => void, plusIcon?: boolean }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.backButtonContainer}
    >
      {!plusIcon ?
        <FontAwesomeIcon icon={faFilter as IconProp} size={18} />
        : <FontAwesomeIcon icon={faPlus as IconProp} size={18} />}
    </TouchableOpacity>
  )
}

export default FilterButton;