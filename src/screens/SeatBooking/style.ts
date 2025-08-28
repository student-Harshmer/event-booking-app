import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    // flex: 1,
  },
  cardContainer: {
    marginTop: 10,
  },
  seatChooseHeader: {
    padding: 7,
    marginTop: 15,
  },
  seatHeaderText: {
    fontSize: 20,
    fontWeight: 700,
    paddingLeft: 10,
  },
  lightShadeImageStyle: {
    height: 80,
    width: '100%',
  },
  lightImageContainer: {
    padding: 5,
    paddingRight: 13,
  },
  bookSeatsContainer: {
    flexDirection: 'row',
    columnGap: 30,
    width: '100%',
  },
  leftPart: {
    flex: 1,
    rowGap: 10,
  },
  leftPartRow: {
    flexDirection: 'row-reverse',
    columnGap: 10,
  },
  rightPart: {
    flex: 1,
    rowGap: 10,
  },
  rightPartRow: {
    flexDirection: 'row',
    columnGap: 10,
  },
  disabled: {
    backgroundColor: '#dfe0e9',
  },
  available: {
    borderWidth: 0.9,
    borderColor: '#cfd0d9'
  },
  selected: {
    backgroundColor: '#e93dce'
  },
  row: {
    flexDirection: 'row',
  },
  seatTypeIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  seatText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 600,
  },
  seatTypeText: {
    padding: 5,
  },
  seatTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    margin: 10,
    marginTop: 45,
  },
  seatTypeLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    backgroundColor: '#cfd0d9',
    marginHorizontal: 20,
  },
  selectedSeatDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  selectedSeatText: {
    fontWeight: 700,
    fontSize: 18,
  },
  selectedSeatNameText: {
    fontSize: 16,
    fontWeight: 500,
  },
  confirmButtonContainer: {
    marginTop: 20,
    marginHorizontal: 20,
  }
})