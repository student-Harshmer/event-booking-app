import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { styles } from './style'
import { RouteProp, useRoute } from '@react-navigation/native'
import { MessageStackParamList } from '../../types/navigation'
import { ScrollView } from 'react-native-gesture-handler'
import Doubleticks from '../../components/Doubleticks'
import Input from '../../components/Input'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faPaperPlane, faSmile } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'

type TextMessage = {
  message: string;
  time: number | Date;
  hasSent: boolean;
}

const Chat = () => {
  const route = useRoute<RouteProp<MessageStackParamList, 'Chat'>>();
  const { chat } = route.params;
  const { bottom } = useSafeAreaInsets();
  const timeString = chat.time;
  const now = Date.now();
  const today = new Date(now);
  const [hours, minutes] = timeString.split(":").map(Number);
  today.setHours(hours, minutes, 0, 0);
  const initialMessageObject = { message: chat.message, time: today, hasSent: false };
  const initial = [initialMessageObject];
  const [messages, setMessages] = useState<TextMessage[]>([]);
  const [text, setText] = useState('');
  const [showTodays, setShowTodays] = useState(false);

  const sendMessage = () => {
    if (text.trim() === '')
      return;
    if (messages.length === 0)
      setShowTodays(true);
    setMessages(prev => [...prev, { message: text, time: Date.now(), hasSent: true }]);
    setText('');
  }

  const receiveMessage = () => {
    if (text.trim() === '' || chat.isOnline === false)
      return;
    if (messages.length === 0)
      setShowTodays(true);
    setMessages(prev => [...prev, { message: text, time: Date.now(), hasSent: false }]);
    setText('');
  }

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingViewStyle}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? -20 : 7 - bottom}
    >
      <View style={[styles.safeareaStyle, { paddingBottom: bottom }]}>
        <ScrollView style={styles.container}>

          <View style={styles.dayIndicatorView}>
            <Text style={styles.dayIndicatorText}>Yesterday</Text>
          </View>

          <View style={styles.messageArea}>
            {initial.map((msg, index) => {
              const date = new Date(msg.time);
              const formattedTime = date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              });

              return (
                <View key={index} style={[styles.sentMessage, styles.messageCommonStyle]}>
                  <View style={msg.hasSent ? styles.sentMessageContainer : styles.receivedMessageContainer}>
                    <Text style={msg.hasSent ? styles.sentMessageText : styles.receivedMessageText}>{msg.message}</Text>
                  </View>
                  <View style={msg.hasSent ? styles.timeStatusContainer : styles.receivedMessageStatus}>
                    <Text style={styles.messageTimeText}>{formattedTime}</Text>
                    {msg.hasSent && <Doubleticks isOnline={chat.isOnline} />}
                  </View>
                </View>
              );
            })}

            {showTodays && <View style={styles.currentDayIndicatorView}>
              <Text style={styles.dayIndicatorText}>Today</Text>
            </View>}

            {messages.map((msg, index) => {
              const date = new Date(msg.time);
              const formattedTime = date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              });

              return (
                <View key={index} style={[styles.sentMessage, styles.messageCommonStyle]}>
                  <View style={msg.hasSent ? styles.sentMessageContainer : styles.receivedMessageContainer}>
                    <Text style={msg.hasSent ? styles.sentMessageText : styles.receivedMessageText}>{msg.message}</Text>
                  </View>
                  <View style={msg.hasSent ? styles.timeStatusContainer : styles.receivedMessageStatus}>
                    <Text style={styles.messageTimeText}>{formattedTime}</Text>
                    {msg.hasSent && <Doubleticks isOnline={chat.isOnline} />}
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.messageInputContainer}>
          <FontAwesomeIcon
            icon={faSmile as IconProp}
            style={styles.emojiIcon}
            size={20}
          />
          <Input
            value={text}
            onChange={setText}
            placeholder='Type a message'
            placeholderTextColor={'#b0b0b0'}
            style={styles.messageInput}
          />
          <TouchableOpacity
            style={styles.sendMessageIconButton}
            onPress={sendMessage}
            onLongPress={receiveMessage}
            disabled={text.trim() === '' ? true : false}
          >
            <FontAwesomeIcon
              icon={faPaperPlane as IconProp}
              size={20}
              color='#e93dce'
            />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

export default Chat;