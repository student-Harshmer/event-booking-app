import React from 'react'
import { styles } from './style';
import { SafeAreaView } from 'react-native-safe-area-context';
import SettingSection from '../../components/SettingSection';
import { faLocationDot, faLock, faUser } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AccountStackParamList } from '../../types/navigation';

const AccountSetting = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AccountStackParamList>>();

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={styles.container}>
        <SettingSection
          leftIcon={faUser as IconProp}
          onPress={() => navigation.navigate('EditProfile')}
          sectionText='Edit Profile'
        />
        <SettingSection
          leftIcon={faLocationDot as IconProp}
          onPress={() => navigation.navigate('SetLocation')}
          sectionText='Location'
        />
        <SettingSection
          leftIcon={faLock as IconProp}
          onPress={() => navigation.navigate('ChangePassword')}
          sectionText='Change Password'
        />
      </ScrollView>
    </SafeAreaView>
  )
}

export default AccountSetting;