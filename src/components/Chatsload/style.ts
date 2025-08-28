import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  noDisplay: {
    display: 'none',
  },
  readMessageStyle: {
    color: '#a0a0a0',
  },
  userImage: {
    height: 54,
    width: 54,
    borderRadius: 27,
  },
  chatContainer: {
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  messageShownContainer: {
    marginLeft: 7,
  },
  timeUnreadContainer: {

  },
  timeText: {
    color: '#a0a0a0',
  },
  unreadContainer: {
    alignSelf: 'flex-end',
    height: 20,
    width: 20,
    backgroundColor: '#e93dce',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 7,
  },
  unreadText: {
    color: '#fff',
    fontWeight: 500,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 600,
  },
  recentMessageText: {
    marginTop: 7,
    fontSize: 15,
  },
})