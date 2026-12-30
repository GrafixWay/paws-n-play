import "./Services.css";
import ProductCard from "../ProductCard/ProductCard";
import { cards } from "./Elements";
export default function Services() {
  return (
    <div className="services">
      {cards.map((card) => (
        <ProductCard
          key={card.name}
          title={card.name}
          img={card.img}
          text="Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam. Donec pellentesque ut eget tempor egestas diam. Dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam. Donec pellentesque ut eget tempor egestas diam."
        />
      ))}
    </div>
  );
}
