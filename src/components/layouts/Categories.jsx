import React from 'react';
import Container from '../Container';
import Flex from '../Flex';
import Amrproduct from '../Amrproduct';
// ----------------------------------
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import Leftarrow from '../Leftarrow';
import Rightarrow from '../Rightarrow';


// ----------------------------------

const Categories = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    nextArrow: <Leftarrow />,
    prevArrow: <Rightarrow />,
  };
  
  return (
    <>
      <div className="relative">
        <Container>
          <div className="mb-7">
            <div className="flex flex-wrap items-center space-x-4 mb-5">
              <div className="w-[25px] h-[40px] bg-[#DB4444] rounded-[5px]"></div>
              <h3 className="text-[16px] font-semibold text-[#DB4444]">
                Categories
              </h3>
            </div>
            <h3 className='text-[36px] font-semibold leading-[48px]'>Browse By Category</h3>
          </div>
          <Slider {...settings}>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
            <div>
              <Amrproduct
                svgs={
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_12017_430)">
                      <path
                        d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M25.6666 7H31.1354"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M28 44.0052V44.0305"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15.1666"
                        y1="39.8333"
                        x2="40.8333"
                        y2="39.8333"
                        className="stroke-black group-hover:stroke-white"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_12017_430">
                        <rect width="56" height="56" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                }
                title={'Phone'}
              />
            </div>
          </Slider>
        </Container>
      </div>
    </>
  );
};

export default Categories;

<svg
  width="56"
  height="56"
  viewBox="0 0 56 56"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <g clipPath="url(#clip0_12017_430)">
    <path
      d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z"
      className="stroke-black group-hover:stroke-white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M25.6666 7H31.1354"
      className="stroke-black group-hover:stroke-white"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M28 44.0052V44.0305"
      className="stroke-black group-hover:stroke-white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="15.1666"
      y1="39.8333"
      x2="40.8333"
      y2="39.8333"
      className="stroke-black group-hover:stroke-white"
      strokeWidth="2"
    />
  </g>
  <defs>
    <clipPath id="clip0_12017_430">
      <rect width="56" height="56" fill="white" />
    </clipPath>
  </defs>
</svg>;
