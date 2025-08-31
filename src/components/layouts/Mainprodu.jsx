import React, { useState } from 'react';
import Products from '../Products';
import Flex from '../Flex';
import Container from '../Container';

const Mainprodu = () => {
  let [show, setShow] = useState(false)
  
  const handelBtn = () => {
    setShow(!show)
  }
  

  return (
    <>
      <Container>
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
            <div className="bg-[#DB4444] py-[16px] px-[48px] rounded text-white cursor-pointer" onClick={handelBtn}>
              <h4>View All</h4>
            </div>
          </div>
        </div>
        <Flex className={' flex-wrap justify-between'}>
          <Products />
          <Products />
          <Products />
          <Products />

          {show &&
            <>
            <Products />
            <Products />
            <Products />
            <Products />
            <Products />
            <Products />
            <Products />
            <Products />
          </>
          }

        </Flex>
      </Container>
    </>
  );
};

export default Mainprodu;
