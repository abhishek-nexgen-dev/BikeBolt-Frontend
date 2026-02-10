import { Zap } from 'lucide-react'
import { ShoppingCart } from 'lucide-react'
import { Star } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Thumbs } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/thumbs'

const productDetails = {
  id: 'sp-401',
  name: 'Brembo Evo Pro Brake Kit',
  brand: 'Brembo',
  description:
    'Engineered for high-volume service centres, this complete brake upgrade delivers sharper bite, cooler fade performance, and OEM-backed reliability across premium scooters and commuter motorcycles.',
  imageSrc:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJEXmjD_QSkHzbXrPIKiCuuu0hUSFE1fGfOw&s',
  imageAlt: 'Premium motorcycle brake components arranged on a neutral surface',
  price: 12500,
  discountPrice: 10990,
  rating: 4.9,
  reviewCount: 214,
  availability: 'Ready to ship in 24H',
  packSize: '8 scooter kits',
  warranty: '12 months OEM backed',
  compatibility: 'Honda, Yamaha, Suzuki, TVS premium scooters'
}

const highlights = [
  'Includes dual ceramic pads, vented rotor set, and braided steel lines',
  'Precision matched for Honda, Yamaha, Suzuki, and TVS platforms',
  'Dyno-tested for 28% shorter braking distance under load',
  'WhatsApp onboarding support with installation torque sheets'
]

const serviceAssurances = [
  {
    title: 'Bulk ready',
    description:
      'Dispatch up to 60 kits per order with pallet tracking and insurance.'
  },
  {
    title: 'Warranty',
    description:
      '12-month OEM-backed warranty honoured across authorised service partners.'
  },
  {
    title: 'Support',
    description:
      'Priority hotline for installation queries and friction compound tuning.'
  }
]

const quickFacts = [
  { label: 'Pack size', value: productDetails.packSize },
  { label: 'Warranty', value: productDetails.warranty },
  { label: 'Compatibility', value: productDetails.compatibility }
]

const SingleProductPage = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null)
  const images = Array(4).fill(productDetails.imageSrc)

  const handleAddToCart = useCallback(() => {
    console.info(`Add to cart requested for product: ${productDetails.id}`)
  }, [])

  const discountPercent = Math.round(
    ((productDetails.price - productDetails.discountPrice) /
      productDetails.price) *
      100
  )

  return (
    <main className='bg-linear-to-b from-gray-100 via-white to-gray-100 py-8 md:py-16 flex justify-center'>
      <div className='w-full max-w-[95%] bg-white flex flex-col md:flex-row min-h-screen'>
        <div className='Product_Images w-full md:w-[45%] flex flex-col md:flex-row border-b md:border-b-0 md:border-r border-gray-300'>
          <div className='thumbnails w-full md:w-[15%] flex flex-row md:flex-col px-4 py-4 md:py-6 space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto md:overflow-x-visible'>
            {Array(4)
              .fill()
              .map((_, index) => (
                <img
                  key={index}
                  src={productDetails.imageSrc}
                  alt={productDetails.imageAlt}
                  className='w-20 h-20 rounded object-contain md:object-cover cursor-pointer border flex-shrink-0'
                />
              ))}
          </div>
          <div className='main-image w-full md:w-[85%] p-4 md:p-8 flex flex-col gap-2 h-auto md:h-1/2'>
            <img
              src={productDetails.imageSrc}
              alt={productDetails.imageAlt}
              className='w-full rounded-lg shadow-md object-cover'
            />

            {/* Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 mt-6'>
              <button
                onClick={handleAddToCart}
                className='bg-[#ff9f00] text-white px-6 py-3 rounded flex items-center justify-center gap-2 font-semibold hover:bg-[#e68900] transition-colors flex-1'
              >
                <ShoppingCart size={20} /> Add to Cart
              </button>
              <button className='bg-[#fb641b] text-white px-6 py-3 rounded flex items-center justify-center gap-2 font-semibold hover:bg-[#e55a0f] transition-colors flex-1'>
                <Zap size={20} /> Buy Now
              </button>
            </div>
          </div>
        </div>

        <div className='Product_Details_Sec w-full md:w-[55%] h-full overflow-y-auto p-4 md:p-8'>
          {/* Brand */}
          <p className='text-base md:text-lg text-gray-600 mb-2'>{productDetails.brand}</p>

          {/* Product Title */}
          <h1 className='text-2xl md:text-3xl font-bold mb-4'>{productDetails.name}</h1>

          {/* Description */}
          <div className='mb-6'>
            <p className='text-gray-700 text-sm md:text-base'>{productDetails.description}</p>
          </div>

          {/* Rating */}
          <div className='flex items-center mb-4'>
            <div className='flex'>
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 md:w-5 md:h-5 ${
                    i < Math.floor(productDetails.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className='ml-2 text-gray-600 text-sm md:text-base'>{productDetails.rating}</span>
            <span className='ml-1 text-gray-500 text-sm md:text-base'>
              ({productDetails.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className='mb-4'>
            <div className='flex items-center gap-2 mb-2 flex-wrap'>
              <span className='text-xl md:text-2xl font-bold text-gray-900'>
                ₹{productDetails.discountPrice.toLocaleString()}
              </span>
              <span className='text-base md:text-lg text-gray-500 line-through'>
                ₹{productDetails.price.toLocaleString()}
              </span>
              <span className='text-base md:text-lg text-green-600 font-semibold'>
                {discountPercent}% off
              </span>
            </div>
          </div>

          {/* Availability */}
          <p className='text-green-600 mb-4 text-sm md:text-base'>{productDetails.availability}</p>

          {/* Highlights */}
          <div className='mb-6'>
            <h3 className='text-lg font-semibold mb-2'>Highlights</h3>
            <ul className='list-disc list-inside text-gray-700 space-y-1 text-sm md:text-base'>
              {highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </div>

          {/* Quick Facts */}
          <div className='mb-6'>
            <h3 className='text-lg font-semibold mb-2'>Quick Facts</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
              {quickFacts.map((fact, index) => (
                <div key={index} className='flex justify-between'>
                  <span className='font-medium text-sm md:text-base'>{fact.label}:</span>
                  <span className='text-sm md:text-base'>{fact.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Service Assurances */}
          <div className='mb-6'>
            <h3 className='text-lg font-semibold mb-2'>Service Assurances</h3>
            <div className='space-y-3'>
              {serviceAssurances.map((assurance, index) => (
                <div key={index} className='border rounded p-3'>
                  <h4 className='font-medium text-sm md:text-base'>{assurance.title}</h4>
                  <p className='text-xs md:text-sm text-gray-600'>
                    {assurance.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default SingleProductPage
