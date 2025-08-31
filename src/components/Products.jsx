import React from 'react'
import Image from './Image'
import jacket from '/src/assets/jacket.png'
import Container from './Container'
import Icon from './Icon'
import { IoMdHeartEmpty } from 'react-icons/io';
import { SlEye } from 'react-icons/sl';
import { FaStar } from 'react-icons/fa';
import Flex from './Flex'


const Products = () => {
  return (
    <>
      <div className="mt-14">
        <Container>
    
       
         
              <div className=" relative gap-y-1 pt-3 pr-4 w-[270px] h-[250px]  bg-[#F5F5F5]">
                <div className=" absolute right-0">
                  <Icon icons={<IoMdHeartEmpty />} />
                  <Icon icons={<SlEye />} />
                </div>
                <div className="flex h-full justify-center items-center">
                  <Image className={''} imgSrc={jacket} />
                </div>
              </div>
              <div className="">
                <h4 className="text-16 font-semibold">The north coat</h4>
                <div className=" space-x-2 text-xl">
                  <span className="text-[#DB4444] ">$260</span>
                  <del className="">$360</del>
                </div>
                <div className="flex items-center gap-x-1.5">
                  <FaStar className="text-[#FFAD33] text-xl" />
                  <FaStar className="text-[#FFAD33] text-xl" />
                  <FaStar className="text-[#FFAD33] text-xl" />
                  <FaStar className="text-[#FFAD33] text-xl" />
                  <FaStar className="text-[#FFAD33] text-xl" />
                  <h4 className="pl-3">(65)</h4>
                </div>
              </div>
       
      
        </Container>
      </div>
    </>
  );
}

export default Products