import { Platform, StyleSheet, } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    paddingTop: 20,
    backgroundColor: '#fff',
  },
  emailContainer: {
    marginHorizontal: 20,
  },
  passwordContainer: {
    marginVertical: 30,
    marginHorizontal: 20,
  },
  emailInputIndicator: {
    fontSize: 17,
    fontWeight: 700,
    paddingBottom: 15,
  },
  textInputStyle: {
    color: '#000',
  },
  passwordInputIndicator: {
    fontSize: 17,
    fontWeight: 700,
    paddingBottom: 15,
  },
  loginButtonContainer: {
    marginHorizontal: 20,
    marginVertical: 25,
  },
  orView: {
    marginTop: 20,
    alignItems: 'center',
  },
  orText: {
    color: '#c2c3cc',
  },
  googleContainer: {
    alignItems: 'center',
    marginHorizontal: 5,
    marginVertical: 10,
  },
  facebookContainer: {
    alignItems: 'center',
    marginHorizontal: 5,
    marginVertical: 5,
  },
  bottomView: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Platform.OS === 'ios' ? '55%' : '50%',
    bottom: 50,
  },
  registerButton: {
    marginLeft: 3,
  },
  registerText: {
    color: '#e93dce',
    fontWeight: 700,
  },
  bottomLineText: {
    color: '#a0a0a0',
  }
})