import "./Section.css";
import paws from "../assets/paws.svg";
export default function Section({ title, children, container, element }) {
  return (
    <section className="section" id={title.toLowerCase().replaceAll(" ", "-")}>
      <div className="section__name">
        <img className="section__icon" src={paws} alt="" />
        <h2 className="section__title">{title}</h2>
        {element}
      </div>
      {container ? (
        <div className="section__container">{children}</div>
      ) : (
        children
      )}
    </section>
  );
}
