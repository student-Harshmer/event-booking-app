import React from 'react'
import AppNavigator from './src/navigation/AppNavigator';
import { ToastProvider } from 'react-native-toast-notifications'
import SuccessIcon from './src/components/SuccessIcon'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

const App = () => {
  return (
    <ToastProvider
      style={{ borderRadius: 25, backgroundColor: '#171b2e', padding: 15, zIndex: 9999 }}
      successIcon={<SuccessIcon />}
      offsetBottom={70}
      duration={3000}
    >
      <GestureHandlerRootView style={{ flex: 1, }}>
        <AppNavigator />
      </GestureHandlerRootView>
    </ToastProvider>
  )
}

export default App;