import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour TypeScript
export type User = {
  id: string;
  full_name: string;
  phone: string;
  address: string;
  user_type: 'client' | 'provider';
  created_at: string;
};

export type Service = {
  id: number;
  name: string;
  provider: {
    id: string;
    full_name: string;
  };
};

export type Booking = {
  id: number;
  service_id: number;
  client_id: string;
  provider_id: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  booking_date: string;
  created_at: string;
  services?: Service;
};

export type Message = {
  id: number;
  booking_id: number;
  sender_id: string;
  content: string;
  created_at: string;
};

// Helper functions for bookings
export const getBookings = async (userId: string, role: 'client' | 'provider') => {
  const query = supabase
    .from('bookings')
    .select(`
      *,
      services:service_id (
        name,
        provider:provider_id (
          id,
          full_name
        )
      )
    `)
    .order('booking_date', { ascending: true });

  if (role === 'client') {
    query.eq('client_id', userId);
  } else {
    query.eq('provider_id', userId);
  }

  const { data, error } = await query;
  
  if (error) {
    throw error;
  }

  return data as Booking[];
};

export const updateBookingDate = async (bookingId: number, newDate: string) => {
  const { data, error } = await supabase
    .from('bookings')
    .update({ booking_date: newDate })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};

export const updateBookingStatus = async (bookingId: number, status: Booking['status']) => {
  const { data, error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};

export const createBooking = async (serviceId: number, clientId: string, providerId: string, bookingDate: string) => {
  const { data, error } = await supabase
    .from('bookings')
    .insert([{
      service_id: serviceId,
      client_id: clientId,
      provider_id: providerId,
      status: 'pending',
      booking_date: bookingDate
    }])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};