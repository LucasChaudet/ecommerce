import type { Product } from "../api";
import ProductCard from "./ProductCard";

interface Props {
    products: Product[];
    getAvailable: (product: Product) => number;
    addToCart: (product: Product) => void;
}

export default function ProductList({ products, getAvailable, addToCart }: Props) {
    const productCards = products.map(product => <ProductCard key={product.id} product={product} available={getAvailable(product)} addToCart={addToCart} />);
    
    return <div className="product-list">{productCards}</div>;
}