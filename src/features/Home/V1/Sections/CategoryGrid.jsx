import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import React, { useRef } from "react";

const CategoryGrid = ({ Product = [] }) => {
  const scrollRef = useRef(null);



  const scrollLeft = () => {
    console.log("Scrolling left" ,  scrollRef.current);
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full flex justify-center items-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 relative">
      <div className="w-[95%] bg-white shadow-2xl rounded-3xl p-6 md:p-10 border border-gray-200">
        {/* Title */}
        <div className="w-full flex justify-between items-center mb-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Bike Body Parts
            </h2>
            <p className="text-gray-600 mt-2 text-base md:text-lg font-medium">
              Explore premium bike body components for your ride
            </p>
           
          </div>


           <button className="mt-4 bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-6 py-3 rounded-full font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
              View All Categories <ArrowRight size={18} />
            </button>

        </div>


        <button onClick={scrollLeft} className="hover:scale-110 transition-transform duration-200 absolute left-4 mt-[10vh] bg-amber-500 p-3 rounded-full shadow-lg transition-colors duration-200 z-[30]">
              <ChevronLeft size={28} />
        </button>


         <button onClick={scrollRight} className="hover:scale-110 transition-transform duration-200 absolute right-4  mt-[10vh] bg-amber-500 p-3 rounded-full shadow-lg transition-colors duration-200">
              <ChevronRight size={28} />
            </button>



   
        <div
          ref={scrollRef}
          className="flex overflow-x-auto scrollbar-hide gap-5 pb-4 relative"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
        


        
          {Product.map((item, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer min-w-[250px] md:min-w-[300px] transform hover:-translate-y-2 "
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={item.Category_Image}
                  alt={item.Category_Title}
                  className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Badge */}
                {Product.isPremium && (
                  <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  Premium
                </div>
                )}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                <h3 className="text-white text-lg md:text-xl font-bold text-center mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.Category_Title}
                </h3>
                <button className="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors duration-200 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  Explore <ArrowRight size={16} className="inline ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-center mt-6 gap-4">
          <button className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
            View All <ArrowRight size={16} />
          </button>
          <button onClick={scrollLeft} className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-colors duration-200">
            <ChevronLeft size={20} />
          </button>
          <button onClick={scrollRight} className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-colors duration-200">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;
