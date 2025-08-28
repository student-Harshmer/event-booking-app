import { Image, ScrollView, Switch, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { styles } from './style'
import Input from '../../components/Input'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faAngleRight, faClose, faSearch } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { events, ongoingEvents } from '../Explore/data'
import UpcomingEventCard from '../../components/UpcomingEventCard'
import { Text } from '@react-navigation/elements'
import OnGoingEvent from '../../components/OngoingEvent'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import FilterEvent from '../../components/FilterEvent'
import Button from '../../components/Button'
import Bottomsheet from '../../components/Bottomsheet'
import { MainTabParamList } from '../../types/navigation'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'

type FilterStatus = 'Near By' | 'Free' | 'E-Ticket Only';
type Filter = FilterStatus[] | string[];
const CATEGORIES = [...new Set(events.map(item => item.category))];
const exclude = ["Near By", "Free", "E-Ticket Only"];

const Favourite = () => {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList, 'Favourite'>>();
  const { params } = useRoute<RouteProp<MainTabParamList, 'Favourite'>>();
  const [search, setSearch] = useState('');
  const [index, setIndex] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
  const { bottom } = useSafeAreaInsets();
  const [date, setDate] = useState('');
  const [switchEnabled, setSwitchEnabled] = useState(false);
  const [debounceSearch, setDebounceSearch] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout>(undefined);
  const [showDropdown, setShowDropdown] = useState(false);
  const [filter, setFilter] = useState<Filter>([]);

  useEffect(() => {
    if (params?.showFilterSheet) {
      setShowFilter(true);
    }
  }, [params?.showFilterSheet]);

  useEffect(() => {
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
    const answer = events.filter(x => x.title.toLowerCase().includes(debounceSearch.toLowerCase().trim()));
    if (filter.length === 0) return answer;
    const filteredAnswer = answer.filter(item => filter.some(r => r.toLowerCase() === item.category.toLowerCase()));
    return filteredAnswer;

  }, [debounceSearch, filter]);

  const onFilterSheetClose = () => {
    setShowFilter(false);
    setShowDropdown(false);
    navigation.replaceParams({ showFilterSheet: false });
  }

  const isInSelectedFilter = (filterStatus: FilterStatus | string) => {
    return filter.some((filterItem) => filterItem === filterStatus)
  }

  const toggleFilter = (filterToToggle: FilterStatus | string) => {
    if (isInSelectedFilter(filterToToggle)) {
      setFilter((prevFilter) => prevFilter.filter((item) => item !== filterToToggle));
    } else {
      setFilter((prevFilter) => [...prevFilter, filterToToggle]);
    }
  }

  return (
    <SafeAreaView style={styles.safeAreaStyle} edges={['left', 'right']}>
      <View style={styles.searchContainer}>
        <View style={styles.searchButton}>
          <FontAwesomeIcon
            icon={faSearch as IconProp}
            size={18}
            style={styles.searchIconStyle}
          />
        </View>
        <Input
          value={search}
          onChange={setSearch}
          placeholder='Search...'
          style={styles.inputStyle}
          placeholderTextColor={'#b0b0b0'}
        />
      </View>

      <View style={styles.filterScrollViewContainer}>
        <ScrollView
          contentContainerStyle={styles.recentSearchScrollView}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {filter.map((item, filterIndex) => (
            <View key={filterIndex} style={styles.recentSearch}>
              <Text style={styles.recentSearchText}>{item}</Text>
              <TouchableOpacity onPress={() => toggleFilter(item)}>
                <FontAwesomeIcon icon={faClose as IconProp} color='#e93dce' />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        {search.trim() === '' ?
          <View>
            <View style={styles.ongoingEventsContainer}>
              <View style={styles.ongoingEventsHeader}>
                <Text style={styles.ongoingEventsHeaderText}>On Going Events</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
                  <Text style={styles.seeAllText}>
                    See All
                  </Text>
                </TouchableOpacity>
              </View>
              <UpcomingEventCard
                defaultFavourite={true}
                event={events[index]}
                onPress={() => setIndex((index + 1) % events.length)}
              />
            </View>
          </View> :
          <View>
            <View style={styles.recentSearchHeader}>
              <Text style={styles.recentSearchHeaderTitle}>Results</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {searchResult.length === 0 &&
              <Text style={styles.eventsNotFound}>No Events found</Text>
            }

            {searchResult.map((item, eventIndex) => (
              <View key={eventIndex.toString()} style={styles.listSeparator}>
                <UpcomingEventCard defaultFavourite={true} event={item} />
              </View>
            ))}
          </View>
        }

        <View style={styles.otherEventsContainer}>
          <View style={styles.otherEventsHeader}>
            <Text style={styles.otherEventsText}>Other Event</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
              <Text style={styles.seeAllText}>
                See All
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.otherEventsListContainer}>
            <OnGoingEvent item={ongoingEvents[0]} />
            <OnGoingEvent item={ongoingEvents[1]} />
            <OnGoingEvent item={ongoingEvents[2]} />
          </View>
        </View>

        <Bottomsheet sheetHeight={'80%'} isOpen={showFilter} onClose={onFilterSheetClose}>
          <View style={styles.sheetHeader}>
            <Text style={styles.filterText}>Filters</Text>
            <TouchableOpacity onPress={() => setFilter([])}>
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
                style={styles.dateInput}
                placeholderTextColor={'#a0a0a0'}
              />
            </View>

            <View style={styles.categoryCotainer}>
              <Text style={styles.dateText}>Sort by category</Text>

              <TouchableOpacity onPress={() => setShowDropdown(!showDropdown)} style={styles.categoryFilterButton}>
                <Text style={styles.categoryFilterText}>
                  {filter.filter(item => !exclude.includes(item)).length === 0 ? 'Select category' :
                    filter.filter(item => !exclude.includes(item)).join(', ')
                  }
                </Text>
                <FontAwesomeIcon
                  icon={faAngleRight as IconProp}
                  size={18}
                  color='#a0a0a0'
                  style={styles.rightArrowIconContainer}
                />
              </TouchableOpacity>

              <View style={[styles.dropdown, showDropdown ? undefined : styles.noDisplay]}>
                <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false} style={styles.categoryScrollView}>
                  {CATEGORIES.map((item, cateIndex) => (
                    <TouchableOpacity
                      key={cateIndex}
                      style={styles.dropdownButton}
                      onPress={() => toggleFilter(item)}
                    >
                      <Text style={isInSelectedFilter(item) ? styles.selectedDropdownText : styles.dropdownText}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            <View style={styles.separator} />

            <View style={styles.eventsTypeContainer}>
              <FilterEvent filter='Show Nearby You'>
                <Switch
                  trackColor={{ false: '#cccccc', true: '#f94dde' }}
                  value={isInSelectedFilter('Near By')}
                  onValueChange={() => toggleFilter('Near By')}
                  thumbColor={'#fff'}
                  ios_backgroundColor={'#cccccc'}
                />
              </FilterEvent>
              <FilterEvent filter='Show Free Events'>
                <Switch
                  trackColor={{ false: '#cccccc', true: '#f94dde' }}
                  value={isInSelectedFilter('Free')}
                  onValueChange={() => toggleFilter('Free')}
                  thumbColor={'#fff'}
                  ios_backgroundColor={'#cccccc'}
                />
              </FilterEvent>
              <FilterEvent filter='E-ticket only'>
                <Switch
                  trackColor={{ false: '#cccccc', true: '#f94dde' }}
                  value={isInSelectedFilter('E-Ticket Only')}
                  onValueChange={() => toggleFilter('E-Ticket Only')}
                  thumbColor={'#fff'}
                  ios_backgroundColor={'#cccccc'}
                />
              </FilterEvent>
            </View>

          </ScrollView>

          <View style={[styles.resultButtonContainer, { paddingBottom: bottom }]}>
            <Button input='Show 22 results' onPress={() => setShowFilter(false)} />
          </View>
        </Bottomsheet>

      </ScrollView>
    </SafeAreaView>
  )
}

export default Favourite;