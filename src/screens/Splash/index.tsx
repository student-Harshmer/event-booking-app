import { Image, View } from 'react-native'
import React, { useEffect } from 'react'
import { styles } from './style';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../../types/navigation';

const SplashScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();

  useEffect(() => {
    const timeout = setTimeout(() => {
      navigation.navigate('AuthStack', { screen: 'AuthOptions' });
    }, 2000)
    return () => {
      clearTimeout(timeout);
    }
  }, [navigation]);

  return (
    <View style={styles.container} >
      <Image
        source={require('../../assets/images/AppStart.png')}
        style={styles.imageStyle}
      />
    </View>
  )
}

export default SplashScreen;