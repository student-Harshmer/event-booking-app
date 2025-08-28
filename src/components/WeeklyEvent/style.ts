import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 8,
  },
  iconContainer: {
    padding: 15,
    backgroundColor: '#eff0f9',
    borderRadius: 30,
    marginLeft: 20,
  },
  textContainer: {
    marginLeft: 10,
    flexWrap: 'wrap',
  },
  titleText: {
    fontWeight: 800,
    fontSize: 15.5,
  },
  middleText: {
    marginTop: 7,
    color: '#b0b0b0',
    flexWrap: 'wrap',
  },
  complementaryText: {
    color: '#b0b0b0',
  },
  dateText: {
    marginTop: 20,
    color: '#b0b0b0',
  }
})