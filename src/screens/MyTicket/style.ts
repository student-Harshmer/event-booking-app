import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeareaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    marginTop: 10,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    gap: 17,
    marginTop: 25,
  },
  filterButton: {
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
  ticketContainer: {
    paddingHorizontal: 15,
    paddingTop: 15,
  },
  ticketContainerHeaderText: {
    fontSize: 22,
    fontWeight: 600,
  },
  eventCardContainer: {
    marginTop: 20,
    gap: 15,
  }
})