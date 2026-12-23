import type { CartProduct, Product } from "../api";
import CartItem from "./CartItem";

interface Props {
    products: CartProduct[];
    getAvailable: (product: Product) => number;
    addToCart: (product: CartProduct) => void;
    removeFromCart: (product: CartProduct) => void;
    clearCart: () => void;
}

export default function Cart({ products, getAvailable, addToCart, removeFromCart, clearCart }: Props) {
    const items = products.map(product => <CartItem key={product.id} product={product} available={getAvailable(product)} addToCart={addToCart} removeFromCart={removeFromCart} />);
    const total = products.reduce((sum, product) => sum + Number(product.price) * product.cartQty, 0);
    return (
        <div className="cart">
            <h2 className="cart__title">Cart</h2>
            {items}
            {products.length > 0 && <button onClick={clearCart}>Clear cart</button>}
            <p className="cart__total">
                {products.length > 0 ? `Total: ${total.toFixed(2)}€` : 'Your cart is empty'}
            </p>
        </div>
    )
}