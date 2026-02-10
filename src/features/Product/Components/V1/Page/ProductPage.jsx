import React from 'react'
import SideBar from '../../../../Users/Components/v1/SideBar'
import ProductCard from '../ProductCard'


const productCatalog = [
  {
    id: 'pp-301',
    name: 'Motul 7100 10W40 4T Fully Synthetic (4L)',
    imageSrc:
      'https://images.pexels.com/photos/4489737/pexels-photo-4489737.jpeg?auto=compress&cs=tinysrgb&w=1200',
    originalPrice: 5299,
    discountPrice: 4699,
    rating: 4.8,
    reviewCount: 146,
    inStock: true,
    badges: ['Bestseller'],
  },
  {
    id: 'pp-302',
    name: 'NGK Iridium Spark Plug Pack (Set of 4)',
    imageSrc:
      'https://images.pexels.com/photos/5800554/pexels-photo-5800554.jpeg?auto=compress&cs=tinysrgb&w=1200',
    originalPrice: 2499,
    discountPrice: 1999,
    rating: 4.7,
    reviewCount: 92,
    inStock: true,
    badges: ['Hot pick'],
  },
  {
    id: 'pp-303',
    name: 'Bosch Premium Front Disc Rotor',
    imageSrc:
      'https://images.pexels.com/photos/5320529/pexels-photo-5320529.jpeg?auto=compress&cs=tinysrgb&w=1200',
    originalPrice: 8490,
    discountPrice: null,
    rating: 4.5,
    reviewCount: 34,
    inStock: false,
    badges: ['Waitlist'],
  },
  {
    id: 'pp-304',
    name: 'Pirelli Angel Scooter Tyre 120/70-12',
    imageSrc:
      'https://images.pexels.com/photos/745821/pexels-photo-745821.jpeg?auto=compress&cs=tinysrgb&w=1200',
    originalPrice: 6399,
    discountPrice: 5849,
    rating: 4.6,
    reviewCount: 58,
    inStock: true,
    badges: ['Fast ship'],
  },
  {
    id: 'pp-305',
    name: 'Yamaha Genuine Air Filter Kit',
    imageSrc:
      'https://images.pexels.com/photos/4488651/pexels-photo-4488651.jpeg?auto=compress&cs=tinysrgb&w=1200',
    originalPrice: 1899,
    discountPrice: 1499,
    rating: 4.8,
    reviewCount: 76,
    inStock: true,
    badges: ['OEM part'],
  },
  {
    id: 'pp-306',
    name: 'Castrol Power1 Ultimate 10W40 (1L) Pack of 6',
    imageSrc:
      'https://images.pexels.com/photos/1592260/pexels-photo-1592260.jpeg?auto=compress&cs=tinysrgb&w=1200',
    originalPrice: 5694,
    discountPrice: 4999,
    rating: 4.7,
    reviewCount: 121,
    inStock: true,
    badges: ['Bundle deal'],
  },
]


const ProductPage = () => {
  return (
    <div className='flex'>
        <SideBar />
        <div className="w-full lg:w-[70%]  mt-[3vh] p-6">
            <h1 className="text-2xl font-bold mb-8 ">Product Page</h1>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-12 md:gap-6 ">
                {productCatalog.map((product) => (
                    <ProductCard
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        imageSrc={product.imageSrc}
                        imageAlt={product.name}
                        originalPrice={product.originalPrice}
                        discountPrice={product.discountPrice}
                        rating={product.rating}
                        reviewCount={product.reviewCount}
                        inStock={product.inStock}
                        badges={product.badges}
                    />
                ))}
            </div>
        </div>
    </div>
  )
}

export default ProductPage