import { TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';

const FavouriteButtoon = ({ onPress }: { onPress: () => void }) => {

  const [toggle, setToggle] = useState(false);

  return (
    <TouchableOpacity
      onPress={() => { onPress; setToggle(!toggle) }}
      style={styles.backButtonContainer}
    >
      <FontAwesomeIcon
        icon={faHeart as IconProp}
        size={18}
        color={toggle === true ? '#f00' : '#bfc0c9'}
      />
    </TouchableOpacity>
  )
}

export default FavouriteButtoon;