import React, { ReactNode, useEffect, useRef } from 'react'
import RBSheet from 'react-native-raw-bottom-sheet';
import RBSheetRef from 'react-native-raw-bottom-sheet';
import { styles } from './style';

type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  sheetHeight?: any;
}

const Bottomsheet = ({ isOpen, onClose, children, sheetHeight }: BottomSheetProps) => {
  const bottomSheet = useRef<typeof RBSheetRef | any>(null);

  useEffect(() => {
    if (isOpen) {
      bottomSheet.current?.open();
    } else {
      bottomSheet.current?.close();
    }
  }, [isOpen]);

  return (
    <RBSheet
      ref={bottomSheet}
      onClose={onClose}
      draggable={true}
      closeOnPressBack={true}
      customStyles={{
        wrapper: styles.wrapper,
        container: {
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          paddingTop: 24,
          height: sheetHeight ? sheetHeight : '50%',
        },
        draggableIcon: styles.draggableIcon,
      }}
      dragOnContent={false}
      useNativeDriver={false}
      customModalProps={{
        animationType: 'slide',
        statusBarTranslucent: true,
        supportedOrientations: ['landscape', 'portrait'],
      }}
      customAvoidingViewProps={{
        enabled: false,
      }}
    >
      {children}
    </RBSheet>
  )
}

export default Bottomsheet;