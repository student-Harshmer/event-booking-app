import { StyleSheet } from "react-native";

const pink = '#e93dce';
const gray = '#eff0f9';

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    marginTop: 60,
  },
  imageContainer: {
    marginHorizontal: 17,
  },
  imageStyle: {
    height: 200,
    borderRadius: 20,
  },
  detailsContainer: {
    padding: 7,
    marginTop: 15,
    paddingLeft: 20,
  },
  titleText: {
    fontWeight: 700,
    fontSize: 21,
  },
  priceTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceContainer: {
    backgroundColor: gray,
    marginRight: 15,
    padding: 10,
    borderRadius: 25,
  },
  participantTextParent: {
    color: '#9fa0a9',
    fontSize: 15,
    marginTop: 8,
  },
  participantTextChild: {
    fontWeight: 800,
    color: '#000',
    justifyContent: 'center',
  },
  about: {
    color: '#9fa0a9',
  },
  artistImageStyle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  aboutEventText: {
    fontWeight: 700,
    fontSize: 16,
  },
  mapImageStyle: {
    width: '100%',
    height: 160,
    borderRadius: 20,
  },
  priceText: {
    color: pink,
    fontWeight: 700,
  },
  directMapText: {
    color: '#fff',
  },
  participantDetailsContainer: {

  },
  aboutContainer: {
    marginTop: 35,
    marginRight: 10,
  },
  readMore: {
    color: pink,
    fontWeight: '600',
    fontSize: 15,
  },
  readMoreButton: {
    right: 80,
    top: 25,
  },
  expandableContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 10,
  },
  artistDetailsContainer: {
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  artistnameText: {
    fontWeight: 500,
    fontSize: 18,
  },
  mapContainer: {
    marginHorizontal: 17,
    marginTop: 12,
    position: 'relative',
    gap: 10
  },
  mapTitle: {
    alignSelf: 'flex-start',
    marginLeft: 10,
    fontSize: 20,
    marginBottom: 2,
    fontWeight: 600,
  },
  mapButtonContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    zIndex: 1
  },
  mapButton: {
    flexDirection: 'row',
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 20,
    zIndex: 1,
    alignItems: 'center',
    gap: 8,
  },
  bookButtonContainer: {
    paddingTop: 10,
    marginHorizontal: 17,
  }
})