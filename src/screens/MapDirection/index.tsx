import { View, Text, Image, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { styles } from './style'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faLocationDot, } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import MapReachMethod from '../../components/MapReachMethod'

const MapDirection = () => {
  const { bottom } = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={[styles.container, { paddingBottom: bottom }]}>
        <View style={styles.mapContainer}>
          <View style={styles.mapHeader}>
            <FontAwesomeIcon icon={faLocationDot as IconProp} color='#fff' />
            <Text style={styles.mapHeaderText}>The event location is 12km from you</Text>
          </View>
          <View style={styles.mapView}>
            <Image
              source={require('../../assets/images/MapDistance.png')}
              style={styles.mapStyle}
            />
          </View>
        </View>

        <View style={styles.reachMethodContainer}>
          <Text style={styles.reachMethodText}>Method</Text>

          <MapReachMethod
            method='Walking'
            distance='12 km'
            time='1 hrs 8 mins'
          />
          <MapReachMethod
            method='Motorcycle'
            distance='12 km'
            time='30 mins'
          />
          <MapReachMethod
            method='Car'
            distance='12 km'
            time='10 mins'
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default MapDirection;