import React from 'react';
import Container from '../Container';
import Secondpro from '../Secondpro';
import frame1 from '/src/assets/frame1.png';
import frame2 from '/src/assets/frame2.png';
import frame3 from '/src/assets/frame3.png';
import frame4 from '/src/assets/frame4.png';

// ------------------------------- 
import Slider from 'react-slick';
import NextArrow from '../NextArrow';
import Privarrow from '../Privarrow';

// ================================ 

const Newproducts = () => {
   const settings = {
     infinite: true,
     speed: 500,
     slidesToShow: 4, // একসাথে ৪টা দেখাবে
     slidesToScroll: 1, // একসাথে ৪টা করে স্লাইড হবে
     rows: 2, // ২ রো
     slidesPerRow: 1, // প্রতিটি কলামে ১টা করে
     nextArrow: <NextArrow />,
     prevArrow: <Privarrow />,
   };

  return (
    <>
      <Container>
        <div className="">
          <div className="">
            <div className="mt-10">
              <div className="flex flex-wrap items-center space-x-4 mb-5">
                <div className="w-[25px] h-[40px] bg-[#DB4444] rounded-[5px]"></div>
                <h3 className="text-[16px] font-semibold text-[#DB4444]">
                  This Month
                </h3>
              </div>
              <div className="">
                <h3 className="text-[36px] font-semibold leading-[48px]">
                  Best Selling Products
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="slider-container">
          <Slider {...settings}>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame1}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame2}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame3}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />
            </div>
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>{' '}
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>{' '}
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>{' '}
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>{' '}
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>{' '}
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>{' '}
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>{' '}
            <div>
              <Secondpro
                productImg={frame4}
                title={'Breed Dry Dog Food'}
                price={'$100'}
              />{' '}
            </div>
          </Slider>
        </div>
      </Container>

     
    </>
  );
};

export default Newproducts;
