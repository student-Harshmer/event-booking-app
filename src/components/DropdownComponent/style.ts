import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.7,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderRadius: 80,
    borderColor: '#e0e0e0',
    flex: 1,
  },
  bottomsheetStyle: {
    marginTop: 5,
  },
  labelStyle: {
    textAlign: 'center',
  },
  dataItemStyle: {
    marginVertical: 7,
  },
  closeButton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginRight: 20,
  },
  closeButtonText: {
    color: '#e93dce',
    fontSize: 15,
    fontWeight: 600,
  }
})