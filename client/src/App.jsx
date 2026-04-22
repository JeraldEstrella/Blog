import { Outlet } from 'react-router-dom';
import Navbar from './components/nav/Navbar';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from './store/userStore';
import { useQuery } from '@tanstack/react-query';
import { getUser } from './lib/api/getUser';
import { QueryClient } from '@tanstack/react-query';
import { useQueryClient } from '@tanstack/react-query';
import { storeToken } from './lib/api/storeToken';
import { useUser } from './lib/hooks/getUser';
import { Toaster } from 'sonner';

const App = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const setUser = useUserStore((state) => state.setUser);
  const userInfo = useUserStore((state) => state.user);
  const { data: user } = useUser();

  // Auth listener - runs once on mount
  useEffect(() => {
    const subscription = storeToken((success) => {
      if (success) {
        queryClient.invalidateQueries({ queryKey: ['user'] });
      } else {
        navigate('/login');
      }
    });
  }, [queryClient, navigate]);

  useEffect(() => {
    if (user) {
      setUser(user);
    }
  }, [user]);

  return (
    <div className='relative px-4 md:px-8 lg:px-16 lx:px-32 2xl:px-64 overflow-hidden flex flex-col'>
      <Toaster position='top-right' />
      <Navbar />
      <Outlet />
    </div>
  );
};

export default App;
