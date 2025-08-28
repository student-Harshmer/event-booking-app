import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type props = {
  onLogin: () => void;
  buttontext?: string;
  headingText?: string;
  firstLine?: string;
}

const UserVerified = ({ headingText, firstLine, onLogin, buttontext }: props) => {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingBottom: bottom }]}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/Userverified.png')}
          style={styles.imageStyle}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.accountCreatedText}>
          {headingText ? headingText : 'Accout Created!'}
        </Text>
        <Text style={styles.descriptionLineOne}>
          {
            firstLine ? firstLine
              : "You've successfully created an account, Please login before exploring our features! ❤️"
          }
        </Text>

        <TouchableOpacity onPress={onLogin} style={styles.verifyButton}>
          <Text style={styles.verifyText}>{buttontext ? buttontext : 'Login'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default UserVerified;