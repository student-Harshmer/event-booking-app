import { Image, Text, View, } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';
import { OtpInput } from "react-native-otp-entry";
import Button from '../Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type props = {
  onFilled: () => void
}

const VerifyUser = ({ onFilled }: props) => {
  const [otp, setOtp] = useState('');
  const { bottom } = useSafeAreaInsets();

  const isFilled = () => {
    if (otp.length < 5) {
      undefined
    } else if (otp.length === 5) {
      onFilled();
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/VerifyUser.png')}
          style={styles.imageStyle}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.accountCreatedText}>
          Accout Created!
        </Text>
        <View>
          <Text style={styles.descriptionLineOne}>
            We have sent you a 5 digit verification code,
          </Text>
          <Text style={styles.descriptionLineTwo}>
            Please check on your email
          </Text>
        </View>

        <OtpInput
          numberOfDigits={5}
          focusColor={'#eb4dd1'}
          onTextChange={(text) => setOtp(text)}
          theme={{
            filledPinCodeContainerStyle: { borderColor: '#eb4dd1' },
            pinCodeContainerStyle: {
              marginTop: 25,
              height: 45,
              width: 55,
              borderRadius: 25,
              backgroundColor: '#f9f9f9',
              borderColor: '#f9f9f9',
            },
            pinCodeTextStyle: {
              fontSize: 20
            }
          }}
        />

        <View style={[styles.buttonContainer, { paddingBottom: bottom }]}>
          <Button input='Verify' onPress={isFilled} />
        </View>
      </View>
    </View>
  )
}

export default VerifyUser;