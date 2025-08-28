/* eslint-disable react/no-unstable-nested-components */
import { FlatList, Image, Text, useWindowDimensions, View } from 'react-native'
import React from 'react'
import { styles } from './style';
import { SafeAreaView, } from 'react-native-safe-area-context';
import { events } from '../Explore/data';
import EventDetailsCard from '../../components/EventDetailsCard';

const SearchMap = () => {
  const { width } = useWindowDimensions();

  const numberOfParticipants = () => {
    const answer = Math.round((Math.random()) * 1000) + 200;
    return answer;
  }

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right']}>
      <View style={[styles.safeAreaStyle, width > 600 ? styles.directionRow : undefined]}>
        <View style={styles.mapStyle}>
          <Image
            source={require('../../assets/images/mapSearchEvent.png')}
            style={styles.imageStyle}
          />
        </View>

        <View style={[styles.nearestEventListContainer,]}>
          <FlatList
            data={events}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <EventDetailsCard participantsNumber={numberOfParticipants()} event={item} />}
            stickyHeaderIndices={[0]}
            ItemSeparatorComponent={() => <View style={styles.listSeparator} />}
            ListHeaderComponent={() =>
              <View style={styles.listHeader}>
                <Text style={styles.listHeaderText}>Nearest Events</Text>
              </View>
            }
            ListFooterComponent={() => <View style={styles.footerStyle} />}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

export default SearchMap;