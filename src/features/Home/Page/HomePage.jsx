import React from 'react'
import HeroSection from '../V1/Sections/HeroSection'
import PopularProducts from '../V1/Sections/PopularProduct'
import BrandSection from '../V1/Sections/BrandSection'
import { Cat } from 'lucide-react'
import CategoryGrid from '../V1/Sections/CategoryGrid'



let Product = [
  {
    Category_Title: "Bike Body Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Engine Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Electrical Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Suspension Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },

   {
    Category_Title: "Bike Body Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Engine Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Electrical Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Suspension Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
   

   {
    Category_Title: "Bike Body Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Engine Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Electrical Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    Category_Title: "Bike Suspension Parts",
    Category_Image: "https://images.pexels.com/photos/3806267/pexels-photo-3806267.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
   
   
]

export const HomePage = () => {
  return (
   <>
   <HeroSection />
   <BrandSection />
   {/* <PopularProducts /> */}
   

 
   <CategoryGrid Product={Product} Title={"Bike And Clutch"}/>

 <CategoryGrid Product={Product} Title={"Engine and Electronic"}/>

 <CategoryGrid Product={Product} Title={"Suspension and Brakes"}/>

   </>
  )
}
