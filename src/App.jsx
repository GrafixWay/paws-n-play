import "./App.css";
import Header from "./Header/Header";
import Hero from "./Hero/Hero";
import Section from "./Section/Section";
import Services from "./Services/Services";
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
      <Section title="Services" container>
        <Services />
      </Section>
    </div>
  );
}
