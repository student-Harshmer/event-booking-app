import { View, Text, Switch } from 'react-native'
import React, { ReactNode, useState } from 'react'
import { styles } from './style';

type Props = {
  filter: string;
  children?: ReactNode;
}

const FilterEvent = ({ filter, children }: Props) => {

  const [switchEnabled, setSwitchEnabled] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.textStyle}>{filter}</Text>
      {children ? children :
        <Switch
          trackColor={{ false: '#cccccc', true: '#f94dde' }}
          value={switchEnabled}
          onValueChange={() => setSwitchEnabled(!switchEnabled)}
          thumbColor={switchEnabled ? '#fff' : '#fff'}
          ios_backgroundColor={'#cccccc'}
        />
      }
    </View>
  )
}

export default FilterEvent;