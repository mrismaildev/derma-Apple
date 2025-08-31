import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../Image';
import logo from '/src/assets/logo1.png';
import Container from '../Container';
import { IoSearch } from 'react-icons/io5';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';

const Header = () => {
  return (
    <>
      <div className="bg-white py-7 border-b border-b-[#D9D9D9]">
        <Container>
          <div className="flex items-center justify-between">
            <div className="">
              <Image imgSrc={logo} />
            </div>
            <div>
              <ul className="flex space-x-12">
                <Link to={'/'}>
                  <li className="relative before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-[2px] before:bg-black before:transition-all before:duration-300 hover:before:w-full">
                    Home
                  </li>
                </Link>
                <Link to={'/contact'}>
                  <li className="relative before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-[2px] before:bg-black before:transition-all before:duration-300 hover:before:w-full">
                    Contact
                  </li>
                </Link>
                <Link to={'/about'}>
                  <li className="relative before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-[2px] before:bg-black before:transition-all before:duration-300 hover:before:w-full">
                    About
                  </li>
                </Link>
                <Link to={'/signup'}>
                  <li className="relative before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-[2px] before:bg-black before:transition-all before:duration-300 hover:before:w-full">
                    Sign Up
                  </li>
                </Link>
              </ul>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center border border-gray-300 rounded-md transition-all duration-300">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="flex-1 outline-none bg-[#F5F5F5] text-gray-700 px-4 "
                />
                <IoSearch className="text-gray-500 hover:text-blue-500 cursor-pointer transition-colors duration-300" />
              </div>

              <FaHeart className="text-xl" />
              <FaShoppingCart className="text-xl" />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Header;
