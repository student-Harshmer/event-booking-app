import { View } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'

const RightCircle = () => {
  return (
    <View>
      <FontAwesomeIcon
        icon={faCircleCheck as IconProp}
        color='#e93dce'
        size={30}
      />
    </View>
  )
}

export default RightCircle