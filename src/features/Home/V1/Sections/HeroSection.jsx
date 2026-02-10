import { ArrowRight } from "lucide-react";
import { memo } from "react";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const slides = [
  {
    image:
      "https://images.carandbike.com/cms/articles/2024/3/3212251/pol_tarres_altitude_record_andes_img_0711_b672a277e9.jpg",
    title: "Elevate Your",
    highlight: "Riding Experience",
    description:
      "Over 1.8k+ genuine parts shipped monthly. Precision engineered for performance and reliability across all major brands.",
  },
  {
    image:
      "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
    title: "Premium",
    highlight: "Bike Spare Parts",
    description:
      "Trusted wholesale supplier for durable, high-performance motorcycle components.",
  },
  {
    image:
      "https://acko-cms.ackoassets.com/Top_Reasons_to_Ride_a_Bike_1797bff06c.png",
    title: "Built for",
    highlight: "Every Ride",
    description:
      "Engineered parts designed to perform on city roads and mountain trails alike.",
  },
];

const HeroSection = () => {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4500, disableOnInteraction: false }}
      loop
      className="w-full h-[90vh]"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index} className="relative">
          {/* Background Image */}
          <img
            src={slide.image}
            alt="Bike hero"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="w-[90%] mx-auto  text-white">
              <span className="inline-block mb-3 px-3 py-1 rounded-full bg-red-600/90 text-xm font-semibold tracking-wide">
                PREMIUM SPARE PARTS
              </span>

              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-3xl">
                {slide.title}{" "}
                <span className="text-[#e11d48] italic">
                  {slide.highlight}
                </span>
              </h1>

              <p className="mt-4 text-gray-200 max-w-xl text-base md:text-lg">
                {slide.description}
              </p>

              {/* CTA */}
              <div className="mt-6 flex flex-wrap gap-4">
                <button className="bg-[#e11d48] hover:bg-red-700 text-white px-5 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 transition">
                  Shop Catalogue <ArrowRight size={16} />
                </button>

                <button className="bg-white/10 backdrop-blur hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition">
                  View Bulk Deals
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default memo(HeroSection);
