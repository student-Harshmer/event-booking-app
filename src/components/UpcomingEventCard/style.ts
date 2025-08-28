import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
    borderRadius: 20,
    // ios shadow :
    shadowColor: '#a0a0a0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    // android shadow :
    elevation: 7,
  },
  imageStyle: {
    width: '100%',
    height: 200,
    borderRadius: 20,
  },
  imageContainer: {
    width: '95%',
    margin: 10,
    marginHorizontal: 10,
  },
  imageHeaderContainer: {
    flexDirection: 'row',
    flex: 1,
    width: '95%',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    paddingHorizontal: 10,
    position: 'absolute',
    zIndex: 1,
    top: 8,
  },
  categoryContainer: {
    backgroundColor: '#fff',
    padding: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
    right: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    backgroundColor: '#fff',
    height: 30,
    width: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    left: 8,
  },
  detailsContainer: {
    flexDirection: 'row',
    flex: 1,
    width: '93%',
    justifyContent: 'space-between',
    marginVertical: 7,
    alignItems: 'center',
  },
  priceContainer: {
    backgroundColor: '#eff0f9',
    padding: 10,
    borderRadius: 20,
    marginRight: 7,
  },
  priceText: {
    color: '#e93dce',
    fontWeight: 600,
    fontSize: 15,
  },
  freePriceContainer: {
    backgroundColor: '#f1fff4',
    padding: 10,
    borderRadius: 20,
    marginRight: 7,
  },
  freePriceText: {
    color: '#25b98e',
    fontWeight: 600,
    fontSize: 15,
  },
  artistDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 8,
  },
  artistImageStyle: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  titleImageContainer: {
    // backgroundColor: '#f00',
    marginLeft: 7,
  },
  title: {
    fontSize: 17,
    fontWeight: 700,
  },
  separator: {
    height: 0.7,
    width: '90%',
    marginVertical: 10,
    backgroundColor: '#d0d0d0',
  },
  participantDeatails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '92%',
    marginVertical: 15,
  },
  participantNumber: {
    fontSize: 15.5,
    fontWeight: 700,
    color: '#000',
  },
  participantsText: {
    fontSize: 15.5,
    color: '#a0a0a0',
  },
  dateText: {
    color: '#a0a0a0',
  }
})