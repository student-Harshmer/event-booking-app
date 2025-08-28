import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeareaStyle: {
    backgroundColor: '#fff',
  },
  container: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 15,
    borderBottomWidth: 0.5,
    borderColor: '#e0e0e0',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 3,
  },
  noDisplay: {
    display: 'none',
  },
  imageContainer: {},
  imageStyle: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },
  statusIndicator: {
    position: 'absolute',
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#1ebe8e',
    zIndex: 1,
    alignSelf: 'flex-end',
    borderColor: '#fff',
    borderWidth: 2,
  },
  nameStatusDetails: {
    marginLeft: 15,
    gap: 3,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 5,
    marginLeft: 'auto',
    marginRight: 15,
  },
  iconContainer: {
    marginHorizontal: 8,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 600,
  },
  statusText: {
    color: '#a0a0a0',
  }
})