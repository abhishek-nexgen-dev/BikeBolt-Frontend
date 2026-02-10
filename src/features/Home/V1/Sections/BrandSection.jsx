import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { Link } from "react-router";
import { memo } from "react";

gsap.registerPlugin(useGSAP);

const BrandLogo = [
  { id: 1, imgSrc: "https://i.pinimg.com/736x/22/fa/19/22fa19ff13dc151410142bdea885073b.jpg", link: "/brand/1" },
  { id: 2, imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsAeTKEXwur8jWaPn3SWb9bcX9p2sG2kPw2w&s", link: "/brand/2" },
  { id: 3, imgSrc: "https://static.vecteezy.com/system/resources/previews/020/336/393/non_2x/tvs-logo-tvs-icon-transparent-png-free-vector.jpg", link: "/brand/3" },
  { id: 4, imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-gkEpg5YClVWhf9IjTDJ-RjS6Jrqrdwg0-w&s", link: "/brand/4" },
  { id: 5, imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrpmsWWRcbcrqhT5iE8Ft59cpaPnl77clk2w&s", link: "/brand/5" },
  { id: 6, imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkwCOpArwUyPe9sWOE1e2YE6eyrhAy9Nb6yQ&s", link: "/brand/6" },
];

const BrandSection = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.to(".brand-track", {
      xPercent: -50,
      duration: 24,
      ease: "linear",
      repeat: -1,
    });
  }, []);

  return (
    <section className="w-full bg-[#f7f9fb] py-16 sm:py-20 overflow-hidden">
      {/* Header */}
      <div className="w-full px-[2vw] sm:px-6 mb-10 sm:mb-14 text-center sm:text-left flex justify-between items-center flex-col sm:flex-row gap-6">
       <div className="flex flex-col">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900">
          Trusted by Leading Brands
        </h2>
        <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto sm:mx-0">
          Partnering with brands that value quality, trust, and long-term collaboration.
        </p>
       </div>
       <div className="Btn">
        <Link
          to="/brands"
          className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-blue-700 transition"
        >
          Explore All Brands
        </Link>
       </div>
      </div>

      {/* Marquee */}
      <div
        ref={containerRef}
        className="relative w-full h-[180px] sm:h-[200px] md:h-[220px] overflow-hidden"
      >
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-[18%] sm:w-[20%]
                        bg-gradient-to-r from-[#f7f9fb] to-transparent z-20" />

        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[18%] sm:w-[20%]
                        bg-gradient-to-l from-[#f7f9fb] to-transparent z-20" />

        <div className="absolute inset-0 flex items-center">
          <div className="brand-track flex w-max gap-6 sm:gap-10 md:gap-12 px-6 sm:px-10">
            {[...BrandLogo, ...BrandLogo].map((logo, index) => (
              <Link
                key={index}
                to={logo.link}
                className="group relative flex items-center justify-center
                           w-[120px] h-[120px]
                           sm:w-[140px] sm:h-[140px]
                           md:w-[160px] md:h-[160px]
                           rounded-xl sm:rounded-2xl
                           bg-white/70 backdrop-blur-sm
                           shadow-sm hover:shadow-lg
                           transition-all duration-300
                           hover:scale-[1.04]"
              >
                <img
                  src={logo.imgSrc}
                  alt="Brand logo"
                  className="max-h-[60px] sm:max-h-[70px] md:max-h-[80px]
                             max-w-[100px] sm:max-w-[110px] md:max-w-[120px]
                             object-contain
                       
                             transition duration-300"
                />

                {/* Subtle hover outline */}
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl
                                opacity-0 group-hover:opacity-100
                                ring-1 ring-black/5 transition" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(BrandSection);
