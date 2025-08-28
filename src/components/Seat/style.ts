import { Dimensions, StyleSheet } from "react-native";

const SEAT_SIZE = (Dimensions.get('window').width - 142) / 10;

export const styles = StyleSheet.create({
  seat: {
    minHeight: SEAT_SIZE,
    minWidth: SEAT_SIZE,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  available: {
    borderWidth: 0.9,
    borderColor: '#cfd0d9'
  },
  disabled: {
    backgroundColor: '#dfe0e9',
  },
  selected: {
    backgroundColor: '#e93dce'
  },
  seatText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 600,
  },
})