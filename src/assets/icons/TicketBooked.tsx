import { View } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faTicket } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'

const TicketBooked = () => {
  return (
    <View>
      <FontAwesomeIcon
        icon={faTicket as IconProp}
        color='#e93dce'
        size={30}
      />
    </View>
  )
}

export default TicketBooked;