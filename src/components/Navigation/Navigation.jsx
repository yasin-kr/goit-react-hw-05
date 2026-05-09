import { Link, NavLink } from "react-router-dom";
import { GoHome } from "react-icons/go";
import { RiMovie2Fill } from "react-icons/ri";
import css from "./Navigation.module.css";

const Navigation = () => {
  const getLinkClass = ({ isActive }) =>
    isActive ? `${css.link} ${css.active}` : css.link;

  return (
    <header className={css.header}>
      <Link to="/" className={css.logo} aria-label="Go to home page">
        <span className={css.logoMark} />
        <span>CineGlow</span>
      </Link>
      <nav className={css.nav}>
        <NavLink to="/" className={getLinkClass}>
          <GoHome />
          Home
        </NavLink>
        <NavLink to="/movies" className={getLinkClass}>
          <RiMovie2Fill />
          Movies
        </NavLink>
      </nav>
      <div className={css.spacer} />
    </header>
  );
};

export default Navigation;
