import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import React, { useRef } from "react";
import { Link } from "react-router";

const CategoryGrid = ({ Product = [], Title }) => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full flex justify-center mt-[4vh] bg-[#f3f4f6] relative">
      <div className="w-[95%]   rounded-3xl  p-6 md:p-10 ">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {Title || "Bike & Clutch Assembly"}
            </h2>
            <p className="text-gray-500 mt-2 text-base">
              Smooth transmission for ultimate control.
            </p>
          </div>

          <Link
            to={`/product/category/${Title}`}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {/* Slider Controls */}
        <button
          onClick={scrollLeft}
          className="absolute left-4 top-[55%] z-20 bg-white p-3 rounded-full shadow-md hover:scale-110 transition"
        >
          <ChevronLeft size={26} />
        </button>

        <button
          onClick={scrollRight}
          className="absolute right-4 top-[55%] z-20 bg-white p-3 rounded-full shadow-md hover:scale-110 transition"
        >
          <ChevronRight size={26} />
        </button>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {Product.map((item, index) => (
            <Link
              to={`/product/category/${item.Category_Title}`}
              key={index}
              className="min-w-[260px] md:min-w-[300px] bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition cursor-pointer"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={item.Category_Image}
                  alt={item.Category_Title}
                  className="w-full h-52 object-cover rounded-t-2xl"
                />

                {item.isPremium && (
                  <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Star size={12} fill="currentColor" />
                    Premium
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.Category_Title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {item.Category_Description || "High quality bike component"}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CategoryGrid;
