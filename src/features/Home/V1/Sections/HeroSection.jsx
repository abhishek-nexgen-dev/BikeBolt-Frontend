import { ArrowRight, Search } from "lucide-react";
import { memo } from "react";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const heroHighlight = {
  label: "Bike Parts Wholesale",
  value: "Rana Automobiles",
};

const heroStat = {
  figure: "1.8K+",
  description: "genuine parts shipped monthly",
};



const HeroSection = () => {
  return (
    <>
      {/* */}

      <Swiper
        pagination={true}
        modules={[Pagination]}
        autoplay={true}
        loop={true}
        spaceBetween={10}
        className="mySwiper bg-gray-200 w-full rounded-lg shadow-lg h-[90vh] cursor-pointer"
      >
        <SwiperSlide className="h-full bg-red-600 w-full relative">
          <img
            alt="Warehouse with motorcycle parts"
            className="h-full w-full object-cover"
            src="https://auto.hindustantimes.com/cms-images/tvs_apache-rtx-300/images/exterior_tvs-apache-rtx-300_front-righ-view_930x620.jpeg"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/30 bg-opacity-50">
            <h1 className="text-4xl font-bold mb-4">Welcome to Rana Automobiles</h1>
            <p className="text-lg mb-6">{heroStat.figure} {heroStat.description}</p>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Shop Now
            </button>
          </div>
        </SwiperSlide>
        <SwiperSlide className="h-full bg-red-600 w-full relative">
          <img
            alt="Warehouse with motorcycle parts"
            className="h-full w-full object-cover"
            src="https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/40 bg-opacity-50">
            <h1 className="text-4xl font-bold mb-4">Bike Parts Wholesale</h1>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Explore Now
            </button>
          </div>
        </SwiperSlide>
        <SwiperSlide className="h-full bg-red-600 w-full relative">
          <img
            alt="Warehouse with motorcycle parts"
            className="h-full w-full object-cover"
            src="https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600"
          />{" "}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/40 bg-opacity-50">
            <h1 className="text-4xl font-bold mb-4">Genuine Parts Only</h1>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Get Started
            </button>
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default memo(HeroSection);
