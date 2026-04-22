import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { mockPosts } from '../../config/mocklist';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Singlepost = () => {
  const { id } = useParams();

  const post = mockPosts.find((p) => p.id === Number(id));

  return (
    <div className='flex flex-col mt-5 gap-4'>
      <div className='flex flex-wrap justify-center gap-4'>
        <div className='flex-1'>
          <h4 className='font-bold text-4xl'>{post?.title}</h4>
          <div className='flex flex-wrap gap-2 text-sm md:text-md mt-4 min-w-[10rem]'>
            <span className='flex items-center gap-2 text-gray-400 text-sm'>
              Written by:
            </span>
            <Link
              to='/'
              className='text-blue-800 font-normal text-sm md:text-md'
            >
              {post?.author}
            </Link>
            <span className='flex items-center gap-2 text-gray-400 text-sm md:text-md'>
              Category:
            </span>
            <Link to='/' className='text-blue-800 text-sm md:text-md'>
              {post?.category}
            </Link>
          </div>
          <span className='flex mt-4 text-gray-400 text-sm md:text-base'>
            {post?.description}
          </span>
        </div>
        <div className='max-w-xl '>
          <img
            src={post?.image}
            alt=''
            className='rounded-lg
          '
          />
        </div>
      </div>
      <div className='flex flex-col gap-2 md:flex-row'>
        {/*post content*/}
        <div>
          <p className='text-base font-medium text-justify'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente ea
            deserunt consectetur ipsa. Quos ab molestiae neque ea incidunt
            minima at natus, dignissimos voluptatem laborum, in dolorem,
            praesentium velit ipsum.
          </p>
        </div>
        {/*author details*/}
        <div>
          <div className='flex-row'>
            <img src='' alt='' />
            <span className='text-sm text-blue-500'>{post?.author}</span>
          </div>
          <span className='text-xs'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </span>
          <div className='flex gap-3 mt-2'>
            <Link to='/' className='text-blue-600 hover:text-blue-800'>
              <Facebook size={20} />
            </Link>
            <Link to='/' className='text-pink-600 hover:text-pink-800'>
              <Instagram size={20} />
            </Link>
            <Link to='/' className='text-blue-700 hover:text-blue-900'>
              <Linkedin size={20} />
            </Link>
            <Link to='/' className='text-red-600 hover:text-red-800'>
              <Youtube size={20} />
            </Link>
          </div>
        </div>
      </div>
      {/*comment-section*/}
      <div className='flex flex-col gap-4'>
        <h5 className='text-gray-500'>Comments</h5>
        <div className='flex flex-row items-center gap-x-4'>
          <textarea
            id='comment'
            name='comment'
            rows={3}
            cols={50}
            placeholder='Write your comment...'
            className='border border-green-400 rounded-lg focus:outline-none resize-none'
          ></textarea>
          <button
            type='submit'
            className='bg-blue-600 p-2 rounded-lg text-white font-normal hover:bg-blue-700'
          >
            Submit
          </button>
        </div>
        <div className='flex flex-col mb-5'>
          <span className='flex flex-col gap-3'>
            <span className='flex justify-start items-center gap-3'>
              <img
                src='/featured3.jpeg'
                alt=''
                className='rounded-full w-12 h-12'
              />
              <p className='font-medium'>Jerald Estrella</p>
            </span>
            <span className='text-justify bg-white p-3 rounded-lg font-normal'>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque
              ut adipisci similique excepturi dolore tempore voluptatibus minima
              aliquam ducimus deleniti sint.
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Singlepost;
