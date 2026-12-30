import "./Shop.css";
import { buttons, cards } from "./Elements";
import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

export default function Shop() {
  const isMobile = window.matchMedia("(max-width:920px)").matches;
  const startCount = isMobile ? 2 : 3;
  const [numCards, setNumCards] = useState(startCount);
  const [filter, setFilter] = useState("Random");
  const filteredCards = cards.filter(
    (card) => filter === "Random" || card.filter === filter,
  );

  return (
    <div className="shop">
      <div className="shop__header">
        <h3 className="shop__title">Featured Products</h3>
        <input className="shop__search" placeholder="Search" type="text" />
      </div>
      <div className="shop__filter">
        {buttons.map((button) => (
          <button
            onClick={() => {
              setFilter(button);
              setNumCards(startCount);
            }}
            className={
              button === filter
                ? "shop__button shop__button--active"
                : "shop__button"
            }
            key={button}
          >
            {button}
          </button>
        ))}
      </div>
      <div className="shop__cards">
        {filteredCards.slice(0, numCards).map((card) => (
          <ProductCard
            key={card.name}
            title={card.name}
            img={card.img}
            text="Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam."
            isProduct
          />
        ))}
      </div>
      {filteredCards.length > numCards && (
        <a
          onClick={(e) => {
            setNumCards((prev) => prev + 3);
            e.preventDefault();
          }}
          href="#"
          className="shop__more"
        >
          View More {">>>"}
        </a>
      )}
    </div>
  );
}
