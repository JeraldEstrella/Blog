import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [entered, setEntered] = useState('');

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const params = new URLSearchParams(searchParams);
      params.set('search', entered);
      setSearchParams(params);
    }
  };

  return (
    <div className='flex justify-center py-2 flex-shrink-1'>
      <input
        type='text'
        placeholder='Search...'
        onKeyDown={handleSearch}
        onChange={(e) => setEntered(e.target.value)}
        className='px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
      />
    </div>
  );
};

export default Search;
