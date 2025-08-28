import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    height: 40,
    width: 40,
    borderRadius: '50%',
    borderWidth: 0.5,
    padding: 5,
    borderColor: '#d0d0d0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    height: 8,
    width: 8,
    borderRadius: 4,
    position: 'absolute',
    backgroundColor: '#f00',
    right: 8,
    top: 10,
    zIndex: 1,
  }
})