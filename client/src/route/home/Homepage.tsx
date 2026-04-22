import { Link } from 'react-router-dom';
import Categories from '../../components/categories/Categories';
import { mockPosts } from '../../config/mocklist';
import Postlist from '../../layout/postlist/Postlist';
import { useState } from 'react';

type Post = {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
  image: string;
};

const Home = () => {
  const [featured, setFeatured] = useState<Post[]>(() => {
    return mockPosts.slice(0, 3);
  });

  return (
    <div className='flex flex-col gap-4 p-1 md:p-0'>
      {/* BREADCRUMB */}

      <div className='flex flex-wrap flex-shrink gap-2 text-sm sm:p-5 md:text-base md:p-0'>
        <Link to='/'>Home</Link>
        <span>•</span>
        <Link to='/' className='text-blue-500'>
          Blogs and Articles
        </Link>
      </div>

      {/* INTRODUCTION */}

      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-gray-800 text-2xl md:text-5xl lg:text-6x1 font-bold py-1'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
          </h1>
          <p className='mt-8 text-md md:text-xl'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi
            rerum accusantium.
          </p>
        </div>
        <div>
          <svg
            viewBox='0 0 200 200'
            width='200'
            height='200'
            // className="text-lg tracking-widest animate-spin animatedButton"
            className='hidden md:block text-lg tracking-widest md:w-48 md:h-48'
            style={{ animation: 'spin 10s linear infinite' }}
          >
            <path
              id='circlePath'
              fill='none'
              d='M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0'
            />
            <text>
              <textPath href='#circlePath' startOffset='0%'>
                Write your story •
              </textPath>
              <textPath href='#circlePath' startOffset='50%'>
                Share your idea •
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/*navigation for categories*/}
      <Categories />

      {/*featured post here*/}
      <div className='flex flex-col md:flex-row gap-4'>
        {mockPosts.length > 0 && (
          <div className='flex-1'>
            <img
              src={mockPosts[0].image}
              alt={mockPosts[0].title}
              className='w-full h-auto rounded-xl object-cover'
            />
            <div className='flex flex-wrap gap-2 text-sm md:text-md mt-4'>
              <span className='flex items-center gap-2 text-gray-400 text-sm'>
                Written by:
              </span>
              <Link
                to='/'
                className='text-blue-800 font-normal text-sm md:text-md'
              >
                {mockPosts[0].author}
              </Link>
              <span className='flex items-center gap-2 text-gray-400 text-sm md:text-md'>
                Category:
              </span>
              <Link to='/' className='text-blue-800 text-sm md:text-md'>
                {mockPosts[0].category}
              </Link>
            </div>
          </div>
        )}
        <div className='flex-1'>
          <Postlist post={featured} />
        </div>
      </div>

      {/*column postlist*/}
      <Postlist post={mockPosts} />
    </div>
  );
};

export default Home;
