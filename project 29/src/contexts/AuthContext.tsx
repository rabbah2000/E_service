import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, supabaseAdmin } from '../lib/supabase';
import type { User } from '../lib/supabase';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<User | null>;
  signUp: (email: string, password: string, userData: Partial<User>) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Vérifier la session actuelle
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          // Récupérer les informations supplémentaires de l'utilisateur
          const { data: userData, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();

          if (error) {
            console.error('Error fetching user data:', error);
            return;
          }

          if (userData) {
            setUser(userData as User);
          }
        }
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('onAuthStateChange callback executed.');
      console.log('Auth state change event:', event, session);
      if (event === 'SIGNED_IN' && session?.user) {
        console.log('SIGNED_IN event detected.');
        console.log('Session data:', session);
        console.log('User data from session:', session.user);
        console.log('Attempting to fetch user profile...');
        try {
          console.log('Fetching user profile for ID:', session.user.id);
          const { data: userData, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();

          console.log('Fetch user profile response:', { userData, error });

          if (error) {
            console.error('Error fetching user data on auth state change:', error);
            // Do NOT return here, let setLoading(false) run
          } else if (userData) {
            console.log('User profile data received:', userData);
            setUser(userData as User);
            console.log('User state updated in onAuthStateChange.');
          }
        } catch (error) {
          console.error('Error handling auth state change (fetching profile):', error);
        }
      } else if (event === 'SIGNED_OUT') {
        console.log('SIGNED_OUT event detected, clearing user state.');
        setUser(null);
      }
      console.log('Setting loading to false after auth state change.');
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string): Promise<User | null> => {
    console.log('Starting sign in process...');
    try {
      console.log('Attempting to sign in with email:', email);
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      console.log('Supabase signInWithPassword response:', { data, signInError });

      if (signInError) {
        console.error('Supabase authentication error:', signInError);
        // Specific error message for invalid credentials
        if (signInError.message.includes('Invalid login credentials')) {
             throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        }
        throw new Error(signInError.message || 'حدث خطأ أثناء تسجيل الدخول.');
      }

      if (!data.user) {
        console.error('No user data after successful sign in, response data:', data);
        // Attempt to fetch user data if not immediately available
        const { data: userResponse, error: userError } = await supabase.auth.getUser();
        console.log('Attempted to fetch user after no data:', { userResponse, userError });

        if (userError) {
          console.error('Error fetching user after sign in:', userError);
          throw new Error(userError.message || 'تعذر جلب بيانات المستخدم بعد تسجيل الدخول.');
        }
        if (!userResponse?.user) {
           console.error('Still no user data after fetching.');
           throw new Error('تعذر الحصول على بيانات المستخدم.');
        }
         // Construct User object from fetched user and metadata
         const fetchedUser: User = { 
             id: userResponse.user.id,
             full_name: userResponse.user.user_metadata?.full_name || '',
             phone: userResponse.user.user_metadata?.phone || '',
             address: userResponse.user.user_metadata?.address || '',
             user_type: userResponse.user.user_metadata?.user_type || 'client', // Default to client if not set
             created_at: userResponse.user.created_at,
             // Profile will be fetched next
         };
         setUser(fetchedUser);
         console.log('User state set from fetched user (without profile initially):', fetchedUser);

      } else {
          // Construct User object from signed in user and metadata
         const signedInUser: User = { 
             id: data.user.id,
             full_name: data.user.user_metadata?.full_name || '',
             phone: data.user.user_metadata?.phone || '',
             address: data.user.user_metadata?.address || '',
             user_type: data.user.user_metadata?.user_type || 'client', // Default to client if not set
             created_at: data.user.created_at,
             // Profile will be fetched next
         };
         setUser(signedInUser);
         console.log('User state set from signInWithPassword data (without profile initially):', signedInUser);
      }

      // Fetch and set user profile including user_type
      console.log('Fetching user profile for user ID:', data.user?.id || user?.id);
      const userId = data.user?.id || user?.id;
      if (!userId) {
          throw new Error('User ID is not available after sign in.');
      }

      const { data: profileData, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();
      
      console.log('Supabase fetch profile response:', { profileData, profileError });

      if (profileError) {
         if (profileError.code === 'PGRST116') {
            console.warn('No user profile found, attempting to create one.');
            // No profile found, attempt to create one from auth user metadata if available
            const authUser = data.user || user;
            if (authUser) {
              const newProfileData = {
                id: authUser.id,
                full_name: authUser.user_metadata?.full_name || '', // Use metadata if available
                phone: authUser.user_metadata?.phone || '',
                address: authUser.user_metadata?.address || '',
                user_type: authUser.user_metadata?.user_type || 'client', // Default to client
                created_at: new Date().toISOString(), // Add created_at
              };
               console.log('Attempting to create new profile:', newProfileData);
              const { data: newProfile, error: createProfileError } = await supabaseAdmin
                .from('users')
                .insert([newProfileData])
                .select()
                .single();

              console.log('New profile creation response:', { newProfile, createProfileError });

              if (createProfileError) {
                 console.error('Error creating new profile after sign in:', createProfileError);
                 // Clean up auth user if profile creation fails
                 if (authUser.id) {
                    console.log('Deleting auth user due to profile creation failure:', authUser.id);
                     await supabaseAdmin.auth.admin.deleteUser(authUser.id);
                 }
                 throw new Error(createProfileError.message || 'تعذر إنشاء ملف تعريف المستخدم.');
              }
              // Combine auth user and new profile data
              const userWithProfile: User = { 
                  id: authUser.id,
                  full_name: newProfile?.full_name || authUser.user_metadata?.full_name || '',
                  phone: newProfile?.phone || authUser.user_metadata?.phone || '',
                  address: newProfile?.address || authUser.user_metadata?.address || '',
                  user_type: newProfile?.user_type || authUser.user_metadata?.user_type || 'client',
                  created_at: newProfile?.created_at || authUser.created_at || '',
                  profile: newProfile ? { ...newProfile } : undefined // Explicitly include profile
              };
              setUser(userWithProfile); // Update user state with new profile
              console.log('User state updated with new profile.', userWithProfile);
              return userWithProfile;
            } else {
               console.error('Authentication successful but no user object available to create profile.');
               throw new Error('بيانات المستخدم غير متوفرة لإنشاء ملف التعريف.');
            }

         } else {
            console.error('Database error fetching user profile:', profileError);
            throw new Error(profileError.message || 'تعذر جلب ملف تعريف المستخدم.');
         }
      } else {
         // Combine auth user and fetched profile data
        const userWithProfile: User = { 
             id: data.user?.id || user?.id || '', // Ensure ID is always a string
             full_name: profileData?.full_name || data.user?.user_metadata?.full_name || '',
             phone: profileData?.phone || data.user?.user_metadata?.phone || '',
             address: profileData?.address || data.user?.user_metadata?.address || '',
             user_type: profileData?.user_type || data.user?.user_metadata?.user_type || 'client',
             created_at: (profileData?.created_at || data.user?.created_at || '') as string, // Explicitly cast to string or provide default
             profile: profileData ? { ...profileData } : undefined // Explicitly include profile
         };
        setUser(userWithProfile); // Include profile in user state
        console.log('User state set with fetched profile.', userWithProfile);
        return userWithProfile;
      }

    } catch (err) {
      console.error('Sign in process failed:', err);
      // Clear user state and session on error
      await supabase.auth.signOut();
      setUser(null);
      console.log('User signed out and state cleared due to sign-in error.');
      return null;
    }
  };

  const signUp = async (email: string, password: string, userData: Partial<User>) => {
    try {
      console.log('Starting signup process with data:', { email, userData });
      
      // First, create the auth user
      const { data: authData, error: signUpError } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          data: {
            full_name: userData.full_name,
            phone: userData.phone,
            address: userData.address,
            user_type: userData.user_type || 'client'
          }
        }
      });
      
      console.log('Auth signup response:', { authData, signUpError });
      
      if (signUpError) {
        console.error('Auth signup error:', signUpError);
        if (signUpError.message.includes('already registered') || 
            signUpError.message.includes('already in use') ||
            signUpError.message.includes('already exists')) {
          throw new Error('البريد الإلكتروني مستخدم بالفعل');
        }
        throw new Error(signUpError.message || 'حدث خطأ أثناء إنشاء الحساب');
      }
      
      if (!authData.user) {
        console.error('No user data returned from auth signup');
        throw new Error('لم يتم إنشاء المستخدم بنجاح');
      }

      const profileData = {
        id: authData.user.id,
        full_name: userData.full_name,
        phone: userData.phone,
        address: userData.address,
        user_type: userData.user_type || 'client',
        created_at: new Date().toISOString()
      };

      console.log('Creating user profile with data:', profileData);

      // Then create the user profile
      const { data: createdProfile, error: profileError } = await supabase
        .from('users')
        .insert([profileData])
        .select()
        .single();

      console.log('Profile creation response:', { createdProfile, profileError });

      if (profileError) {
        console.error('Error creating user profile:', profileError);
        
        // Vérifier si l'erreur est due à une contrainte de clé étrangère
        if (profileError.code === '23503') {
          console.error('Foreign key constraint error - user might not exist in auth.users');
          throw new Error('خطأ في إنشاء الملف الشخصي - المستخدم غير موجود');
        }
        
        // Vérifier si l'erreur est due à une violation de contrainte unique
        if (profileError.code === '23505') {
          console.error('Unique constraint violation - profile might already exist');
          throw new Error('الملف الشخصي موجود بالفعل');
        }

        // Si la création du profil échoue, on supprime l'utilisateur d'authentification
        try {
          await supabase.auth.admin.deleteUser(authData.user.id);
          console.log('Auth user deleted after profile creation failure');
        } catch (deleteError) {
          console.error('Error deleting auth user:', deleteError);
        }
        
        throw new Error('حدث خطأ أثناء إنشاء الملف الشخصي');
      }

      if (!createdProfile) {
        console.error('No profile data returned after creation');
        throw new Error('لم يتم إنشاء الملف الشخصي بنجاح');
      }

      // Sign in the user after successful registration
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (signInError) {
        console.error('Error signing in after registration:', signInError);
        throw new Error('تم إنشاء الحساب ولكن حدث خطأ أثناء تسجيل الدخول');
      }

      console.log('Setting user state...');
      // Set the user state
      setUser({
        id: authData.user.id,
        full_name: userData.full_name!,
        phone: userData.phone!,
        address: userData.address!,
        user_type: userData.user_type || 'client',
        created_at: new Date().toISOString()
      });

      console.log('Signup completed successfully');

    } catch (error: any) {
      console.error('Error signing up:', error);
      // Traduire les messages d'erreur en arabe
      const errorMessages: { [key: string]: string } = {
        'Email already registered': 'البريد الإلكتروني مستخدم بالفعل',
        'Invalid email': 'البريد الإلكتروني غير صالح',
        'Password is too short': 'كلمة المرور قصيرة جداً',
        'Password should be at least 6 characters': 'يجب أن تكون كلمة المرور 6 أحرف على الأقل',
        'User already registered': 'المستخدم مسجل بالفعل',
        'Email already in use': 'البريد الإلكتروني مستخدم بالفعل',
        'Foreign key constraint error': 'خطأ في العلاقة بين الجداول',
        'Unique constraint violation': 'البيانات مكررة'
      };

      const errorMessage = errorMessages[error.message] || error.message || 'حدث خطأ أثناء إنشاء الحساب';
      throw new Error(errorMessage);
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};