import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  detailsContainer: {
    marginHorizontal: 12,
  },
  imageStyle: {
    width: 60,
    height: 60,
    borderRadius: 50,
  },
  title: {
    fontSize: 19,
    fontWeight: 700,
  },
  eventNumber: {
    color: '#b0b0b0',
    marginTop: 5,
  },
  imageTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    // marginLeft: 'auto',
  }
})