import { Image, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './style';
import { ScrollView } from 'react-native-gesture-handler';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import Button from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AccountStackParamList } from '../../types/navigation';

const SetLocation = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AccountStackParamList>>();

  const gotoProfile = () => {
    navigation.goBack();
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={require('../../assets/images/setLocation.png')}
          style={styles.imageStyle}
        />

        <View style={styles.locationDetailsContainer}>
          <Text style={styles.locationText}>Your Location</Text>
          <View style={styles.locationDetails}>
            <View style={styles.locationIconContainer}>
              <FontAwesomeIcon icon={faLocationDot as IconProp} size={27} color='#e93dce' />
            </View>
            <View style={styles.details}>
              <Text style={styles.location}>Rachel Johnson</Text>
              <Text style={styles.address}>
                789 Hollywood Blvd Apt 12, Los Angeles, California 90028
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.confirmButtonContainer}>
        <Button input='Confirm Address' onPress={gotoProfile} />
      </View>
    </SafeAreaView>
  )
}

export default SetLocation;