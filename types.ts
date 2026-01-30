
export interface ActiveNumber {
  number: string;
  regionFlag: string;
}

export interface Message {
  id: number;
  sender: string;
  body: string;
  time: string;
  isOTP?: boolean;
}

export interface AppState {
  isLoggedIn: boolean;
  activeNumber: ActiveNumber | null;
  messages: Message[];
}

export type Route = 'home' | 'numbers' | 'inbox';

export interface ToastMessage {
  message: string;
  type: 'success' | 'error';
}
