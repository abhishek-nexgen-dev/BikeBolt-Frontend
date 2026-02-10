import { Route, Routes } from "react-router"
import { HomePage } from "./features/Home/Page/HomePage"
import UserTemplate from "./features/User/Template/UserTemplate"
import ProductPage from "./features/Product/Components/V1/Page/ProductPage"
import SingleProductPage from "./features/Product/Components/V1/Page/SingleProductPage"
import CartPage from "./features/Cart/Cartpage"
import Login from "./features/Auth/v1/Pages/Login"


function App() {

  return (
    <Routes>
      <Route element={<UserTemplate />}>

      <Route path="/" element={<HomePage />} />

      <Route path="/product/category/:Name" element={<ProductPage />} />
      <Route path="/product/:id" element={<SingleProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route  path="/login" element={<Login />} />
      
      </Route>

    </Routes>
  )
}

export default App
