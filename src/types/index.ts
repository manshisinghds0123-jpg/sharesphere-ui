export interface User {
  name: string;
  email: string;
  phone?: string;
  college?: string;
}

export interface DonatedItem {
  id: string | number;
  item_name: string;
  category: string;
  condition: string;
  description: string;
  owner?: string;
  donor_email?: string;
  donor_phone?: string;
  college?: string;
  created_at?: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  college: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface DonatePayload {
  item_name: string;
  category: string;
  condition: string;
  description: string;
  owner?: string;
  donor_email?: string;
  donor_phone?: string;
  college?: string;
}

export interface RequestItemPayload {
  item_id?: string | number;
  item_name: string;
  requester_name: string;
  requester_email: string;
  requester_phone: string;
  college: string;
  reason: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  rawResponse?: any;
}
