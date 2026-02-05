import React from 'react';
import Hero from './Hero';
import Products from './Products';

const Home = ({ products, addToCart }) => {
  return (
    <div>
      <Hero />
      <Products products={products} addToCart={addToCart} />
    </div>
  );
};

export default Home;
