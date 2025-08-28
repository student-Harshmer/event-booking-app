import { NavigatorScreenParams } from "@react-navigation/native";
import { Chat, Event } from "./eventCard";

export type MainStackParamList = {
  SplashScreen: undefined;
  AuthStack: NavigatorScreenParams<AuthStackParamList>;
  AppStack: NavigatorScreenParams<AppStackParamList>;
}

export type AuthStackParamList = {
  AuthOptions: undefined;
  SignIn: undefined;
  Register: undefined;
}

export type AppStackParamList = {
  MainTabNavigator: NavigatorScreenParams<MainTabParamList>;
  EventStack: NavigatorScreenParams<EventStackParamList>;
  Notification: undefined;
  Search: { showFilterSheet?: boolean };
  SearchMap: undefined;
  TicketDetails: { event: Event };
  Inbox: NavigatorScreenParams<MessageStackParamList>;
  AccountStack: NavigatorScreenParams<AccountStackParamList>;
};

export type MainTabParamList = {
  Explore: undefined;
  Favourite: { showFilterSheet?: boolean };
  Add: undefined;
  MyTicket: undefined;
  Profile: undefined;
}

export type EventStackParamList = {
  EventDetails: { event: Event };
  MapDirection: undefined;
  SeatBooking: { event: Event };
  OrderDetails: { event: Event };
}

export type AccountStackParamList = {
  AccountSetting: undefined;
  EditProfile: undefined;
  SetLocation: undefined;
  ChangePassword: undefined;
}

export type MessageStackParamList = {
  Message: undefined;
  NewMessages: undefined;
  Chat: { chat: Chat };
}