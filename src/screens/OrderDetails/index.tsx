import { View, ScrollView, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { styles } from './style';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { EventStackParamList } from '../../types/navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventDetailsCard from '../../components/EventDetailsCard';
import PaymentCard from '../../components/PaymentCard';
import Input from '../../components/Input';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import UserVerified from '../../components/UserVerifiedBottomsheet';
import { useToast } from 'react-native-toast-notifications';
import Button from '../../components/Button';
import Bottomsheet from '../../components/Bottomsheet';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { banks } from './data';

const OrderDetails = () => {
  const navigation = useNavigation<NativeStackNavigationProp<EventStackParamList, 'OrderDetails'>>();
  const route = useRoute<RouteProp<EventStackParamList, 'OrderDetails'>>();
  const { event } = route.params;
  const [isPaymentMethodOpen, setIsPaymentMethodOpen] = useState(false);
  const [isPaymentSuccessOpen, setIsPaymentSuccessOpen] = useState(false);
  const toast = useToast();
  const [redeem, setRedeem] = useState('');
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(0);
  const [selectedBank, setSelectedBank] = useState(banks[0]);

  const chooseBank = () => {
    setIsPaymentMethodOpen(true);
  }

  const redeemVerifier = () => {
    if (redeem.length < 6) {
      toast.show("Fill up the valid redeem code");
    } else {
      setIsPaymentSuccessOpen(true);
    }
  }

  const booked = () => {
    navigation.popToTop();
    navigation.goBack();
  }

  const choosePaymentMethod = (index: number) => {
    setSelectedCardIndex(index);
    setSelectedBank(banks[index]);
  }

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right', 'bottom']}>
      <ScrollView style={styles.scrollViewStyle}>
        <View style={styles.container}>
          <View style={styles.cardContainer}>
            <EventDetailsCard event={event} />
          </View>

          <View style={styles.paymentMethodHeader}>
            <View>
              <Text style={styles.paymentTitleText}>Payment Method</Text>
              <Text style={styles.paymentDetailsText}>Based on your recently used</Text>
            </View>
            <TouchableOpacity onPress={chooseBank}>
              <Text style={styles.viewallText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.defaultPaymentCardContainer}>
            <PaymentCard
              img={selectedBank.img}
              title={selectedBank.title}
              balance={selectedBank.balance}
              hasPressed={true}
              canPress={false}
            />
          </View>

          <View style={styles.redeemcodeContainer}>
            <Text style={styles.redeemCodeText}>Redeem code</Text>
            <View style={styles.redeemInputContainer}>
              <Input
                placeholder='Write your redeem code'
                onChange={setRedeem}
                value={redeem}
              />
              <View style={styles.rightIconContainer}>
                <FontAwesomeIcon icon={faCircleCheck as IconProp} size={27} color='#1ebe8e' />
              </View>
            </View>
          </View>

          <View style={styles.orderSummaryContainer}>
            <Text style={styles.summaryHeaderText}>Order Summary</Text>

            <View style={styles.priceContainer}>
              <Text style={styles.priceText}>Price</Text>
              <Text style={styles.priceText}>$289</Text>
            </View>
            <View style={styles.feesContainer}>
              <Text style={styles.feesText}>Fee</Text>
              <Text style={styles.feesText}>$10</Text>
            </View>
            <View style={styles.totalPriceContainer}>
              <Text style={styles.totalPaymentText}>Total Payment</Text>
              <Text style={styles.totalPaymentText}>$299</Text>
            </View>
          </View>

          <Bottomsheet
            isOpen={isPaymentMethodOpen}
            onClose={() => setIsPaymentMethodOpen(false)}
            sheetHeight={'70%'}
          >
            <View style={styles.bottomsheetHeader}>
              <Text style={styles.bottomsheetTitle}>Payment Method</Text>
              <TouchableOpacity>
                <Text style={styles.bottomsheetAddnewText}>Add New</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.bottomSheetScrollView}
            >
              {banks.map((item, index) =>
                <PaymentCard
                  key={index}
                  img={item.img}
                  title={item.title}
                  balance={item.balance}
                  canPress={true}
                  hasPressed={selectedCardIndex === index}
                  onPress={() => choosePaymentMethod(index)}
                />)}
            </ScrollView>

            <View style={styles.bottomsheetButtonContainer}>
              <Button
                input='Choose'
                onPress={() => setIsPaymentMethodOpen(false)}
              />
            </View>
          </Bottomsheet>

          <Bottomsheet isOpen={isPaymentSuccessOpen} onClose={() => setIsPaymentSuccessOpen(false)}>
            <ScrollView>
              <UserVerified
                buttontext='Return to Homepage'
                headingText='Successfully Booked'
                firstLine="You've successfully booked the ticket, for detailed
                  information, you can check on ticket page."
                onLogin={booked} />
            </ScrollView>
          </Bottomsheet>
        </View>
      </ScrollView>

      <View style={styles.confirmButtonContainer}>
        <Button input='Confirm' onPress={redeemVerifier} />
      </View>
    </SafeAreaView>
  )
}

export default OrderDetails;