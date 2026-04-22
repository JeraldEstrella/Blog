import { useState } from 'react';
import { Link } from 'react-router-dom';
import { navigationLinks } from '../../config/navlLinks';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className='flex w-full h-16 md:h-20 items-center justify-between'>
      <div className='flex items-center flex-col'>
        <img src='/logo.png' alt='logo' width={32} height={32} />
        <span>Logo</span>
      </div>

      {/* Desktop menu */}
      <div className='hidden md:flex items-center gap-8 xl:gap-12 font-medium'>
        {navigationLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className='flex items-center gap-2'
          >
            {link.icon && <link.icon size={20} />}
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mobile menu */}
      <div className='md:hidden transition-all duration-300 ease-in-out z-50'>
        <button
          type='button'
          aria-label='Open menu'
          onClick={() => setOpen((prev) => !prev)}
          className='text-xl font-medium'
        >
          {open ? 'X' : '☰'}
        </button>

        <div
          className={`${
            open ? 'flex opacity-100' : 'hidden opacity-0'
          } absolute left-0 top-16 flex-col gap-8 bg-[#e6e6ff] shadow-lg p-8 w-full h-screen md:hidden items-center transition-all duration-300`}
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className='flex items-center gap-2'
            >
              {link.icon && <link.icon size={20} />}
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
