import React, { useState } from 'react'
import { styles } from './style';
import { Text, TouchableOpacity } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import Bottomsheet from '../Bottomsheet';
import { ScrollView } from 'react-native-gesture-handler';

type data = {
  id: string;
  label: string;
}

type Props = {
  title: string;
  options: data[];
  onChange: () => void;
}

const DropdownComponent = ({ title, options, onChange }: Props) => {
  const [showSheet, setShowSheet] = useState(false);

  return (
    <TouchableOpacity onPress={() => setShowSheet(true)} style={styles.container}>
      <Text>{title}</Text>
      <FontAwesomeIcon icon={faAngleDown as IconProp} />

      <Bottomsheet sheetHeight={200} isOpen={showSheet} onClose={() => setShowSheet(false)}>
        <TouchableOpacity onPress={() => setShowSheet(false)} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
        <ScrollView style={styles.bottomsheetStyle}>
          {options.map((item, index) => (
            <TouchableOpacity onPress={onChange} key={index} style={styles.dataItemStyle}>
              <Text style={styles.labelStyle}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Bottomsheet>
    </TouchableOpacity>
  )
}

export default DropdownComponent;