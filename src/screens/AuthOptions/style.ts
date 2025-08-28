import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#171b2e',
  },
  container: {
    flex: 1,
  },
  backgroundImageStyle: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  detailsContainer: {
    backgroundColor: '#171b2e',
    paddingTop: 5,
  },
  detailsHeaderText: {
    color: '#fff',
    fontSize: 25,
    marginHorizontal: 16,
    marginTop: 30,
    fontWeight: 700,
    marginBottom: 15,
  },
  description: {
    color: '#787989',
    marginHorizontal: 15,
    marginBottom: 30,
  },
  shadowOverlay: {
    width: '100%',
    height: 220,
  },
  buttonsContainer: {
    marginVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    gap: 15,
  },
  registerButton: {
    borderColor: '#1b1f73',
    borderWidth: 1,
    borderRadius: 36,
    flexGrow: 1,
  },
  signInButton: {
    flexGrow: 1,
  }
})