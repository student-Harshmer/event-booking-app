import { StyleSheet } from "react-native";

const pink = '#e93dce';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#191d30',
    paddingBottom: 20,
  },
  upperHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  bellIconContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: '#212437',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  logoImageStyle: {
    height: 50,
    width: 110,
  },
  profilePicStyle: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  profileDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notifyView: {
    height: 10,
    width: 10,
    backgroundColor: '#f00',
    borderRadius: 5,
    zIndex: 1,
    position: 'absolute',
    right: 14,
    top: 12,
  },
  headingText: {
    fontSize: 30,
    color: '#fff',
    fontWeight: 700,
    marginTop: 35,
  },
  searchInputContainer: {
    marginTop: 12,
  },
  searchInput: {
    backgroundColor: '#fff',
    height: 55,
    borderRadius: 30,
    paddingLeft: 50,
    fontSize: 20,
  },
  searchIconContainer: {
    top: 38,
    left: 20,
    zIndex: 1,
    width: 20,
  },
  eventsContainer: {
    marginTop: 25,
    marginLeft: 20,
  },
  headerSearchContainer: {
    paddingHorizontal: 20,
  },
  eventListStyle: {
    gap: 5,
  },
  eventsCardContainer: {
    marginVertical: 10,
  },
  eventsCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
    paddingHorizontal: 20,
  },
  eventCardHeaderTitle: {
    fontSize: 19,
    fontWeight: 700,
  },
  eventCardHeaderOption: {
    marginRight: 10,
    color: '#e838cc',
    fontWeight: 600,
  },
  cardContentContainer: {
    paddingVertical: 10,
  },
  eventCardStyle: {
    gap: 15,
    marginLeft: 20,
    paddingBottom: 10,
  },
  categoryView: {
    marginTop: 10,
    paddingHorizontal: 20,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryHeaderText1: {
    fontSize: 19,
    fontWeight: 700,
  },
  categoryHeaderText2: {
    color: pink,
    fontWeight: 600,
  },
  categoriesContainer: {
    gap: 2,
  },
  onGoingView: {
    marginTop: 15,
  },
  seeAllText: {
    color: '#e93dce',
    fontWeight: 700,
  },
  onGoingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginVertical: 12,
  },
  onGoingEventsContainer: {
    backgroundColor: '#fff',
    gap: 15,
    paddingBottom: 10,
    paddingHorizontal: 15,
  },
  searchButton: {
    backgroundColor: '#fff',
    padding: 6,
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderRadius: 40,
  },
  searchButtonText: {
    marginLeft: 30,
    fontSize: 18,
    color: '#a0a0a0',
  }
})