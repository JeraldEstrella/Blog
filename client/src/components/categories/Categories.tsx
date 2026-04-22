import { useState } from 'react';
import { Link } from 'react-router-dom';
import Search from '../search/Search';

const Categories = () => {
  const [active, setActive] = useState('allpost');

  const categories = [
    'All Posts',
    'Web Design',
    'Development',
    'Databases',
    'Marketing',
  ];

  return (
    <div className='flex flex-col mt-4 md:flex-row bg-white rounded-3xl xl:rounded-full shadow-lg p-1 md:p-1 items-center justify-between gap-4 md:gap-8'>
      {/* Category Links */}
      <div className='flex flex-wrap justify-center items-center md:gap-4 flex-1 lg:flex-nowrap gap-2'>
        {categories.map((cat) => {
          const key = cat.toLowerCase().replace(' ', '');
          return (
            <Link
              key={key}
              to={`/post?category=${key}`}
              onClick={() => setActive(key)}
              className={`${
                active === key
                  ? 'bg-blue-800 text-white rounded-full px-4 py-2'
                  : 'text-gray-700 hover:bg-gray-200 rounded-full px-4 py-2'
              } transition-all duration-200`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Divider for desktop */}
      <span className='hidden md:block h-6 border-l border-gray-300 mx-4'></span>
      {/* Search Input */}
      <Search />
    </div>
  );
};

export default Categories;
