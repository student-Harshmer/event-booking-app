import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  leftIcon: {
    right: 18,
  },
  rightIcon: {
    marginLeft: 'auto',
    marginRight: 10,
  },
  sectionText: {
    fontSize: 16,
    fontWeight: 500,
  },
  logoutText: {
    color: '#f00',
  },
  noDisplay: {
    display: 'none',
  },
  sectionButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingLeft: 35,
    height: 55,
    borderRadius: 18,
    alignItems: 'center',
    // ios shadow :
    shadowColor: '#a0a0a0',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // android shadow :
    elevation: 8,
  },
})