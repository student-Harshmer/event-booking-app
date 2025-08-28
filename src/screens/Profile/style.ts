import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeareaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    // backgroundColor: '#ff0',
  },
  headerImage: {
    height: 230,
    width: '100%',
  },
  profilePictureContainer: {
    backgroundColor: '#fff',
    alignSelf: 'center',
    borderRadius: 50,
    padding: 3,
    marginTop: -50,
  },
  profilePicture: {
    height: 100,
    width: 100,
    borderRadius: 50,
  },
  cameraIconContainer: {
    position: 'absolute',
    backgroundColor: '#e93dce',
    height: 30,
    width: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    borderColor: '#fff',
    borderWidth: 3,
    top: 65,
  },
  profileUserDetailsContainer: {
    alignSelf: 'center',
    bottom: 0,
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: 600,
    marginTop: 15,
    marginBottom: 5,
  },
  userAddress: {
    fontSize: 14,
    color: '#a0a0a0',
  },
  ticketBookedButton: {
    backgroundColor: '#e93dce',
    marginHorizontal: 15,
    borderRadius: 16,
    paddingVertical: 20,
    marginTop: 30,
    paddingLeft: 35,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ticketBookedText: {
    color: '#fff',
    fontWeight: 600,
    fontSize: 15,
  },
  ticketIcon: {
    color: '#fff',
    right: 18,
  },
  rightArrowIcon: {
    color: '#fff',
    marginLeft: 'auto',
    marginRight: 10,
  },
  settingsSection: {
    marginTop: 20,
    // backgroundColor: '#e0e0e0',
    marginHorizontal: 15,
    gap: 10,
  },
  settingsHeaderText: {
    fontSize: 20,
    fontWeight: 600,
    marginBottom: 10,
  },
  leftIcon: {
    right: 18,
  },
  rightIcon: {
    marginLeft: 'auto',
    marginRight: 10,
  },
  sectionText: {
    fontSize: 16,
    fontWeight: 500,
  },
  sectionButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingLeft: 35,
    paddingVertical: 18,
    borderRadius: 18,
  }
})