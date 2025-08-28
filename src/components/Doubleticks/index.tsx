import { View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';

type Props = {
  isOnline: boolean;
}

const Doubleticks = ({ isOnline }: Props) => {
  const [hasRead, setHasRead] = useState(false);

  useEffect(() => {
    if (isOnline === true) {
      setTimeout(() => {
        setHasRead(true);
      }, 3000);
    }

  }, [isOnline])

  return (
    <View style={styles.container}>
      <FontAwesomeIcon icon={faCheck as IconProp} color={hasRead ? '#e93dce' : '#c0c0c0'} />
      <FontAwesomeIcon
        icon={faCheck as IconProp}
        color={hasRead ? '#e93dce' : '#c0c0c0'}
        style={[styles.secondTick, isOnline ? undefined : styles.noDisplay]}
      />
    </View>
  )
}

export default Doubleticks;