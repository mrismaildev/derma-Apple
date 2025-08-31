import React from 'react';
import Container from '../Container';
import Flex from '../Flex';
import Image from '../Image';
import banNer from '/src/assets/frame.jpg';

// -------------------------------
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import NextArrow from '../NextArrow';
import Privarrow from '../Privarrow';




// -------------------------------

const Banner = () => {
   var settings = {
     dots: false,
     infinite: true,
     speed: 500,
     slidesToShow: 1,
     slidesToScroll: 1,
     nextArrow: <NextArrow />,
     prevArrow: <Privarrow />,
   };
 
  return (
    <>
      <div>
        <Container>
          <div className="flex relative">
            {/* বাম পাশ */}
            <div className="w-[241px] border-r border-r-[#D9D9D9]">
              <ul className="space-y-2 pt-8">
                <li>Woman’s Fashion</li>
                <li>Men’s Fashion</li>
                <li>Electronics</li>
                <li>Home & Lifestyle</li>
                <li>Medicine</li>
                <li>Sports & Outdoor</li>
                <li>Baby’s & Toys</li>
                <li>Groceries & Pets</li>
                <li>Health & Beauty</li>
              </ul>
            </div>

            {/* ডান পাশ */}
            <div className="w-[1000px] pl-27">
              <Slider {...settings}>
                   <div>
                    <div className="pt-8">
                      <Image imgSrc={banNer} />
                    </div>
                  </div>
                  <div>
                    <div className="pt-8">
                      <Image imgSrc={banNer} />
                    </div>
                  </div>
                  <div>
                    <div className="pt-8">
                      <Image imgSrc={banNer} />
                    </div>
                  </div>
                
              </Slider>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Banner;
