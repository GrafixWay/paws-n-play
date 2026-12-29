import { useState } from "react";
import "./ProductCard.css";
import heart from "./heart.svg";

export default function ProductCard({ img, title }) {
  const [count, setCount] = useState(1);
  return (
    <div className="card">
      <img className="card__image" src={img} alt={title} />
      <div className="card--hover">
        <div className="card__top">
          <p className="card__price">₦15,000.00</p>
          <button className="card__heart">
            <img className="card__icon" src={heart} alt="" />
          </button>
        </div>
        <div className="card__main">
          <p className="card__title">{title}</p>
          <p className="card__text">
            Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut
            eget tempor egestas diam.
          </p>
        </div>
        <div className="card__buttons">
          <div className="card__button">
            <button onClick={() => setCount((prev) => prev + 1)}>+</button>
            <p className="card__quantity">{count}</p>
            <button
              onClick={() => setCount((prev) => prev - 1)}
              disabled={count <= 1}
            >
              -
            </button>
          </div>
          <button className="card__button">Add to cart</button>
        </div>
      </div>
    </div>
  );
}
