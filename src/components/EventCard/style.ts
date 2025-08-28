import { StyleSheet } from "react-native";

const pink = '#e93dce';

export const styles = StyleSheet.create({
  card: {
    bottom: 25,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
    top: 0,
    paddingTop: -30,
    // ios shadow :
    shadowColor: '#a0a0a0',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // android shadow :
    elevation: 5,
  },
  imageContainer: {
    // paddingTop: -20,
  },
  categoryText: {
    fontWeight: 600,
  },
  participantNumber: {
    fontWeight: 600,
    fontSize: 15,
  },
  eventOrganizerText: {
    marginLeft: 10,
    fontSize: 15,
  },
  unhighlightedText: {
    color: '#c0c0c0',
    fontSize: 15,
  },
  artistImageStyle: {
    height: 30,
    width: 30,
    borderRadius: 15,
  },
  imageStyle: {
    height: 220,
    width: 260,
    borderRadius: 20,
    bottom: 20,
  },
  imageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    top: 18,
    zIndex: 1,
    marginHorizontal: 10,
    // backgroundColor: '#ff0',
  },
  categoryContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 9,
    borderRadius: 15,
    justifyContent: 'center',
  },
  iconContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 6,
    borderRadius: 15,
    paddingVertical: 6,
  },
  cardLowerView: {

  },
  cardTitlePriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceContainer: {
    backgroundColor: '#eff0f9',
    padding: 8,
    borderRadius: 20,
    top: 10,
  },
  priceText: {
    color: pink,
    fontWeight: 700,
  },
  organizerDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 7,
  },
  separator: {
    height: 2,
    marginHorizontal: 7,
    backgroundColor: '#f0f0f0',
    marginVertical: 15,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 600,
  }
})