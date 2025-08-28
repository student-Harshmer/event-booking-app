import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './style'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { EventStackParamList } from '../../types/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import ExploreIcon from '../../assets/icons/Explore';
import Button from '../../components/Button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const EventDetails = () => {
  const navigation = useNavigation<NativeStackNavigationProp<EventStackParamList, 'EventDetails'>>();
  const route = useRoute<RouteProp<EventStackParamList, 'EventDetails'>>();
  let text = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis adipisci harum omnis libero itaque necessitatibus eligendi modi fugit ducimus";
  text += " dcid jdvicjf cdjiji jecdij eicsjikc cjid necjkn bdcjn eichnicd jxbj mdck dcmk";
  const { event } = route.params;
  const [expanded, setExpanded] = useState(false);

  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: event.image }}
            style={styles.imageStyle}
          />
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.priceTitleContainer}>
            <Text style={styles.titleText}>{event.title}</Text>
            <View style={styles.priceContainer}>
              <Text style={styles.priceText}>{event.price}</Text>
            </View>
          </View>

          <View style={styles.participantDetailsContainer}>
            <Text style={styles.participantTextParent}>
              <Text style={styles.participantTextChild}>
                {event.participants}
              </Text> participants  <FontAwesomeIcon icon={faCircle as IconProp} color='#9fa0a9' size={6} />
              <Text>  {event.date}</Text>
            </Text>
          </View>

          <View style={styles.aboutContainer}>
            <Text style={styles.aboutEventText}>About Event</Text>

            <View style={styles.expandableContainer}>
              <Text numberOfLines={expanded ? undefined : 3} style={styles.about}>
                {text}
              </Text>

              {text.length > 100 && (
                <TouchableOpacity
                  style={styles.readMoreButton}
                  onPress={() => setExpanded(prev => !prev)}>
                  <Text style={styles.readMore}>
                    {expanded ? 'Read less' : 'Read more'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          <View style={styles.artistDetailsContainer}>
            <Image
              source={{ uri: event.organizerAvatar }}
              style={styles.artistImageStyle}
            />
            <Text style={styles.artistnameText}>{event.organizer}</Text>
          </View>
        </View>
        <View style={styles.mapContainer}>
          <Text style={styles.mapTitle}>Maps</Text>

          <View style={{ position: 'relative' }}>
            <View style={styles.mapButtonContainer}>
              <TouchableOpacity
                style={styles.mapButton}
                onPress={() => navigation.navigate('MapDirection')}
              >
                <ExploreIcon color='#fff' size={20} />
                <Text style={styles.directMapText}>Direct map</Text>
              </TouchableOpacity>
            </View>
            <Image
              source={require('../../assets/images/Map.png')}
              style={styles.mapImageStyle}
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.bookButtonContainer}>
        <Button
          input='Book Now'
          onPress={() => navigation.navigate('SeatBooking', { event: event })}
        />
      </View>
    </SafeAreaView>
  )
}

export default EventDetails;