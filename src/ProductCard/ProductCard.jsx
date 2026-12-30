import { useState } from "react";
import "./ProductCard.css";
import heart from "./heart.svg";

export default function ProductCard({ img, title, text, isProduct }) {
  const [count, setCount] = useState(1);
  return (
    <div className="card">
      <img
        className={
          isProduct ? "card__image" : "card__image card__image--services"
        }
        src={img}
        alt={title}
      />
      {/* {!isProduct && <p className="card__name">{title}</p>} */}
      <div
        className={
          isProduct ? "card__overlay" : "card__overlay card__overlay--services"
        }
      >
        {isProduct && (
          <div className="card__top">
            <p className="card__price">₦15,000.00</p>
            <button className="card__heart">
              <img className="card__icon" src={heart} alt="" />
            </button>
          </div>
        )}
        <div className="card__main">
          <p
            className={
              isProduct ? "card__title" : "card__title card__title--services"
            }
          >
            {title}
          </p>
          <p
            className={
              isProduct ? "card__text" : "card__text card__text--services"
            }
          >
            {text}
          </p>
        </div>
        {isProduct ? (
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
        ) : (
          <button
            className={
              isProduct ? "card__button" : "card__button card__button--services"
            }
          >
            Learn more
          </button>
        )}
      </div>
    </div>
  );
}
