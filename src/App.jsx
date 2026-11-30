import React from 'react';
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';
import './App.css';

const GOODS_DATA = [
  {
    id: 1,
    title: 'Яблуко Голден',
    price: 35,
    image: 'images/яблуко голден.jpg',
  },
  {
    id: 2,
    title: 'Груша Конференція',
    price: 65,
    image: 'images/груша конференція.webp',
  },
  {
    id: 3,
    title: 'Виноград Кишмиш',
    price: 110,
    image: 'images/Виноград Кишмиш.webp',
  },
  {
    id: 4,
    title: 'Персик інжирний',
    price: 95,
    image: 'images/Персик інжирний.webp',
  },
  {
    id: 5,
    title: 'Апельсин',
    price: 70,
    image: 'images/Апельсин.jpg',
  },
  {
    id: 6,
    title: 'Банан',
    price: 60,
    image: 'images/Банан.jpg', 
  },
];

function App() {
  return (
    <div>
      {/* Завдання 1 */}
      <Header />
      <Content />
      <Image />

      <hr style={{ margin: '40px 0' }} />

      {/* Завдання 2 */}
      <section>
        <h2>Галерея товарів</h2>
        <div className="goods-grid">
          {GOODS_DATA.map((item) => (
            <GoodsCard
              key={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;