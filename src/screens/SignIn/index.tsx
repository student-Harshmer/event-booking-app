/* eslint-disable react-native/no-inline-styles */
import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';
import Input from '../../components/Input';
import { useToast } from "react-native-toast-notifications";
import GoogleSignIn from '../../components/GoogleSignIn';
import FacebookSignIn from '../../components/FacebookSignIn';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../../types/navigation';

const SignIn = () => {
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const toast = useToast();

  const validateEmail = (input: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(input.toLowerCase());
  };

  const submitHandler = () => {
    if (email.trim() === '' || password.trim() === '') {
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
        navigation.replace("AppStack", {
          screen: "MainTabNavigator",
          params: { screen: "Explore" },
        });
      }, 3000);
    }
  }

  const gotoRegister = () => {
    navigation.navigate('AuthStack', { screen: 'Register' });
  }

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right']}>
      <ScrollView style={[styles.container]}>
        <View style={styles.emailContainer}>
          <Input
            placeholder='Enter your email'
            label='Email or Phone Number'
            value={email}
            onChange={(value) => setEmail(value)}
            placeholderTextColor={'#888'}
            style={{ color: '#000' }}
          />
        </View>
        <View style={styles.passwordContainer}>
          <Input
            placeholder='Enter your password'
            label='Password'
            value={password}
            secureTextEntry
            onChange={(value) => setPassword(value)}
            placeholderTextColor={'#888'}
            style={{ color: '#000' }}
          />
        </View>

        <View style={styles.loginButtonContainer}>
          <Button input='Login' onPress={submitHandler} />
        </View>

        <View style={styles.orView}>
          <Text style={styles.orText}>Or using other method</Text>
        </View>

        <TouchableOpacity style={styles.googleContainer}>
          <GoogleSignIn title='Sign in with Google' />
        </TouchableOpacity>
        <View style={styles.facebookContainer}>
          <FacebookSignIn title='Sign in with Facebook' />
        </View>

        <View style={styles.bottomView}>
          <Text style={styles.bottomLineText}>Don't have an account?</Text>
          <TouchableOpacity
            onPress={gotoRegister}
            style={styles.registerButton}>
            <Text style={styles.registerText}>Register</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default SignIn;