import React from 'react';
import './Categories.css';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Organic Fruits',
      image: 'https://placeimg.com/400/300/fruit/1',
      icon: 'fa-apple',
      description: 'Fresh and seasonal organic fruits'
    },
    {
      id: 2,
      name: 'Fresh Vegetables',
      image: 'https://placeimg.com/400/300/veg/1',
      icon: 'fa-leaf',
      description: 'Farm-fresh organic vegetables'
    },
    {
      id: 3,
      name: 'Dairy & Eggs',
      image: 'https://placeimg.com/400/300/dairy/1',
      icon: 'fa-cutlery',
      description: 'Organic milk, cheese, and eggs'
    },
    {
      id: 4,
      name: 'Meat & Seafood',
      image: 'https://placeimg.com/400/300/meat/1',
      icon: 'fa-cutlery',
      description: 'Ethically sourced organic meat & seafood'
    },
    {
      id: 5,
      name: 'Baked Goods',
      image: 'https://placeimg.com/400/300/bread/1',
      icon: 'fa-birthday-cake',
      description: 'Freshly baked organic breads and pastries'
    },
    {
      id: 6,
      name: 'Pantry Staples',
      image: 'https://placeimg.com/400/300/pantry/1',
      icon: 'fa-cube',
      description: 'Organic grains, pasta, and cooking essentials'
    }
  ];

  return (
    <div className="categories-container container">
      <h2>Shop by Category</h2>
      <div className="categories-grid">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <div className="category-image-wrapper">
              <img src={category.image} alt={category.name} />
              <div className="category-icon">
                <i className={`fa ${category.icon}`}></i>
              </div>
            </div>
            <div className="category-info">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;

