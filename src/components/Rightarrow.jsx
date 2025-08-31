import React from 'react'
import { CiCircleChevLeft } from 'react-icons/ci';

const Rightarrow = (props) => {
  const { onClick } = props;
  return (
    <>
      <div
        className={
          'absolute -top-8 right-9 -translate-y-1/2 text-4xl text-red-400 z-10'
        }
        onClick={onClick}
      >
      
        <CiCircleChevLeft />
      </div>
    </>
  );
};

export default Rightarrow