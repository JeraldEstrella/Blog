import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import App from './App.jsx';
import Homepage from './route/home/Homepage.tsx';
import Postlistpage from './route/postlist/Postlistpage.tsx';
import Singlepost from './route/singlepost/Singlepost.tsx';
import Author from './route/author/Author.tsx';
import Upload from './route/upload/Upload.tsx';
import path from 'node:path';
import Login from './route/login/Login.tsx';

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: '/',
        element: <Homepage />,
      },
      {
        path: '/posts',
        element: <Postlistpage />,
      },
      {
        path: '/profile/:name',
        element: <Author />,
      },
      {
        path: '/upload',
        element: <Upload />,
      },
      {
        path: '/login',
        element: <Login />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>{' '}
  </StrictMode>
);
