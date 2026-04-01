import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import ProductListingPage from "../../pages/ProductListingPage";
import CartPage from "../../pages/CartPage";

function Home() {
  return <h1>Welcome to homePage</h1>;
}

function ProductsList() {
  return <h1>Products page</h1>;
}

export default function AppRouter() {
  console.log("app-router");
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={
            <MainLayout>
              <ProductListingPage />
            </MainLayout>
          }
        />
        <Route
          path="/cart"
          element={
            <MainLayout>
              <CartPage />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
