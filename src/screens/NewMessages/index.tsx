import { View, FlatList } from 'react-native'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { styles } from './style'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import Input from '../../components/Input'
import { chatList } from '../Message/data'
import { MessageStackParamList } from '../../types/navigation'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import Chatsload from '../../components/Chatsload'
import { Chat } from '../../types/eventCard'

const NewMessages = () => {
  const navigation = useNavigation<NativeStackNavigationProp<MessageStackParamList, 'NewMessages'>>();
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
            style={[styles.searchInputStyle, isFocused ? styles.focusedInputStyle : undefined]}
          />
        </View>

        <View style={styles.chatBox}>
          <FlatList
            data={search.length > 0 ? searchResult : chatList}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Chatsload newMessage item={item} onPress={() => gotoChat(item)} />}
            contentContainerStyle={styles.chatListContainerStyle}
            bounces={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

export default NewMessages;