import { View, Image, TouchableOpacity, Text } from 'react-native'
import React from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAngleRight, faBell, faCamera, faMoon, faQuestionCircle, faRightFromBracket, faTicket, faUser } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import SettingSection from '../../components/SettingSection';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList, MainStackParamList } from '../../types/navigation';

const Profile = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const rootNavigator = useNavigation<NativeStackNavigationProp<MainStackParamList>>();
  const { bottom } = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={[styles.container, { paddingBottom: bottom }]}
      >
        <Image
          source={require('../../assets/images/concertHeader.jpg')}
          style={styles.headerImage}
        />

        <View style={styles.profilePictureContainer}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/67.jpg' }}
            style={styles.profilePicture}
          />
          <TouchableOpacity style={styles.cameraIconContainer}>
            <FontAwesomeIcon icon={faCamera as IconProp} color='#fff' />
          </TouchableOpacity>
        </View>

        <View style={styles.profileUserDetailsContainer}>
          <Text style={styles.userName}>Rachel Johnson</Text>
          <Text style={styles.userAddress}>Los Angeles, USA</Text>
        </View>

        <TouchableOpacity
          style={styles.ticketBookedButton}
          onPress={() => navigation.navigate('MainTabNavigator', { screen: 'MyTicket' })}
        >
          <FontAwesomeIcon icon={faTicket as IconProp} size={16} style={styles.ticketIcon} />
          <Text style={styles.ticketBookedText}>You've 3 tickets already booked</Text>
          <FontAwesomeIcon icon={faAngleRight as IconProp} size={16} style={styles.rightArrowIcon} />
        </TouchableOpacity>

        <View style={styles.settingsSection}>
          <Text style={styles.settingsHeaderText}>Settings</Text>

          <SettingSection
            leftIcon={faUser as IconProp}
            onPress={() => navigation.navigate('AccountStack', { screen: 'AccountSetting' })}
            sectionText='Account Settings'
          />
          <SettingSection
            leftIcon={faBell as IconProp}
            onPress={() => navigation.navigate('Notification')}
            sectionText='Notifications'
          />
          <SettingSection
            leftIcon={faMoon as IconProp}
            onPress={() => undefined}
            rightSwitch={true}
            sectionText='Dark Mode'
          />
          <SettingSection
            leftIcon={faQuestionCircle as IconProp}
            onPress={() => undefined}
            sectionText='Help Centre'
          />
          <SettingSection
            leftIcon={faRightFromBracket as IconProp}
            onPress={() => rootNavigator.replace('AuthStack', { screen: 'AuthOptions' })}
            sectionText='Log Out'
            logout={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Profile;