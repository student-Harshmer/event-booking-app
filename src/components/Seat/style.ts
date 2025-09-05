import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  seat: {
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  available: {
    borderWidth: 0.9,
    borderColor: '#cfd0d9'
  },
  largeSeatText: {
    fontSize: 22,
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