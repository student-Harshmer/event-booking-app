import { View } from 'react-native'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { styles } from './style';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Input from '../../components/Input';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FlatList } from 'react-native-gesture-handler';
import { chatList } from './data';
import { useNavigation } from '@react-navigation/native';
import { MessageStackParamList } from '../../types/navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Chatsload from '../../components/Chatsload';
import { Chat } from '../../types/eventCard';

const Message = () => {
  const navigation = useNavigation<NativeStackNavigationProp<MessageStackParamList, 'Message'>>();
  const [search, setSearch] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { bottom } = useSafeAreaInsets();
  const [debounceSearch, setDebounceSearch] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout>(undefined);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setDebounceSearch(search);
    }, 300);

    return () => {
      clearTimeout(timeoutRef.current);
    }
  }, [search]);

  const searchResult = useMemo(() => {
    return chatList.filter(x => x.name.toLowerCase().includes(debounceSearch.toLowerCase().trim()));

  }, [debounceSearch]);

  const gotoChat = (item: Chat) => navigation.navigate('Chat', { chat: item })

  return (
    <SafeAreaView style={styles.safeareaStyle} edges={['left', 'right']}>
      <View style={[styles.container, { paddingBottom: bottom }]}>
        <View style={styles.searchInputContainer}>
          <FontAwesomeIcon icon={faSearch as IconProp} style={styles.searchIcon} />
          <Input
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            returnKeyLabel='return'
            value={search}
            onChange={setSearch}
            placeholder='Search'
            placeholderTextColor={'#a0a0a0'}
            style={[styles.searchInputStyle, isFocused ? styles.inputFocusedStyle : undefined]}
          />
        </View>

        <View style={styles.chatBox}>
          <FlatList
            data={search.length > 0 ? searchResult : chatList}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Chatsload item={item} onPress={() => gotoChat(item)} />}
            contentContainerStyle={styles.chatListContainerStyle}
            bounces={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Message;