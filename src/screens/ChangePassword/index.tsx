import { Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './style';
import Input from '../../components/Input';
import { ScrollView } from 'react-native-gesture-handler';
import Button from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { useToast } from 'react-native-toast-notifications';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AccountStackParamList } from '../../types/navigation';

const ChangePassword = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AccountStackParamList>>();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const toast = useToast();

  const gotoProfile = () => {
    if (password.trim().length < 8 || confirmPassword.trim().length < 8 || password !== confirmPassword) {
      toast.show('New password missing!');
      return;
    }
    navigation.goBack();
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>

        <View style={styles.inputContainer}>
          <Text style={styles.inputHeaderText}>New Password</Text>
          <Input
            value={password}
            onChange={setPassword}
            secureTextEntry
            placeholder='Enter your password'
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputHeaderText}>Confirm Password</Text>
          <Input
            value={confirmPassword}
            onChange={setConfirmPassword}
            secureTextEntry
            placeholder='Enter your password'
          />
        </View>
      </ScrollView>
      <View style={styles.saveChangesButtonContainer}>
        <Button input='Save Changes' onPress={gotoProfile} />
      </View>
    </SafeAreaView>
  )
}

export default ChangePassword;