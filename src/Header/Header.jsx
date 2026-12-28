import "./Header.css";
import paws from "../assets/paws.svg";
import { useState } from "react";

const navItems = ["Shop", "Services", "About Us", "Blog", "Contact"];
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="header">
      <div className="header__logo">
        <img className="header__icon" src={paws} alt="" />
        <p className="header__name">Paws n’ Play</p>
      </div>
      <nav className={isOpen ? "header__nav header__nav--open" : "header__nav"}>
        {navItems.map((navItem) => (
          <a
            onClick={() => setIsOpen(false)}
            key={navItem}
            className="header__link"
            href={`#${navItem.toLocaleLowerCase().replaceAll(" ", "-")}`}
          >
            {navItem}
          </a>
        ))}
        <button onClick={() => setIsOpen(false)} className="header__button">
          Get Started
        </button>
      </nav>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          isOpen ? "header__burger header__burger--open" : "header__burger"
        }
        aria-label="Open menu"
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
