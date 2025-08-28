import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { styles } from './style';
import { Chat } from '../../types/eventCard';

type Props = {
  item: Chat;
  onPress: () => void;
  newMessage?: boolean;
}

const Chatsload = ({ item, onPress, newMessage }: Props) => {
  return (
    <TouchableOpacity style={styles.chatContainer} onPress={onPress}>
      <View style={styles.nameMessageContainer}>
        <Image
          source={{ uri: item.avatar }}
          style={styles.userImage}
        />
        <View style={styles.messageShownContainer}>
          <Text style={styles.nameText}>{item.name}</Text>
          {newMessage ? undefined :
            <Text style={[styles.recentMessageText, item.unread > 0 ? undefined : styles.readMessageStyle]}>
              {item.message}
            </Text>
          }
        </View>
      </View>
      {newMessage ? undefined :
        <View style={styles.timeUnreadContainer}>
          <Text style={styles.timeText}>{item.time}</Text>
          <View style={[styles.unreadContainer, item.unread === 0 ? styles.noDisplay : undefined]}>
            <Text style={styles.unreadText}>{item.unread}</Text>
          </View>
        </View>
      }
    </TouchableOpacity>
  )
}

export default Chatsload;