import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeareaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    marginTop: 20,
  },
  searchInputContainer: {
    paddingHorizontal: 15,
  },
  searchIcon: {
    position: 'absolute',
    left: 30,
    zIndex: 1,
    top: 16,
    color: '#a0a0a0',
  },
  inputFocusedStyle: {
    borderColor: '#e93dce',
  },
  searchInputStyle: {
    paddingLeft: 42,
    backgroundColor: '#fff',
    fontSize: 16,
    borderWidth: 1.2,
    borderColor: '#fff',
  },
  chatBox: {
    marginTop: 20,
    paddingBottom: 20,
  },
  chatListContainerStyle: {
    paddingBottom: 90,
    gap: 18,
  },
});