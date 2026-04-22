import Postlist from '../../layout/postlist/Postlist';
import { mockPosts } from '../../config/mocklist';
import Search from '../../components/search/Search';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

type post = {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
  image: string;
};

const Postlistpage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categories = searchParams.getAll('category');
  const [post, setPost] = useState<post[]>([]);

  useEffect(() => {
    if (categories.length === 0) {
      setPost(mockPosts);
      return;
    }

    const filteredPost = mockPosts.filter((post) =>
      categories.includes(post.category)
    );

    setPost(filteredPost);
    return;
  }, [searchParams]);

  /*handle to change the url category*/
  const handleFilter = (newFilter: string) => {
    if (!categories.includes(newFilter)) {
      searchParams.append('category', newFilter);
      setSearchParams(searchParams);
    } else {
      searchParams.delete('category', newFilter);
      setSearchParams(searchParams);
    }
  };

  /*unique key filter of contents*/
  const filteredFilter = () => {
    const filtered: string[] = [];

    mockPosts.forEach((post) => {
      if (!filtered.includes(post.category)) {
        filtered.push(post.category);
      }
    });

    return filtered;
  };

  return (
    <div className='flex flex-col md:flex-row gap-4 p-4'>
      {/* Postlist container */}
      <div className='flex-1 md:max-w-[80%] order-2 md:order-1'>
        <Postlist post={categories ? post : mockPosts} />
      </div>

      {/* Filter container */}
      <div className='flex-1 relative order-1 md:order-2 md:max-w-[30%] '>
        <div className='mt-4 md:mt-20 md:fixed md:w-auto bg-white shadow rounded-lg p-4 max-h-[80vh] overflow-y-auto'>
          {/* Search */}
          <div className='mb-4'>
            <p className='text-gray-500 mb-2 font-semibold'>Search</p>
            <Search />
          </div>

          {/* Filter */}
          <div>
            <p className='text-gray-500 mb-2 font-semibold'>Filter</p>
            <ul className='flex flex-col gap-2 text-left'>
              {filteredFilter().map((cat) => {
                const isSelected = categories.includes(cat);
                return (
                  <li
                    key={cat}
                    className={`cursor-pointer px-3 py-1 rounded text-left ${
                      isSelected
                        ? 'bg-blue-100 font-bold text-blue-500'
                        : 'hover:bg-gray-100'
                    }`}
                    onClick={() => handleFilter(cat)}
                  >
                    {cat}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Postlistpage;
