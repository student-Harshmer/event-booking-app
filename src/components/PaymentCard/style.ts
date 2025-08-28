import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    margin: 10,
    borderRadius: 15,
    // ios shadow :
    shadowColor: '#c0c0c0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    // android shadow :
    elevation: 8,
  },
  imageStyle: {
    height: 80,
    width: 80,
  },
  selected: {
    backgroundColor: '#e93dce',
  },
  detailsContainer: {
    marginLeft: 20,
  },
  selectButton: {
    width: 25,
    height: 25,
    backgroundColor: '#fff',
    borderWidth: 0.8,
    borderColor: '#b0b0b0',
    borderRadius: 12.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
    marginRight: 20,
  },
  buttonInnerView: {
    width: 8,
    height: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 700,
    marginLeft: 5,
    marginBottom: 8,
  },
  balanceText: {
    marginLeft: 5,
    color: '#a0a0a0',
  }
})