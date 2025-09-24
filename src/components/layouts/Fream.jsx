import React from 'react'
import Container from '../Container';
import Countdown from '../Countdown';

const Fream = () => {
  return (
    <>
      <div className="">
        <Container>
          <div className="bg-[url('/src/assets/frame.png')] py-[69px] px-[56px] bg-no-repeat bg-cover bg-center">
            <div className="w-[433px] space-y-9">
              <h4 className="text-[#00FF66] font-semibold leading-[20px]">
                Categories
              </h4>
              <h3 className="text-5xl font-semibold leading-[60px] text-white">
                Enhance Your Music Experience
              </h3>
              <Countdown />
              <button className="py-4 px-12 text-white bg-[#00FF66]">
                Buy Now!
              </button>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

export default Fream