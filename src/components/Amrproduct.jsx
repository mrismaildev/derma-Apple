import React from 'react'

const Amrproduct = ({ title, svgs }) => {
  return (
    <>
      <div className="rounded-2xl mx-2 border-2 border-[#D9D9D9] text-center pt-[24px] pb-[24px] hover:bg-[#DB4444] group">
        <div className="flex justify-center">{svgs}</div>
        <h3 className="pt-[10px]">{title}</h3>
      </div>
    </>
  );
};

export default Amrproduct