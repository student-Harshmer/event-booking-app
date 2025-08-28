/* eslint-disable react/no-unstable-nested-components */
import { View, FlatList, Text, TouchableOpacity, ScrollView, Image, Switch } from 'react-native'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './style';
import Input from '../../components/Input';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAngleRight, faSearch } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { events } from '../Explore/data';
import UpcomingEventCard from '../../components/UpcomingEventCard';
import RecentSearch from '../../components/RecentSearch';
import Bottomsheet from '../../components/Bottomsheet';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import Button from '../../components/Button';
import FilterEvent from '../../components/FilterEvent';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../types/navigation';

const Search = () => {
  const [search, setSearch] = useState('');
  const [debounceSearch, setDebounceSearch] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout>(undefined);
  const [showAll, setShowAll] = useState(false);
  const [clearRecent, setClearRecent] = useState(false);
  const { bottom } = useSafeAreaInsets();
  const { params } = useRoute<RouteProp<AppStackParamList, 'Search'>>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const [date, setDate] = useState('');
  const [switchEnabled, setSwitchEnabled] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    if (params?.showFilterSheet) {
      setShowFilter(true);
    }
  }, [params?.showFilterSheet]);

  useEffect(() => {
    setShowAll(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setDebounceSearch(search);
    }, 300);

    return () => {
      clearTimeout(timeoutRef.current);
    }
  }, [search]);

  const searchResult = useMemo(() => {
    return events.filter(x => x.category.toLowerCase().includes(debounceSearch.toLowerCase().trim()));
  }, [debounceSearch]);

  const onFilterSheetClose = () => {
    setShowFilter(false);
    navigation.replaceParams({ showFilterSheet: false });
  }

  const gotoMap = () => {
    setShowFilter(false);
    navigation.navigate('SearchMap');
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <View style={styles.inputContainer}>
        <View style={styles.searchIconContainer}>
          <FontAwesomeIcon icon={faSearch as IconProp} size={18} color='#a0a0a0' />
        </View>
        <Input
          value={search}
          onChange={setSearch}
          placeholder='Search...'
          style={styles.searchInputStyle}
        />
      </View>

      <View style={styles.searchedOutputContainer}>
        {search.trim() === '' ?
          <View style={styles.recentSearchContainer}>
            <View style={styles.recentSearchHeader}>
              <Text style={styles.recentSearchText}>Recently Searched</Text>
              <TouchableOpacity onPress={() => setClearRecent(true)}>
                <Text style={styles.clearAllText}>Clear All</Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.recentSearches, clearRecent ? styles.noDisplay : undefined]}>
              <RecentSearch title='Concert' onSearch={(item) => { setSearch(item) }} />
              <RecentSearch title='Workshop' onSearch={(item) => { setSearch(item) }} />
              <RecentSearch title='Art Exhibition' onSearch={(item) => { setSearch(item) }} />
              <RecentSearch title='Networking' onSearch={(item) => { setSearch(item) }} />
              <RecentSearch title='Conference' onSearch={(item) => { setSearch(item) }} />
            </View>
          </View>
          :
          <View>
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[styles.listContainerStyle, { paddingBottom: bottom }]}
              data={showAll === true ? events : searchResult}
              renderItem={({ item }) => <UpcomingEventCard event={item} />}
              ListEmptyComponent={() => <Text style={styles.listEmptyText}>No events found</Text>}
              ItemSeparatorComponent={() => <View style={styles.itemseparator} />}
              stickyHeaderIndices={[0]}
              ListHeaderComponent={() =>
                <View style={styles.listHeader}>
                  <Text style={styles.listHeaderTitle}>Upcoming Events</Text>
                  <TouchableOpacity
                    style={styles.seeAllButton}
                    onPress={() => setShowAll(true)}
                  >
                    <Text style={styles.seeAllText}>See All</Text>
                  </TouchableOpacity>
                </View>
              }
            />
          </View>
        }
      </View>

      <Bottomsheet sheetHeight={'80%'} isOpen={showFilter} onClose={onFilterSheetClose}>
        <View style={styles.sheetHeader}>
          <Text style={styles.filterText}>Filters</Text>
          <TouchableOpacity>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.bottomsheetContainer}>
          <View style={styles.priceRangeContainer}>
            <Text style={styles.priceRangeText}>Price Range</Text>
            <Image
              source={require('../../assets/images/priceRange.png')}
              style={styles.imageStyle}
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.instantbookContainer}>
            <Text style={styles.instantbookText}>Instant book only</Text>
            <View style={styles.switchTextContainer}>
              <View style={styles.detailsTextContainer}>
                <Text style={styles.detailsText}>
                  Book without waiting for the organizer to respond.
                </Text>
              </View>
              <View style={styles.switchContainer}>
                <Switch
                  style={styles.switchStyle}
                  trackColor={{ false: '#cccccc', true: '#f94dde' }}
                  value={switchEnabled}
                  onValueChange={() => setSwitchEnabled(!switchEnabled)}
                  thumbColor={switchEnabled ? '#fff' : '#fff'}
                  ios_backgroundColor={'#cccccc'}
                />
              </View>
            </View>
          </View>

          <View style={styles.separator} />

          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>Sort by date</Text>
            <Input
              value={date}
              onChange={setDate}
              placeholder='Select date range'
              style={styles.bottomSheetInputStyle}
              placeholderTextColor={'#a0a0a0'}
            />
          </View>

          <View style={styles.searchMapContainer}>
            <Text style={styles.dateText}>Search from map</Text>
            <TouchableOpacity
              style={styles.mapSearchButton}
              onPress={gotoMap}
            >
              <Text style={styles.mapSearchText}>Tap to search from the map</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoryCotainer}>
            <Text style={styles.dateText}>Sort by category</Text>
            <TouchableOpacity style={styles.rightArrowIconContainer}>
              <FontAwesomeIcon
                icon={faAngleRight as IconProp}
                size={18}
                color='#a0a0a0'
              />
            </TouchableOpacity>
            <Input
              value={date}
              onChange={setDate}
              placeholder='Select category'
              style={styles.bottomSheetInputStyle}
              placeholderTextColor={'#a0a0a0'}
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.eventsTypeContainer}>
            <FilterEvent filter='Show Nearby You' />
            <FilterEvent filter='Show Free Events' />
            <FilterEvent filter='E-ticket only' />
          </View>

        </ScrollView>
        <View style={[styles.resultButtonContainer, { paddingBottom: bottom }]}>
          <Button input='Show 22 results' onPress={() => undefined} />
        </View>
      </Bottomsheet>

    </SafeAreaView >
  )
}

export default Search;