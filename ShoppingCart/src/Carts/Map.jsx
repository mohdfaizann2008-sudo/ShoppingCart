import "./Cards.css"
import ProductProp from "./ProductProps";
import Cart from "../Json/Cart.json"

const Map = (props) => {

    const filteredProducts = Cart.filter((curElem) => {
        const categoryMatches = {
            All: true,
            Electronics: curElem.category === "Electronics",
            Watch: curElem.category === "Watches",
            Shoes: curElem.category === "Footwear",
            Shirt: curElem.name.toLowerCase().includes("shirt"),
        }[props.category];
        const searchMatches = curElem.name.toLowerCase().includes(props.search.toLowerCase());

        return categoryMatches && searchMatches;
    });
    const sortedProducts = [...filteredProducts].sort((first, second) => {
        if (props.sortOrder === "price-asc") {
            return first.price - second.price;
        }
        if (props.sortOrder === "price-desc") {
            return second.price - first.price;
        }
        return 0;
    });

    return (
        <ul>
            {
                sortedProducts.map((curElem) =>
                    <ProductProp
                        key={curElem.id}
                        curElem={curElem}
                        onAddToCart={props.onAddToCart}
                    />
                )
            }
        </ul>
    )
}
export default Map;