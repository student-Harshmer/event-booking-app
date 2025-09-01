import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 40,
    paddingTop: 20,
    marginTop: 10,
  },
  searchIconContainer: {
    top: 16,
    zIndex: 1,
    marginRight: 7,
  },
  searchInputStyle: {
    fontSize: 17,
  },
  itemseparator: {
    height: 10,
  },
  listContainerStyle: {
    flexGrow: 1,
  },
  searchedOutputContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bottomSheetInputStyle: {
    fontSize: 15,
  },
  noDisplay: {
    display: 'none',
  },
  listEmptyText: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 700,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingTop: 20,
    marginBottom: 12,
  },
  listContainer: {
    flex: 1,
    flexGrow: 1,
  },
  listHeaderTitle: {
    fontSize: 20,
    fontWeight: 700,
  },
  seeAllButton: {

  },
  seeAllText: {
    color: '#e93dce',
    fontSize: 15.5,
    fontWeight: 600,
  },
  recentSearchContainer: {
    marginTop: 15,
  },
  recentSearchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  recentSearches: {
    marginVertical: 12,
  },
  recentSearchText: {
    fontSize: 16,
    fontWeight: 600,
  },
  clearAllText: {
    fontSize: 14,
    fontWeight: 600,
    color: '#f6605f',
  },
  bottomsheetContainer: {
    marginTop: 10,
    paddingHorizontal: 10,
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
    fontSize: 16,
    color: '#e93dce',
    fontWeight: 500,
  },
  priceRangeContainer: {
    marginTop: 13,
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
    fontSize: 15,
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
    position: 'absolute',
    alignSelf: 'flex-end',
    top: 47,
    right: 10,
    zIndex: 1,
  },
  eventsTypeContainer: {
    gap: 15,
    marginHorizontal: 10,
    paddingBottom: 15,
  }
})