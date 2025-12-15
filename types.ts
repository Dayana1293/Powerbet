export enum UserStatus {
  ACTIVE = 'Activo',
  SUSPENDED = 'Suspendido',
  PENDING = 'Pendiente',
  BANNED = 'Bloqueado'
}

export enum Country {
  GT = 'Guatemala',
  DO = 'Rep. Dominicana'
}

export enum Currency {
  GTQ = 'GTQ',
  DOP = 'DOP',
  USD = 'USD'
}

export interface User {
  id: number;
  rechargeId: string;
  name: string;
  documentId: string;
  phone: string;
  balance: number;
  currency: Currency;
  registrationDate: string;
  kycLevel: number;
  verificationDate: string | null;
  vipLevel: string; // e.g., "Bronce", "Plata"
  lastAccess: string;
  favoriteTeam: string;
  gender: string;
  country: Country; // Proposed column
  status: UserStatus; // Proposed column
  email: string; // Helpful for search
}

export type SortField = keyof User;
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  search: string;
  country: string;
  status: string;
  vipLevel: string;
  kycLevel: string;
}