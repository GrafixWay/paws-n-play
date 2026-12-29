import "./App.css";
import Header from "./Header/Header";
import Hero from "./Hero/Hero";
import Section from "./Section/Section";
import Shop from "./Shop/Shop";
import search from "./Shop/assets/search.svg";

export default function App() {
  return (
    <div className="app">
      <Hero>
        <Header />
      </Hero>
      <Section
        title="Shop"
        container
        element={
          <button aria-label="Поиск" className="section__element">
            <img src={search} alt="" />
          </button>
        }
      >
        <Shop />
      </Section>
      <Section title="Services">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
        voluptate deserunt ea, nam, praesentium non, cumque beatae nisi amet id
        ad? Earum voluptatem ab saepe a ut magni ullam possimus.
      </Section>
    </div>
  );
}
