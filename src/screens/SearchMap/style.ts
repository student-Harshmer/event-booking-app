import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 0,
  },
  imageStyle: {
    width: '100%',
    height: 520,
  },
  directionRow: {
    flexDirection: 'row',
  },
  mapStyle: {
    height: '60%',
    flex: 1,
    marginBottom: 50,
  },
  nearestEventListContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listHeader: {
    backgroundColor: '#fff',
    padding: 15,
    paddingLeft: 20,
  },
  listSeparator: {
    height: 12,
  },
  listHeaderText: {
    fontSize: 18,
    fontWeight: 700,
    paddingTop: 7,
  },
  footerStyle: {
    height: 30,
    backgroundColor: '#fff',
  }
})