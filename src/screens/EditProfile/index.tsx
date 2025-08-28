import { Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './style';
import { ScrollView } from 'react-native-gesture-handler';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AccountStackParamList } from '../../types/navigation';

const EditProfile = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AccountStackParamList>>();
  const [name, setName] = useState('');
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');

  const gotoProfile = () => {
    navigation.goBack();
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.inputContainer}>
          <Text style={styles.inputHeaderText}>Full Name</Text>
          <Input
            value={name}
            onChange={setName}
            placeholder='Rachel Johnson'
            style={styles.inputStyle}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.inputHeaderText}>Username</Text>
          <Input
            value={userName}
            onChange={setUserName}
            placeholder='Rachel Johnson'
            style={styles.inputStyle}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.inputHeaderText}>Email</Text>
          <Input
            value={email}
            onChange={setEmail}
            placeholder='Rachel Johnson'
            style={styles.inputStyle}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.inputHeaderText}>Phone Number</Text>
          <Input
            value={number}
            onChange={setNumber}
            placeholder='Rachel Johnson'
            style={styles.inputStyle}
          />
        </View>
      </ScrollView>

      <View style={styles.saveChangesButtonContainer}>
        <Button input='Save Changes' onPress={gotoProfile} />
      </View>
    </SafeAreaView>
  )
}

export default EditProfile;