import React, { useEffect, useState } from 'react';
import Products from '../Products';
import Flex from '../Flex';
import Container from '../Container';
import jackt from '/src/assets/jacket.png'
import axios from 'axios';
import Countdown from '../Countdown';

const Mainprodu = () => {



  let [show, setShow] = useState(false)
  
  const handelBtn = () => {
    setShow(!show)
  }

  
  

  return (
    <>
      <Container>
        <Countdown />
        <div className="mt-10">
          <div className="flex flex-wrap items-center space-x-4 mb-5">
            <div className="w-[25px] h-[40px] bg-[#DB4444] rounded-[5px]"></div>
            <h3 className="text-[16px] font-semibold text-[#DB4444]">
              This Month
            </h3>
          </div>
          <div className="flex flex-wrap justify-between items-center">
            <div className="">
              <h3 className="text-[36px] font-semibold leading-[48px]">
                Best Selling Products
              </h3>
            </div>
            <div
              className="bg-[#DB4444] py-[16px] px-[48px] rounded text-white cursor-pointer"
              onClick={handelBtn}
            >
              <h4>View All</h4>
            </div>
          </div>
        </div>
        <Flex className={' flex-wrap gap-6 justify-between mb-7'}>
          <div className="">
            <Products
              productImg={jackt}
              title={'The north coat'}
              price={`$260`}
            />
          </div>
          <div className="">
            <Products
              productImg={jackt}
              title={'The north coat'}
              price={`$260`}
            />
          </div>
          <div className="">
            <Products
              productImg={jackt}
              title={'The north coat'}
              price={`$260`}
            />
          </div>
          <div className="">
            <Products
              productImg={jackt}
              title={'The north coat'}
              price={`$260`}
            />
          </div>

          {show && (
            <>
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />{' '}
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />{' '}
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />{' '}
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />{' '}
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />{' '}
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />{' '}
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />{' '}
              <Products
                productImg={jackt}
                title={'The north coat'}
                price={`$260}`}
              />
            </>
          )}
        </Flex>
      </Container>
    </>
  );
};

export default Mainprodu;
