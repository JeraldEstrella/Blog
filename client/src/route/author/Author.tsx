import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { mockPosts } from '../../config/mocklist';
import Postcard from '../../components/postcard/Postcard';
import { useUserStore } from '../../store/userStore';

const Author = () => {
  const user = useUserStore((state) => state.user);

  return (
    <div className='flex items-center justify-center p-4'>
      <div className='w-full max-w-6xl bg-white shadow-lg shadow-gray-500/50 border rounded-lg'>
        <div className='w-full relative'>
          <img
            src='https://img.freepik.com/free-vector/hand-painted-watercolor-pastel-sky-background_23-2148902771.jpg'
            alt='Author Banner'
            className='w-full object-cover h-40 object-center rounded-t-lg'
          />
          <div className='absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2'>
            <img
              src={user?.avatarUrl}
              alt='Author Avatar'
              className='rounded-full w-28 h-28 border-4 border-white shadow-lg object-cover'
            />
          </div>
        </div>
        {/*author details*/}
        <div className='mt-20 flex flex-col items-center justify-center gap-2 pb-6'>
          <span className='text-2xl font-bold text-gray-700'>{user?.name}</span>
          <p className='text-sm text-gray-600'>{user?.email}</p>
          <div className='flex gap-3 mt-2'>
            <a href='#' className='text-blue-600 hover:text-blue-800'>
              <Facebook size={20} />
            </a>
            <a href='#' className='text-pink-600 hover:text-pink-800'>
              <Instagram size={20} />
            </a>
            <a href='#' className='text-blue-700 hover:text-blue-900'>
              <Linkedin size={20} />
            </a>
            <a href='#' className='text-red-600 hover:text-red-800'>
              <Youtube size={20} />
            </a>
          </div>
          <div className='flex flex-row flex-wrap gap-8 md:gap-10 items-center justify-center mt-4'>
            <div className='flex flex-col items-center'>
              <span className='text-gray-900 font-bold text-xl'>142</span>
              <p className='text-sm text-gray-600'>Articles</p>
            </div>
            <div className='flex flex-col items-center'>
              <span className='text-gray-900 font-bold text-xl'>142</span>
              <p className='text-sm text-gray-600'>Followers</p>
            </div>
            <div className='flex flex-col items-center'>
              <span className='text-gray-900 font-bold text-xl'>142</span>
              <p className='text-sm text-gray-600'>Following</p>
            </div>
          </div>
          <div className='flex justify-center max-w-2xl p-5'>
            <p className='text-justify text-sm md:text-base text-gray-700'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Architecto excepturi consectetur, iusto, optio minus, nesciunt
              eaque placeat numquam facilis assumenda dolore modi mollitia magni
              iure officiis quia eos ab. Eius?
            </p>
          </div>
        </div>
        <div className='p-5 border-t'>
          <h5 className='text-xl font-semibold text-gray-700 mb-4'>
            Other Works:
          </h5>
          <div className='w-full'>
            {mockPosts.map((post) => (
              <Postcard data={post} key={post.id} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Author;
