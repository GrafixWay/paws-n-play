import "./Hero.css";
import paws from "../assets/paws.svg";

export default function Hero({ children }) {
  return (
    <section className="hero">
      {children}
      <div className="hero__content">
        <h1 className="hero__title">
          Pawsitively Perfect: Where Every Pet's Dream Comes True!
        </h1>
        <p className="hero__text">
          Welcome to Paws n’ Play, the ultimate destination for pet lovers!
          Explore a world of tail-wagging joy and furry companionship with our
          wide range of products and services. From pampering essentials to
          playful toys, we're here to make every moment with your pet
          pawsitively perfect!"
        </p>
        <button className="hero__button">
          Shop Now <img className="hero__icon" src={paws} alt="" />
        </button>
      </div>
    </section>
  );
}
