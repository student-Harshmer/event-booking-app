import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 15,
    // ios shadow :
    shadowColor: '#a0a0a0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    // android shadow :
    elevation: 7,
  },
  imageStyle: {
    height: 90,
    width: 90,
    borderRadius: 15,
    backgroundColor: '#fff',
  },
  participantNumberText: {
    fontWeight: 700,
  },
  participantText: {
    color: '#b0b0b0',
    fontWeight: 500,
  },
  priceContainer: {
    alignSelf: 'flex-start',
    padding: 8,
    borderRadius: 18,
    backgroundColor: '#eff0f9',
    marginTop: 3,
  },
  imageEventDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceText: {
    color: '#e93dce',
    fontWeight: 500,
  },
  freePriceText: {
    color: '#28c192',
    fontWeight: 500,
  },
  freePriceContainer: {
    backgroundColor: '#f0fef3',
  },
  circleIconStyle: {
    paddingHorizontal: 8,
  },
  detailsContainer: {
    marginLeft: 8,
  },
  categoryText: {
    color: '#b0b0b0',
    marginTop: 5,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 700,
    marginTop: 10,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  }
})