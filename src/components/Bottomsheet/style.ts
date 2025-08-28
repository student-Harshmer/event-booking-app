import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  container: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 24,
    height: '50%',
  },
  draggableIcon: {
    backgroundColor: '#ccc',
    width: 60,
    height: 6,
    borderRadius: 3,
    position: 'absolute',
    top: -20,
    zIndex: 10,
  },
})