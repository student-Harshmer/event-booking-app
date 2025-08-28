import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    // ios shadow :
    shadowColor: '#a0a0a0',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // android shadow :
    elevation: 5,
  },
  ticketTop: {
    // backgroundColor: '#ff0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageStyle: {
    height: 80,
    width: 80,
    borderRadius: 15,
  },
  imageAndTitleDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleDetailsContainer: {
    marginLeft: 10,
  },
  priceContainer: {
    backgroundColor: '#eff0f9',
    padding: 8,
    borderRadius: 20,
    left: 8,
  },
  priceText: {
    color: '#e93dce',
    fontWeight: 600,
  },
  freePriceContainer: {
    backgroundColor: '#f1fff4',
    padding: 8,
    borderRadius: 20,
    left: 8,
  },
  freePriceText: {
    color: '#24c192',
    fontWeight: 600,
  },
  categoryText: {
    color: '#b5b6c2',
    marginBottom: 10,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 700,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
  ticketBottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  orgDetailsContainer: {
    flex: 1,
    gap: 7,
  },
  detailsUpperText: {
    color: '#b5b6c2',
    fontSize: 15,
  },
  detailsLowerText: {
    fontSize: 15,
    fontWeight: 600,
  }
})