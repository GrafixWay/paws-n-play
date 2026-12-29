import "./Header.css";
import paws from "../assets/paws.svg";
import menu from "./menu.svg";
import { useState } from "react";

const navItems = [
  { name: "Shop", menu: true },
  { name: "Services", menu: true },
  { name: "About Us", menu: false },
  { name: "Blog", menu: false },
  { name: "Contact", menu: false },
];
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
            key={navItem.name}
            className="header__link"
            href={`#${navItem.name.toLowerCase().replaceAll(" ", "-")}`}
          >
            {navItem.name}
            {navItem.menu && <img src={menu} alt="" />}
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
