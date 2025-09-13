import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    backgroundColor: '#fff',
  },
  container: {
    backgroundColor: '#fff',
  },
  nameContainer: {
    paddingHorizontal: 20,
    marginTop: Platform.OS === 'ios' ? '7%' : 0,
  },
  inputCredentialsContainer: {
    marginTop: 25,
    paddingHorizontal: 20,
    gap: 15,
  },
  createButtonContainer: {
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  orText: {
    textAlign: 'center',
    color: '#a3a4af',
    marginTop: 35,
  },
  googleContainer: {
    alignItems: 'center',
    marginVertical: 6,
    width: '100%',
  },
  textInputStyle: {
    color: '#000',
  },
  facebookContainer: {
    marginVertical: 6,
    width: '100%',
    alignItems: 'center',
  },
  bottomView: {
    flexDirection: 'row',
    marginTop: Platform.OS === 'ios' ? '18%' : '13%',
    justifyContent: 'center',
  },
  loginButton: {
    marginLeft: 3,
  },
  loginButtonText: {
    color: '#e93dce',
    fontWeight: 700,
  },
  bottomLineText: {
    color: '#a0a0a0',
  }
})