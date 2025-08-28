import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  imageStyle: {
    height: 150,
    width: 150,
  },
  textContainer: {
    marginTop: 20,
  },
  accountCreatedText: {
    fontSize: 20,
    fontWeight: 700,
    textAlign: 'center',
  },
  descriptionLineOne: {
    textAlign: 'center',
    marginTop: 20,
    color: '#afb0b9',
    marginBottom: 40
  },
  descriptionLineTwo: {
    textAlign: 'center',
    color: '#afb0b9',
  },
  verifyText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 600,
  },
  verifyButton: {
    backgroundColor: '#e93dce',
    borderRadius: 30,
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
    // marginHorizontal: -20,
    // top: 45,
    // marginTop: Platform.OS === 'ios' ? '5%' : 0,
  }
})