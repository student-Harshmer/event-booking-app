import { View, Text, ScrollView, Image, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faBell, } from '@fortawesome/free-regular-svg-icons'
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { eventList, events } from './data'
import EventCard from '../../components/EventCard'
import CategoryConcert from '../../components/CategoriesConcert'
import { ongoingEvents } from './data'
import OnGoingEvent from '../../components/OngoingEvent'
import { useNavigation } from '@react-navigation/native'
import { Event } from '../../types/eventCard'
import { AppStackParamList } from '../../types/navigation'
import Events from '../../components/Event'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useHeaderPadding } from '../../hooks/useHeaderPadding'

const Explore = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const paddingTop = useHeaderPadding();

  const onEventCardPress = (eventData: Event) => {
    navigation.navigate('EventStack', {
      screen: 'EventDetails',
      params: { event: eventData }
    });
  }

  const gotoProfile = () => {
    navigation.navigate('MainTabNavigator', { screen: 'Profile' });
  }

  const gotoNotifications = () => {
    navigation.navigate('Notification');
  }

  return (
    <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <View style={[styles.header, { paddingTop: paddingTop }]}>
          <View style={styles.upperHeader}>
            <Image
              source={require('../../assets/images/restLogo1.png')}
              style={styles.logoImageStyle}
            />
            <View style={styles.profileDetailsContainer}>
              <TouchableOpacity
                onPress={gotoNotifications}
                style={styles.bellIconContainer}
              >
                <View style={styles.notifyView} />
                <FontAwesomeIcon icon={faBell as IconProp} size={25} color='#fff' />
              </TouchableOpacity>
              <TouchableOpacity onPress={gotoProfile}>
                <Image
                  source={{ uri: 'https://randomuser.me/api/portraits/women/67.jpg' }}
                  style={styles.profilePicStyle}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.headerSearchContainer}>
            <Text style={styles.headingText}>Discover amazing event near by you.</Text>
            <View style={styles.searchInputContainer}>
              <View style={styles.searchIconContainer}>
                <FontAwesomeIcon icon={faSearch as IconProp} color='#a1a2ac' size={17} />
              </View>
              <TouchableOpacity
                style={styles.searchButton}
                onPress={() => navigation.navigate('Search', { showFilterSheet: false })}
              >
                <Text style={styles.searchButtonText}>
                  Search...
                </Text>
              </TouchableOpacity>
            </View>

          </View>

          <View style={styles.eventsContainer}>
            <FlatList
              data={eventList}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => <Events title={item.title} />}
              contentContainerStyle={styles.eventListStyle}
              keyExtractor={item => item.id}
            />
          </View>
        </View>

        <View style={styles.eventsCardContainer}>
          <View style={styles.eventsCardHeader}>
            <Text style={styles.eventCardHeaderTitle}>Nearest Concert</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.cardContentContainer}>
            <FlatList
              data={events}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => <EventCard onPress={() => onEventCardPress(item)} event={item} />}
              contentContainerStyle={styles.eventCardStyle}
              keyExtractor={item => item.id}
            />
          </View>
        </View>

        <View style={styles.categoryView}>
          <View style={styles.categoryHeader}>
            <Text style={styles.categoryHeaderText1}>Category</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoriesContainer}>
            <CategoryConcert
              img={require('../../assets/images/authOptionsImg.webp')}
              title='Live Concert'
              totalEvents={12}
            />
            <CategoryConcert
              img={require('../../assets/images/artImage.jpg')}
              title='Art Exhibition'
              totalEvents={8}
            />
            <CategoryConcert
              img={require('../../assets/images/sports.webp')}
              title='Sport Tournament'
              totalEvents={46}
            />
          </View>
        </View>

        <View style={styles.onGoingView}>
          <View style={styles.onGoingHeader}>
            <Text style={styles.categoryHeaderText1}>On Going</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.onGoingEventsContainer}>
            <OnGoingEvent item={ongoingEvents[0]} />
            <OnGoingEvent item={ongoingEvents[1]} />
            <OnGoingEvent item={ongoingEvents[2]} />
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

export default Explore;