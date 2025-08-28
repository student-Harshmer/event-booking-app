import { ImageBackground, Text, View } from 'react-native'
import React from 'react'
import { styles } from './style';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation';
import Button from '../../components/Button';

const AuthOptions = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { bottom } = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right']}>
      <View style={styles.container}>
        <ImageBackground
          source={require('../../assets/images/auth.png')}
          style={styles.backgroundImageStyle}
        >
          <LinearGradient
            colors={['transparent', 'rgba(23,27,46,0.7)', 'rgba(23,27,46,1)']}
            style={styles.shadowOverlay}
          />

          <View style={[styles.detailsContainer, { paddingBottom: bottom }]}>
            <Text style={styles.detailsHeaderText}>
              Discover Event Near By You
            </Text>
            <Text style={styles.description}>
              Discover and find events nearby you and book the events easily
              by using our AI powered app
            </Text>
            <View style={styles.buttonsContainer}>
              <View style={styles.registerButton}>
                <Button input='Register' bgColor='#171b2e' onPress={() => navigation.navigate('Register')} />
              </View>
              <View style={styles.signInButton}>
                <Button input='Sign In' onPress={() => navigation.navigate('SignIn')} />
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  )
}

export default AuthOptions;