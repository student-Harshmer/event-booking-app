import { StyleProp, Text, TextInput, TextInputProps, TextStyle, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-regular-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { styles } from './style';

type Props = Readonly<{
  value: string;
  onChange: (value: string) => void;
  label?: string;
  isFocused?: boolean;
  placeholder?: string;
  style?: StyleProp<TextStyle>;
}> & Omit<TextInputProps, 'onChange'>;

const Input = ({ value, onChange, label, isFocused, placeholder, style, secureTextEntry, ...rest }: Props) => {
  const [securePassword, setSecurePassword] = useState(secureTextEntry);

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.labelText}>{label}</Text> : undefined}
      <View style={[styles.inputStyleContainer, isFocused ? styles.focusedInput : undefined]}>
        <TextInput
          style={[styles.inputStyle, style]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChange}
          secureTextEntry={securePassword}
          {...rest}
        />
        {secureTextEntry && (
          <TouchableOpacity
            style={styles.eyeIconButton}
            onPress={() => setSecurePassword(!securePassword)}
          >
            <FontAwesomeIcon
              icon={securePassword === true ? faEye as IconProp : faEyeSlash as IconProp}
              color='#9899a8'
              size={23}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

export default Input;