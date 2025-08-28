import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 17,
    fontWeight: 700,
    paddingBottom: 15,
  },
  inputStyle: {
    flex: 1,
    height: '100%',
    // borderWidth: 1,
    // borderColor: 'red',
    // paddingHorizontal: 12
  },
  noDisplay: {
    display: 'none',
  },
  inputStyleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    width: '100%',
    backgroundColor: '#f9f9f9',
    borderRadius: 25,
    paddingHorizontal: 12,
    gap: 12
  },
  eyeIconButton: {
    // position: 'absolute',
    // right: 12,
    // top: 50,
  }
})