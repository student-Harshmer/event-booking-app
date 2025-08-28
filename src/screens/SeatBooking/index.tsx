import { Image, ScrollView, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { styles } from './style'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { EventStackParamList } from '../../types/navigation';
import EventDetailsCard from '../../components/EventDetailsCard';
import Button from '../../components/Button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Seat from '../../components/Seat';
import { useToast } from 'react-native-toast-notifications';

const SeatBooking = () => {
  const navigation = useNavigation<NativeStackNavigationProp<EventStackParamList, 'SeatBooking'>>();
  const route = useRoute<RouteProp<EventStackParamList, 'SeatBooking'>>();
  const { event } = route.params;
  const { bottom } = useSafeAreaInsets();
  const [seats, setSeats] = useState<string[]>([]);
  const toast = useToast();

  const seatBookingHandler = (seatNumber: string) => {
    if (seats.includes(seatNumber)) {
      const index = seats.indexOf(seatNumber);
      setSeats(prev => prev.filter((_, i) => i !== index));
    }
    else
      setSeats(prev => [...prev, seatNumber]);
  }

  const confirmHandler = () => {
    if (seats.length > 0)
      navigation.navigate('OrderDetails', { event: event });
    else
      toast.show('Please select seats first');
  }

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={[styles.container, { paddingBottom: bottom }]}>

        <View style={styles.cardContainer}>
          <EventDetailsCard event={event} />
        </View>

        <View style={styles.seatChooseHeader}>
          <Text style={styles.seatHeaderText}>Choose seat</Text>

          <View style={styles.lightImageContainer}>
            <Image
              source={require('../../assets/images/lightShadedImage.png')}
              style={styles.lightShadeImageStyle}
            />
          </View>

        </View>

        <View style={styles.bookSeatsContainer}>
          <View style={styles.leftPart}>
            <View style={styles.leftPartRow}>
              <Seat isAvailable={false} seatNumber='A3' />
              <Seat isAvailable seatNumber='A2' onPress={() => seatBookingHandler('A2')} />
              <Seat isAvailable seatNumber='A1' onPress={() => seatBookingHandler('A1')} />
            </View>
            <View style={styles.leftPartRow}>
              <Seat isAvailable={false} seatNumber='B5' />
              <Seat isAvailable seatNumber='B4' onPress={() => seatBookingHandler('B4')} />
              <Seat isAvailable seatNumber='B3' onPress={() => seatBookingHandler('B3')} />
              <Seat isAvailable seatNumber='B2' onPress={() => seatBookingHandler('B2')} />
              <Seat isAvailable={false} seatNumber='B1' />
            </View>
            <View style={styles.leftPartRow}>
              <Seat isAvailable={false} seatNumber='C5' />
              <Seat isAvailable seatNumber='C4' onPress={() => seatBookingHandler('C4')} />
              <Seat isAvailable seatNumber='C3' onPress={() => seatBookingHandler('C3')} />
              <Seat isAvailable seatNumber='C2' onPress={() => seatBookingHandler('C2')} />
              <Seat isAvailable={false} seatNumber='C1' />
            </View>
            <View style={styles.leftPartRow}>
              <Seat isAvailable={false} seatNumber='D5' />
              <Seat isAvailable seatNumber='D4' onPress={() => seatBookingHandler('D4')} />
              <Seat isAvailable seatNumber='D3' onPress={() => seatBookingHandler('D3')} />
              <Seat isAvailable seatNumber='D2' onPress={() => seatBookingHandler('D2')} />
              <Seat isAvailable seatNumber='D1' onPress={() => seatBookingHandler('D1')} />
            </View>
            <View style={styles.leftPartRow}>
              <Seat isAvailable={false} seatNumber='E5' />
              <Seat isAvailable seatNumber='E4' onPress={() => seatBookingHandler('E4')} />
              <Seat isAvailable seatNumber='E3' onPress={() => seatBookingHandler('E3')} />
              <Seat isAvailable seatNumber='E2' onPress={() => seatBookingHandler('E2')} />
              <Seat isAvailable={false} seatNumber='E1' />
            </View>
            <View style={styles.leftPartRow}>
              <Seat isAvailable={false} seatNumber='F3' />
              <Seat isAvailable seatNumber='F2' onPress={() => seatBookingHandler('F2')} />
              <Seat isAvailable seatNumber='F1' onPress={() => seatBookingHandler('F1')} />
            </View>
          </View>
          <View style={styles.rightPart}>
            <View style={styles.rightPartRow}>
              <Seat isAvailable={false} seatNumber='A4' />
              <Seat isAvailable={false} seatNumber='A5' />
              <Seat isAvailable={false} seatNumber='A6' />
            </View>
            <View style={styles.rightPartRow}>
              <Seat isAvailable seatNumber='B6' onPress={() => seatBookingHandler('B6')} />
              <Seat isAvailable={false} seatNumber='B7' />
              <Seat isAvailable seatNumber='B8' onPress={() => seatBookingHandler('B8')} />
              <Seat isAvailable={false} seatNumber='B9' />
              <Seat isAvailable={false} seatNumber='B10' />
            </View>
            <View style={styles.rightPartRow}>
              <Seat isAvailable={false} seatNumber='C6' />
              <Seat isAvailable={false} seatNumber='C7' />
              <Seat isAvailable seatNumber='C8' onPress={() => seatBookingHandler('C8')} />
              <Seat isAvailable={false} seatNumber='C9' />
              <Seat isAvailable={false} seatNumber='C10' />
            </View>
            <View style={styles.rightPartRow}>
              <Seat isAvailable={false} seatNumber='D6' />
              <Seat isAvailable seatNumber='D7' onPress={() => seatBookingHandler('D7')} />
              <Seat isAvailable seatNumber='D8' onPress={() => seatBookingHandler('D8')} />
              <Seat isAvailable={false} seatNumber='D9' />
              <Seat isAvailable seatNumber='D10' onPress={() => seatBookingHandler('D10')} />
            </View>
            <View style={styles.rightPartRow}>
              <Seat isAvailable={false} seatNumber='E6' />
              <Seat isAvailable={false} seatNumber='E7' />
              <Seat isAvailable seatNumber='E8' onPress={() => seatBookingHandler('E8')} />
              <Seat isAvailable={false} seatNumber='E9' />
              <Seat isAvailable={false} seatNumber='E10' />
            </View>
            <View style={styles.rightPartRow}>
              <Seat isAvailable seatNumber='F4' onPress={() => seatBookingHandler('F4')} />
              <Seat isAvailable={false} seatNumber='F5' />
              <Seat isAvailable seatNumber='F6' onPress={() => seatBookingHandler('F6')} />
            </View>
          </View>
        </View>

        <View style={styles.seatTypeContainer}>
          <View style={styles.seatTypeLogo}>
            <View style={[styles.disabled, styles.seatTypeIndicator]} />
            <Text style={styles.seatTypeText}>Reserved</Text>
          </View>
          <View style={styles.seatTypeLogo}>
            <View style={[styles.available, styles.seatTypeIndicator]} />
            <Text style={styles.seatTypeText}>Available</Text>
          </View>
          <View style={styles.seatTypeLogo}>
            <View style={[styles.selected, styles.seatTypeIndicator]} />
            <Text style={styles.seatTypeText}>Selected</Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.selectedSeatDetailsContainer}>
          <Text style={styles.selectedSeatText}>
            {seats.length === 0 ? 'No Seats selected' : `Selected ${seats.length} Seat`}
          </Text>
          <Text style={styles.selectedSeatNameText}>
            {seats.length > 5 ? seats.slice(0, 5).join(', ') + ',...' : seats.join(', ')}
          </Text>
        </View>

      </ScrollView>
      <View style={styles.confirmButtonContainer}>
        <Button input='Confirm' onPress={confirmHandler} />
      </View>
    </SafeAreaView>
  )
}

export default SeatBooking;