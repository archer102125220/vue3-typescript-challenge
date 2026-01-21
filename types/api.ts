/**
 * API Type Definitions
 */

// Enums
export enum RoleLevel {
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
  USER = 'USER',
  CLIENT = 'CLIENT',
}

export enum AccountStatus {
  ON = 'ON',
  OFF = 'OFF',
}

// Data Transfer Objects
export interface AccountFormDto {
  name: string;
  email: string;
  roleLevel: RoleLevel;
  status: AccountStatus;
}

// Inferred Types (likely returned by GET endpoints)
export interface Account extends AccountFormDto {
  id: string;
}

// API Response Wrappers (Standard pattern, adjustable if API differs)
export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
