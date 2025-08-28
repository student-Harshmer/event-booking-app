import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollViewStyle: {
    flex: 1,
  },
  container: {
    marginTop: 20,
    paddingBottom: 30,
  },
  cardContainer: {
    marginHorizontal: -5,
  },
  paymentMethodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 15,
    marginTop: 25,
  },
  viewallText: {
    color: '#e93dce',
    fontSize: 15,
    fontWeight: 600,
  },
  paymentTitleText: {
    fontSize: 17,
    fontWeight: 700,
  },
  paymentDetailsText: {
    color: '#a0a0a0',
    paddingTop: 7,
  },
  defaultPaymentCardContainer: {
    marginTop: 10,
  },
  redeemcodeContainer: {
    marginHorizontal: 10,
    marginTop: 25,
  },
  redeemInputContainer: {
    marginHorizontal: 5,
    marginTop: 15,
    justifyContent: 'center',
  },
  rightIconContainer: {
    alignSelf: 'flex-end',
    position: 'absolute',
    right: 7,
  },
  orderSummaryContainer: {
    marginHorizontal: 20,
    marginTop: 30,
  },
  summaryHeaderText: {
    fontSize: 19,
    fontWeight: 700,
    marginBottom: 10,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  priceText: {
    color: '#a0a0a0',
  },
  feesText: {
    color: '#a0a0a0',
    paddingTop: 6,
  },
  totalPaymentText: {
    fontWeight: "700",
    fontSize: 16,
    paddingTop: 6,
  },
  feesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  totalPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  confirmButtonContainer: {
    marginHorizontal: 18,
    paddingTop: 10
  },
  redeemCodeText: {
    fontSize: 17,
    fontWeight: 600,
    marginLeft: 10,
  },
  bottomsheetTitle: {
    fontSize: 18,
    fontWeight: 700,
  },
  bottomsheetAddnewText: {
    fontSize: 16,
    color: '#e93dce',
    fontWeight: 600,
  },
  bottomsheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 15,
    marginBottom: 10,
  },
  bottomSheetScrollView: {
    flexGrow: 1
  },
  bottomsheetButtonContainer: {
    marginBottom: 35,
    marginHorizontal: 20,
    marginTop: 10,
  }
})