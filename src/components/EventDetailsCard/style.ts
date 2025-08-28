import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginHorizontal: 15,
    flexDirection: 'row',
    // ios shadow :
    shadowColor: '#c0c0c0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    // android shadow :
    elevation: 8,
  },
  imageContainer: {
    padding: 5,
  },
  participantDetailsText: {
    fontWeight: 700,
    color: '#000',
  },
  freePriceContainer: {
    backgroundColor: '#f2fff4',
  },
  freePriceText: {
    color: '#44caa0',
  },
  priceText: {
    color: '#e93dce',
  },
  priceDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleIconStyle: {
    paddingLeft: 20,
  },
  imageStyle: {
    height: 95,
    width: 95,
    borderRadius: 15,
  },
  detailsContainer: {
    marginLeft: 10,
    flex: 1,
    paddingRight: 10,
  },
  priceContainer: {
    backgroundColor: '#eff0f9',
    alignSelf: 'flex-start',
    padding: 5,
    borderRadius: 15,
    top: 7,
  },
  categoryText: {
    color: '#b0b0b0',
    marginTop: 10,
  },
  titleText: {
    fontWeight: 700,
    fontSize: 17,
    marginTop: 10,
  },
  dateText: {
    color: '#b0b0b0',
    marginTop: 10,
  },
})