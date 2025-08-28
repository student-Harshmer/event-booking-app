export type Event = {
  id: string;
  category: string;
  title: string;
  organizer: string;
  price: string;
  date: string;
  participants: number;
  image: string;
  organizerAvatar: string;
  address: string;
}

export type onGoingEvent = {
  id: string;
  title: string;
  type: string;
  participants: string;
  date: string;
  price: string;
  priceTagColor: string;
  priceTextColor: string;
  image: string;
}

export type Chat = {
  id: string;
  name: string;
  message: string;
  time: string;
  avatar: string;
  unread: number;
  isOnline: boolean;
}