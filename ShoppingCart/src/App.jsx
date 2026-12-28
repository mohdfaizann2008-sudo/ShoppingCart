import { useState } from "react";
import Map from "./Carts/Map";
import Navbar from "./Carts/Navbar";
import CartPage from "./Carts/CartPage";

const App = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (product) => {
    setCartItems((currentItems) => [...currentItems, product]);
  };

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        cartItems={cartItems}
        showFilters={page === "home"}
        onOpenCart={() => setPage("cart")}
      />
      {page === "cart" ? (
        <CartPage cartItems={cartItems} onContinueShopping={() => setPage("home")} />
      ) : (
        <Map
          search={search}
          category={category}
          sortOrder={sortOrder}
          onAddToCart={addToCart}
        />
      )}
    </>
  );
};
export default App;