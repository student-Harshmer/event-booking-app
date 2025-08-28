import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeareaStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardAvoidingViewStyle: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    backgroundColor: '#fff',
  },
  dayIndicatorView: {
    backgroundColor: '#f9f9f9',
    alignSelf: 'center',
    padding: 8,
    borderRadius: 24,
    marginTop: 30,
    marginBottom: 5,
  },
  currentDayIndicatorView: {
    backgroundColor: '#f9f9f9',
    alignSelf: 'center',
    padding: 8,
    borderRadius: 24,
    marginTop: 5,
    marginBottom: 5,
  },
  dayIndicatorText: {
    color: '#a0a0a0',
  },
  messageArea: {
    backgroundColor: '#fff',
  },
  receivedMessageContainer: {
    maxWidth: 300,
    alignSelf: 'flex-start',
    padding: 8,
    borderTopRightRadius: 15,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginLeft: 5,
    borderWidth: 0.4,
    borderColor: '#b0b0b0',
    paddingHorizontal: 12,
  },
  receivedMessageStatus: {
    alignSelf: 'flex-start',
    marginHorizontal: 5,
  },
  receivedMessageText: {
    fontSize: 15,
  },
  messageCommonStyle: {
    marginVertical: 5,
  },
  sentMessageContainer: {
    maxWidth: 300,
    alignSelf: 'flex-end',
    padding: 8,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginRight: 5,
    backgroundColor: '#e93dce',
    paddingHorizontal: 12,
  },
  sentMessageText: {
    color: '#fff',
    fontSize: 16,
  },
  separateMessages: {
    height: 2,
  },
  messageInputContainer: {
    marginHorizontal: 15,
  },
  sentMessage: {
    gap: 5,
  },
  receivedMessage: {
    gap: 5,
  },
  messageTimeText: {
    fontSize: 14,
    color: '#a0a0a0',
  },
  timeStatusContainer: {
    flexDirection: 'row',
    gap: 12,
    alignSelf: 'flex-end',
    marginRight: 5,
  },
  receivedMessageTimeText: {
    marginLeft: 5,
  },
  messageInput: {
    fontSize: 16,
    paddingHorizontal: 45,
  },
  emojiIcon: {
    position: 'absolute',
    zIndex: 1,
    alignSelf: 'flex-start',
    top: 15,
    color: '#b0b0b0',
    left: 14,
  },
  sendMessageIconButton: {
    position: 'absolute',
    alignSelf: 'flex-end',
    top: 15,
    right: 17,
    color: '#e93dce',
  }
})