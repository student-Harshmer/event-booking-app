import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#fff'
  },
  container: {

  },
  searchContainer: {
    marginTop: 20,
  },
  inputStyle: {
    backgroundColor: '#fff',
    fontSize: 18,
    paddingLeft: 60,
  },
  listSeparator: {
    marginVertical: 5,
  },
  noDisplay: {
    display: 'none',
  },
  dateInput: {
    fontSize: 15,
  },
  searchIconStyle: {
    position: 'absolute',
    top: 15,
    left: 30,
    color: '#b0b0b0',
  },
  searchButton: {
    zIndex: 1,
  },
  ongoingEventsContainer: {
    marginTop: 20,
  },
  ongoingEventsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
    marginBottom: 13,
  },
  ongoingEventsHeaderText: {
    fontSize: 18,
    fontWeight: 700,
  },
  seeAllText: {
    color: '#e93dce',
    fontWeight: 600,
    fontSize: 15.5,
  },
  otherEventsContainer: {
    marginTop: 30,
  },
  otherEventsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
  },
  otherEventsText: {
    fontSize: 18,
    fontWeight: 700,
  },
  otherEventsListContainer: {
    marginTop: 18,
    gap: 10,
    paddingBottom: 10,
    paddingHorizontal: 10,
  },
  bottomsheetContainer: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
  dropdown: {
    position: 'absolute',
    zIndex: 1,
    backgroundColor: '#f9f9f9',
    alignSelf: 'flex-end',
    alignItems: 'flex-start',
    paddingHorizontal: 10,
    gap: 7,
    top: 85,
    paddingVertical: 7,
    width: '100%',
    borderRadius: 15,
  },
  dropdownButton: {
    width: '100%',
    padding: 7,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 0.5,
  },
  categoryFilterButton: {
    height: 50,
    width: '100%',
    backgroundColor: '#f9f9f9',
    borderRadius: 25,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryFilterText: {
    fontSize: 15,
    color: '#a0a0a0',
  },
  dropdownText: {
    fontSize: 15,
    color: '#000',
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    alignItems: 'center',
    marginTop: 10,
    paddingBottom: 5,
  },
  filterText: {
    fontSize: 23,
    fontWeight: 600,
  },
  resetText: {
    fontSize: 15.5,
    color: '#e93dce',
    fontWeight: 500,
  },
  priceRangeContainer: {
    marginTop: 13,
  },
  selectedDropdownText: {
    fontWeight: 700,
    color: '#e93dce',
    fontSize: 15,
  },
  categoryScrollView: {
    height: 110,
    width: '100%',
  },
  priceRangeText: {
    fontSize: 18,
    fontWeight: 600,
    marginTop: 10,
    marginLeft: 5,
  },
  imageStyle: {
    width: '100%',
    height: 120,
    marginLeft: 5,
    marginTop: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 25,
    marginHorizontal: 7,
  },
  detailsText: {
    color: '#b0b0b0',
    fontSize: 14.5,
  },
  instantbookContainer: {
    marginHorizontal: 7,
  },
  instantbookText: {
    fontSize: 18,
    fontWeight: 600,
    marginBottom: 10,
  },
  switchTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchContainer: {
    paddingLeft: 10,
  },
  switchStyle: {
    marginLeft: 'auto',
  },
  detailsTextContainer: {
    width: '80%',
  },
  dateContainer: {
    marginHorizontal: 10,
  },
  dateText: {
    fontSize: 18,
    fontWeight: 600,
    marginBottom: 10,
  },
  searchMapContainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
  mapSearchButton: {
    backgroundColor: '#f9f9f9',
    padding: 10,
    paddingVertical: 15,
    borderRadius: 30,
  },
  mapSearchText: {
    color: '#a0a0a0',
    fontSize: 15,
  },
  categoryCotainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
  resultButtonContainer: {
    marginHorizontal: 20,
    paddingTop: 10,
  },
  rightArrowIconContainer: {
    zIndex: 1,
    marginLeft: 'auto',
  },
  eventsTypeContainer: {
    gap: 15,
    marginHorizontal: 10,
    paddingBottom: 15,
  },
  recentSearch: {
    backgroundColor: '#eff0f9',
    flexDirection: 'row',
    padding: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
    gap: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  recentSearchText: {
    color: '#e93dce',
    fontWeight: 600,
    fontSize: 15,
  },
  recentSearchScrollView: {
    paddingHorizontal: 15,
    gap: 7,
  },
  recentSearchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginVertical: 10,
  },
  filterScrollViewContainer: {
    paddingBottom: 7,
  },
  recentSearchHeaderTitle: {
    fontSize: 20,
    fontWeight: 700,
  },
  eventsNotFound: {
    textAlign: 'center',
    marginVertical: 30,
    fontSize: 25,
    fontWeight: 600,
  }
})