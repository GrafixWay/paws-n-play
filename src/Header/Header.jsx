import "./Header.css";
import paws from "../assets/paws.svg";
import menu from "./menu.svg";

export default function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <img className="header__icon" src={paws} alt="" />
        <p className="header__name">Paws n’ Play</p>
      </div>
      <nav className="header__nav">
        <a href="#" className="header__link">
          Shop
        </a>
        <a href="#" className="header__link">
          Services
        </a>
        <a href="#" className="header__link">
          About Us
        </a>
        <a href="#" className="header__link">
          Blog
        </a>
        <a href="#" className="header__link">
          Contact
        </a>
      </nav>
      <button className="header__button">Get Started</button>
      <button className="header__burger" aria-label="Open menu">
        <img src={menu} alt="" />
      </button>
    </header>
  );
}
