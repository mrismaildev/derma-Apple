import React from 'react'
import { CiCircleChevRight } from 'react-icons/ci';

const Leftarrow = (props) => {
  const { onClick } = props;
  return (
    <>
      <div
        className={
          'cursor-pointer absolute -top-8 right-0 -translate-y-1/2 text-4xl transform text-black'
        }
        onClick={onClick}
      >
        <CiCircleChevRight />
      </div>
    </>
  );
};

export default Leftarrow