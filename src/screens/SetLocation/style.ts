import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeareaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    // backgroundColor: '#f0f',
  },
  imageStyle: {
    marginTop: 12,
    width: '100%',
    height: 530,
  },
  locationDetailsContainer: {
    marginTop: 20,
    paddingHorizontal: 15,
  },
  locationText: {
    fontSize: 20,
    fontWeight: 600,
  },
  locationDetails: {
    flexDirection: 'row',
    marginTop: 15,
  },
  locationIconContainer: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: '#eff0f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  details: {
    marginLeft: 15,
    width: 300,
  },
  location: {
    fontSize: 17,
    fontWeight: 500,
    marginBottom: 5,
  },
  address: {
    color: '#b0b0b0',
  },
  confirmButtonContainer: {
    marginHorizontal: 15,
  },
});