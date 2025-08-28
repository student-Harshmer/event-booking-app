import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { AppStackParamList } from '../../types/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { ScrollView } from 'react-native-gesture-handler';
import Button from '../../components/Button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const TicketDetails = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { params: { event } } = useRoute<RouteProp<AppStackParamList, 'TicketDetails'>>();
  const [isFavourite, setIsFavourite] = useState(false);
  const { bottom } = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right']}>
      <ScrollView style={styles.container}>
        <View style={styles.bigTicket}>
          <View style={styles.imageHeaderContainer}>
            <View style={styles.categoryContainer}>
              <Text>{event.category}</Text>
            </View>
            <TouchableOpacity
              onPress={() => setIsFavourite(!isFavourite)}
              style={styles.iconContainer}
            >
              <FontAwesomeIcon
                icon={faHeart as IconProp}
                color={isFavourite ? '#f00' : '#a0a0a0'}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: event.image }}
              style={styles.imageStyle}
            />
          </View>

          <View style={styles.titlePriceContainer}>
            <Text style={styles.titleText}>{event.title}</Text>
            <View style={event.price === 'Free' ? styles.freePriceContainer : styles.priceContainer}>
              <Text style={event.price === 'Free' ? styles.freePriceText : styles.priceText}>{event.price}</Text>
            </View>
          </View>

          <View style={styles.ticketHolderDetailsContainer}>
            <View style={styles.ticketHolderContainer}>
              <Text style={styles.ticketText}>Ticket Holder</Text>
              <Text style={styles.boldText}>Rizal Dwayne</Text>
            </View>
            <View style={styles.dateContainer}>
              <Text style={styles.ticketText}>Date</Text>
              <Text style={styles.boldText}>{event.date} at 10 AM</Text>
            </View>
          </View>

          <View style={styles.locationDetailsContainer}>
            <View style={styles.ticketHolderContainer}>
              <Text style={styles.ticketText}>Location</Text>
              <Text style={styles.boldText}>{event.address}</Text>
            </View>
            <View style={styles.dateContainer}>
              <Text style={styles.ticketText}>Seat</Text>
              <Text style={styles.boldText}>B23, B24</Text>
            </View>
          </View>

          <View style={styles.dashedLineContainer}>
            <View style={styles.halfcircle1} />
            <View style={styles.dashedLine} />
            <View style={styles.halfcircle2} />
          </View>

          <View style={styles.barcodeImageContainer}>
            <Image
              source={require('../../assets/images/barcode.png')}
              style={styles.barcodeImagestyle}
            />
            <Text style={styles.barcodescanText}>Scan the barcode</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.ticketDownloadButton, { paddingBottom: bottom + 10 }]}>
        <Button input='Donload Ticket' onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  )
}

export default TicketDetails;