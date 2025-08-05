import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

console.log('Initializing Supabase client with URL:', supabaseUrl);

// Create a Supabase client with the anon key for client-side operations
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storageKey: 'homeservices-auth-token'
  }
});

// Log the client configuration
console.log('Supabase client initialized with config:', {
  url: supabaseUrl,
  hasAnonKey: !!supabaseAnonKey,
  hasServiceKey: !!supabaseServiceKey
});

// Create a Supabase client with the service role key for admin operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey || supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Test the connection
supabase.auth.onAuthStateChange((event, session) => {
  console.log('Auth state changed:', event, session);
});

// Types pour TypeScript
export type User = {
  id: string;
  full_name: string;
  phone: string;
  address: string;
  user_type: 'client' | 'provider';
  created_at: string;
  profile?: {
    id: string;
    full_name: string;
    phone: string;
    address: string;
    user_type: 'client' | 'provider';
    created_at: string;
  };
};

export type Service = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category_id: string;
  provider_id: string;
  created_at: string;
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

// Service management functions
export const getServices = async () => {
  const { data, error } = await supabase
    .from('services')
    .select(`
      *,
      provider:provider_id (
        id,
        full_name
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data as Service[];
};

export const getProviderServices = async (providerId: string) => {
  const { data, error } = await supabase
    .from('services')
    .select(`
      *,
      provider:provider_id (
        id,
        full_name
      )
    `)
    .eq('provider_id', providerId)
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data as Service[];
};

export const createService = async (serviceData: Omit<Service, 'id' | 'created_at' | 'provider'>) => {
  console.log('createService called with data:', serviceData);
  try {
    console.log('Attempting to insert service data into Supabase...');
    const { data, error } = await supabase
      .from('services')
      .insert([serviceData])
      .select()
      .single();

    if (error) {
      console.error('Supabase error in createService:', error);
      throw error;
    }

    console.log('Service created successfully:', data);
    return data;
  } catch (err) {
    console.error('Error in createService:', err);
    throw err;
  }
};

export const updateService = async (serviceId: number, serviceData: Partial<Service>) => {
  const { data, error } = await supabase
    .from('services')
    .update(serviceData)
    .eq('id', serviceId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};

export const deleteService = async (serviceId: number) => {
  const { error } = await supabase
    .from('services')
    .delete()
    .eq('id', serviceId);

  if (error) {
    throw error;
  }
};