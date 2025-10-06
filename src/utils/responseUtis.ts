import { User } from '../entities/User';
import { Lead } from '../entities/Lead';

export interface LeadResponse {
  id: number;
  name: string;
  email: string;
  phone: string;
  position: string;
  birthDate: string;
  message: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserResponse {
  id: number;
  name: string;
  email: string;
  phone?: string;
  position?: string;
  birthDate?: Date;
  message?: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export function toUserResponse(user: User): UserResponse {
  const {
    id,
    name,
    email,
    phone,
    position,
    birthDate,
    message,
    role,
    isActive,
    createdAt,
    updatedAt
  } = user;

  return {
    id,
    name,
    email,
    phone,
    position,
    birthDate,
    message,
    role,
    isActive,
    createdAt,
    updatedAt
  };
}

export function toLeadResponse(lead: Lead): LeadResponse {
  const {
    id,
    name,
    email,
    phone,
    position,
    birthDate,
    message,
    utm_source,
    utm_medium,
    utm_campaign,
    utm_term,
    utm_content,
    gclid,
    fbclid,
    createdAt,
    updatedAt
  } = lead;

  return {
    id,
    name,
    email,
    phone,
    position,
    birthDate,
    message,
    utm_source,
    utm_medium,
    utm_campaign,
    utm_term,
    utm_content,
    gclid,
    fbclid,
    createdAt,
    updatedAt
  };
}

export function toUserResponseArray(users: User[]): UserResponse[] {
  return users.map(user => toUserResponse(user));
}

export function toLeadResponseArray(leads: Lead[]): LeadResponse[] {
  return leads.map(lead => toLeadResponse(lead));
}