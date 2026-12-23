import { useEffect, useState } from 'react';
import './App.css'
import { getCollection, type CartProduct, type Category, type Product } from './api';
import ProductList from './components/ProductList';
import ProductFilters from './components/ProductFilters';
import Cart from './components/Cart';

function loadCart(): CartProduct[] {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) as CartProduct[] : [];
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartProduct[]>(loadCart);

  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [total, setTotal] = useState(0);
  const [next, setNext] = useState<string>();
  const [loading, setLoading] = useState(false);

  const visibleProducts = products.filter(product => category === '' || product.category['@id'] === category);
  if (sort === 'asc') {
    visibleProducts.sort((a, b) => a.price - b.price);
  }
  if (sort === 'desc') {
    visibleProducts.sort((a, b) => b.price - a.price);
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.cartQty, 0);

  function getAvailable(product: Product) {
    const p = products.find(item => item.id === product.id) ?? product;
    const cartProduct = cartItems.find(item => item.id === product.id);
    return Math.max(0, p.quantity - (cartProduct ? cartProduct.cartQty : 0));
  }

  function addToCart(product: Product) {
    const p = cartItems.find(item => item.id === product.id);
    if (p) {
      setCartItems(prevItems => prevItems.map(item => item.id === product.id ? { ...item, cartQty: item.cartQty + 1 } : item));
    } else {
      setCartItems(prevItems => [...prevItems, { ...product, cartQty: 1 }]);
    }
  }

  function removeFromCart(product: CartProduct) {
    if (product.cartQty > 1) {
      setCartItems(prevItems => prevItems.map(item => item.id === product.id ? { ...item, cartQty: item.cartQty - 1 } : item));
    } else {
      setCartItems(prevItems => prevItems.filter(item => item.id !== product.id));
    }
  }

  function clearCart() {
    setCartItems([]);
  }

  async function loadMore() {
    if (next) {
      setLoading(true);
      const page = await getCollection<Product>(next);
      setProducts(prevProducts => [...prevProducts, ...page.items]);
      setNext(page.next);
      setLoading(false);
    }
  }

  useEffect(() => {
    const fetchProducts = async () => {
      const page = await getCollection<Product>('/products');
      setProducts(page.items);
      setTotal(page.total);
      setNext(page.next);
    };

    const fetchCategories = async () => {
      const page = await getCollection<Category>('/categories');
      setCategories(page.items);
    };

    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <>
      <header className="header">
        <h1 className="header__title">Ecommerce - Cart ({cartCount})</h1>
      </header>
      <main className="main">
        <div>
          <ProductFilters categories={categories} category={category} setCategory={setCategory} sort={sort} setSort={setSort} count={visibleProducts.length} />
          <ProductList products={visibleProducts} getAvailable={getAvailable} addToCart={addToCart} />
          <p>{products.length} of {total} products loaded</p>
          {next && <button onClick={loadMore} disabled={loading}>{loading ? 'Loading…' : 'Load more'}</button>}
        </div>
        <Cart products={cartItems} getAvailable={getAvailable} addToCart={addToCart} removeFromCart={removeFromCart} clearCart={clearCart} />
      </main>
    </>
  )
}

export default App
