import { Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';
import { Switch } from 'react-native-gesture-handler';

type Props = {
  onPress: () => void;
  leftIcon: IconProp;
  sectionText: string;
  rightSwitch?: boolean;
  logout?: boolean;
}

const SettingSection = ({ onPress, leftIcon, sectionText, rightSwitch, logout }: Props) => {

  const [toggle, setToggle] = useState(false);

  return (
    <TouchableOpacity onPress={onPress} style={styles.sectionButton}>
      <FontAwesomeIcon icon={leftIcon as IconProp} size={17} color={logout ? '#f00' : undefined} style={styles.leftIcon} />
      <Text style={[styles.sectionText, logout ? styles.logoutText : undefined]}>{sectionText}</Text>
      {rightSwitch ?
        <Switch
          trackColor={{ false: '#cccccc', true: '#f94dde' }}
          value={toggle}
          onValueChange={() => setToggle(!toggle)}
          thumbColor={'#fff'}
          ios_backgroundColor={'#cccccc'}
          style={[styles.rightIcon, logout ? styles.noDisplay : undefined]}
        /> :
        <FontAwesomeIcon
          icon={faAngleRight as IconProp}
          size={16}
          style={[styles.rightIcon, logout ? styles.noDisplay : undefined]}
        />
      }
    </TouchableOpacity>
  )
}

export default SettingSection;