import { Link } from 'react-router-dom';

type postData = {
  id?: number;
  title?: string;
  author?: string;
  category?: string;
  description?: string;
  image?: string;
};

const Postcard = ({ data }: { data: postData }) => {
  return (
    <div
      className='flex mt-5 gap-5 xl:flex-grow border-b-2 border-b-blue-200 p-2'
      id={data.title}
    >
      {/* image */}
      <div className='hidden md:block xl:w-1/3'>
        <img src={data.image} alt={data.title} className='rounded-2xl' />
      </div>
      {/* details */}
      <div className='flex flex-col flex-wrap gap-2'>
        <Link
          to={`/posts/${data.id}`}
          className='font-semibold text-md md:text-2xl hover:text-blue-600'
        >
          {data.title}
        </Link>
        <div className='flex flex-wrap gap-2 text-xs md:text-sm'>
          <span className='flex items-center gap-2 text-gray-400'>
            Written by:
          </span>
          <Link to='/' className='text-blue-800 font-normal hover:underline'>
            {data.author}
          </Link>
          <span className='flex items-center gap-2 text-gray-400'>
            Category:
          </span>
          <Link to='/' className='text-blue-800 hover:underline'>
            {data.category}
          </Link>
        </div>
        <p className='text-xs md:text-sm lg:text-base'>{data.description}</p>
      </div>
    </div>
  );
};

export default Postcard;
