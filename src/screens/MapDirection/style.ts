import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    // marginTop: 50,
  },
  mapContainer: {
    marginBottom: 10,
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#1ebe8e',
    marginBottom: 10,
    paddingVertical: 20,
  },
  mapHeaderText: {
    color: '#fff',
    fontSize: 17,
    marginLeft: 6,
  },
  mapView: {
    bottom: 10,
  },
  mapStyle: {
    height: 370,
    width: '100%',
  },
  reachMethodContainer: {
    // backgroundColor: '#f00',
    top: 10,
  },
  reachMethodText: {
    fontSize: 22,
    fontWeight: 700,
    padding: 8,
    paddingHorizontal: 15,
    marginLeft: 6,
    marginBottom: 10,
  }
})