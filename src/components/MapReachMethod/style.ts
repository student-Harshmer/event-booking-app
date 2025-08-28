import { StyleSheet } from "react-native";

const gray = '#eff0f9';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginHorizontal: 10,
    height: 70,
    // backgroundColor: '#f00',
    paddingHorizontal: 6,
  },
  detailsContainer: {
    marginHorizontal: 12,
  },
  title: {
    fontSize: 19,
    fontWeight: 700,
  },
  distanceText: {
    color: '#b0b0b0',
    marginTop: 5,
  },
  iconContainer: {
    marginLeft: 'auto',
  },
  mapIconContainer: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: gray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotIconContainer: {
    paddingLeft: 5,
    paddingBottom: 2,
  }
})