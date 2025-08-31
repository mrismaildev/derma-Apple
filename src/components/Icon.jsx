import React from 'react';


const Icon = ({ icons, className }) => {
  return (
    <>
      <div className="flex justify-end">
        <div
          className={`w-[34px] h-[34px] bg-white flex justify-center items-center text-2xl rounded-full`}
        >
          {icons}
        </div>
      </div>
    </>
  );
};

export default Icon;
