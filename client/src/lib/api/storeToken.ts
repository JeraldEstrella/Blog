import { supabase } from '../supabaseClient';

export const storeToken = (onSuccess?: (success: boolean) => void) => {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(async (event, session) => {
    try {
      if (session?.refresh_token && session?.access_token) {
        const res = await fetch('http://localhost:3000/api/auth/store-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            refresh_token: session.refresh_token,
            access_token: session.access_token,
          }),
        });

        if (!res.ok) {
          throw new Error(`Failed to store token`);
        }

        await supabase.auth.signOut();

        subscription?.unsubscribe();

        onSuccess?.(true);
      }
    } catch (error) {
      onSuccess?.(false);
      console.log(error);
    }
  });
};
/*working*/
