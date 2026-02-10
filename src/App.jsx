import { Route, Routes } from "react-router"
import { HomePage } from "./features/Home/Page/HomePage"
import UserTemplate from "./features/User/Template/UserTemplate"
import ProductPage from "./features/Product/Components/V1/Page/ProductPage"
import SingleProductPage from "./features/Product/Components/V1/Page/SingleProductPage"
import CartPage from "./features/Cart/Cartpage"


function App() {

  return (
    <Routes>
      <Route element={<UserTemplate />}>

      <Route path="/" element={<HomePage />} />

      <Route path="/product/category/:Name" element={<ProductPage />} />
      <Route path="/product/:id" element={<SingleProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      
      </Route>

    </Routes>
  )
}

export default App
