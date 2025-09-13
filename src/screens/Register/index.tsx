import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';
import Input from '../../components/Input';
import GoogleSignIn from '../../components/GoogleSignIn';
import FacebookSignIn from '../../components/FacebookSignIn';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import VerifyUser from '../../components/VerifyBottomsheet';
import UserVerified from '../../components/UserVerifiedBottomsheet';
import { useToast } from 'react-native-toast-notifications';
import Button from '../../components/Button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation';
import Bottomsheet from '../../components/Bottomsheet';

const Register = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { bottom } = useSafeAreaInsets();
  const [name, setName] = useState<string>('');
  const [userName, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showSheet, setShowSheet] = useState(false);
  const [hasVerified, setHasVerified] = useState(false);
  const toast = useToast();

  const validateEmail = (input: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(input.toLowerCase());
  };

  const makeAccount = () => {
    if (email.trim() === '' || password.trim() === '' || name.trim() === '' || userName.trim() === '') {
      toast.show("Wrong email or password", {
        type: 'warn',
      });
    } else if (password.length < 8 || !validateEmail(email)) {
      toast.show("Wrong email or password", {
        type: 'warn',
      });
    }
    else {
      toast.show("Your login request successfull", {
        type: 'success',
      });

      setTimeout(() => {
        setShowSheet(true);
      }, 2000)
    }
  }

  const verifyUserHandler = () => {
    setShowSheet(false);
    toast.show("Verifying user...");
    setTimeout(() => {
      setHasVerified(true);
      setShowSheet(true);
    }, 2000);
  }

  const onLogin = () => {
    setShowSheet(false);
    navigation.navigate('SignIn');
  }

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right']}>
      <ScrollView style={styles.container}>
        <View style={styles.inputCredentialsContainer}>
          <Input
            value={name}
            label='Full Name'
            onChange={setName}
            placeholder='Enter your full name'
            placeholderTextColor={'#888'}
            style={styles.textInputStyle}
          />
          <Input
            value={userName}
            label='Username'
            onChange={setUsername}
            placeholder='Enter your username'
            placeholderTextColor={'#888'}
            style={styles.textInputStyle}
          />
          <Input
            value={email}
            label='Email or Phone Number'
            onChange={setEmail}
            placeholder='Enter your email'
            placeholderTextColor={'#888'}
            style={styles.textInputStyle}
          />
          <Input
            value={password}
            label='Password'
            onChange={setPassword}
            placeholder='Set your password'
            placeholderTextColor={'#888'}
            style={styles.textInputStyle}
            secureTextEntry
          />
        </View>

        <View style={styles.createButtonContainer}>
          <Button input='Create Account' onPress={makeAccount} />
        </View>

        <Text style={styles.orText}>Or using other method</Text>

        <View style={styles.googleContainer}>
          <GoogleSignIn title='Sign Up with Google' />
        </View>
        <View style={styles.facebookContainer}>
          <FacebookSignIn title='Sign Up with Facebook' />
        </View>

        <View style={[styles.bottomView, { marginBottom: bottom }]}>
          <Text style={styles.bottomLineText}>Have an account?</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('SignIn')}
            style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </View>

        <Bottomsheet
          isOpen={showSheet}
          onClose={() => setShowSheet(false)}
          sheetHeight={hasVerified ? undefined : '55%'}
        >
          {hasVerified ?
            <UserVerified onLogin={onLogin} /> :
            <VerifyUser onFilled={verifyUserHandler} />
          }
        </Bottomsheet>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Register;