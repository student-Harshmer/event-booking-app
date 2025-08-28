import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeareaStyle: {
    flex: 1,
    backgroundColor: '#171b2e',
  },
  container: {
    // backgroundColor: '#e0e0e0',
    paddingTop: 20,
  },
  imageContainer: {
    marginHorizontal: 10,
  },
  imageStyle: {
    height: 200,
    borderRadius: 20,
  },
  imageHeaderContainer: {
    flexDirection: 'row',
    width: '98%',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    position: 'absolute',
    zIndex: 1,
    top: 18,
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
    left: 16,
  },
  bigTicket: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 20,
    paddingTop: 10,
  },
  titlePriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  titleText: {
    fontSize: 20,
    fontWeight: 700,
  },
  priceContainer: {
    backgroundColor: '#eff0f9',
    padding: 8,
    borderRadius: 20,
    left: 8,
  },
  priceText: {
    color: '#e93dce',
    fontWeight: 600,
  },
  freePriceContainer: {
    backgroundColor: '#f1fff4',
    padding: 8,
    borderRadius: 20,
    left: 8,
  },
  freePriceText: {
    color: '#24c192',
    fontWeight: 600,
  },
  ticketHolderDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 23,
  },
  locationDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 20,
  },
  ticketHolderContainer: {
    alignItems: 'flex-start',
    gap: 5,
  },
  ticketText: {
    color: '#a0a0a0',
  },
  dateContainer: {
    alignItems: 'flex-end',
    gap: 5,
  },
  boldText: {
    fontWeight: 600,
  },
  dashedLineContainer: {
    marginVertical: 30,
    paddingHorizontal: 30,
  },
  dashedLine: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
  },
  halfcircle1: {
    backgroundColor: '#171b2e',
    height: 40,
    width: 40,
    borderRadius: 20,
    position: 'absolute',
    left: -20,
    top: -19,
  },
  halfcircle2: {
    backgroundColor: '#171b2e',
    height: 40,
    width: 40,
    borderRadius: 20,
    position: 'absolute',
    right: -20,
    top: -19,
  },
  barcodeImageContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  barcodeImagestyle: {
    width: '100%',
    height: 100,
  },
  barcodescanText: {
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  ticketDownloadButton: {
    paddingHorizontal: 20,
  }
})