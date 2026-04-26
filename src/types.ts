export interface EventConfig {
  title: string;
  date: string;
  time: string;
  lieu: string;
  desc: string;
  price: number;
  capacity: number;
  affiche: string;
  logo: string;
  color: string;
  eventDt: string;
  hasTshirt?: boolean;
}

export type ResStatus = 'pending' | 'confirmed' | 'rejected';

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  places: number;
  amount: number;
  status: ResStatus;
  createdAt: string;
  tshirtSize?: string;
}
