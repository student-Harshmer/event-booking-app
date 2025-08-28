import { View, Image, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { MessageStackParamList } from '../../types/navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '../BackButton';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEllipsisV, faPhone } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { Chat } from '../../types/eventCard';

type Props = {
  navigation: NativeStackNavigationProp<MessageStackParamList, 'Chat'>;
  chat: Chat;
}

const ChatHeader = ({ navigation, chat }: Props) => {
  return (
    <SafeAreaView style={[styles.safeareaStyle]} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        <BackButton iconColor='#000' onPress={() => navigation.goBack()} />

        <View style={styles.headerCenter}>
          <View style={styles.imageContainer}>
            <View style={[styles.statusIndicator, chat.isOnline ? undefined : styles.noDisplay]} />
            <Image
              source={{ uri: chat.avatar }}
              style={styles.imageStyle}
            />
          </View>

          <View style={styles.nameStatusDetails}>
            <Text style={styles.nameText}>{chat.name}</Text>
            <Text style={styles.statusText}>{chat.isOnline ? 'Online' : 'Offline'}</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconContainer}>
            <FontAwesomeIcon icon={faPhone as IconProp} size={20} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconContainer}>
            <FontAwesomeIcon icon={faEllipsisV as IconProp} size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default ChatHeader;