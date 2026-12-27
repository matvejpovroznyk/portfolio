import { Link as RouterLink } from "react-router-dom";

import "./Footer.css";

const Footer = function () {
  return (
    <footer className="container footer">
      <div className="footer__content">
        <hgroup>
          <p className="footer__logo">Matvej Povroznyk</p>
          <p className="footer__desc">
            Frontend developer. I build clean, user-friendly interfaces.
          </p>
        </hgroup>
        <div className="footer__pages-container">
          <h3 className="footer__pages-title">Pages</h3>
          <ul className="footer__pages-list">
            <li className="footer__page-item">
              <RouterLink to="/home" className="footer__page-route">Home</RouterLink>
            </li>
            <li className="footer__page-item">
              <RouterLink to="/blog" className="footer__page-route">Blog</RouterLink>
            </li>
            <li className="footer__page-item">
              <RouterLink to="/roadmap"className="footer__page-route">Roadmap</RouterLink>
            </li>
            <li className="footer__page-item">
              <RouterLink to="/achievements" className="footer__page-route">Achievements</RouterLink>
            </li>
          </ul>
        </div>
        <div className="footer__sections-container">
          <h3 className="footer__sections-title">Sections</h3>
          <ul className="footer__sections-list">
            <li className="footer__section-item">
              <RouterLink to="/home#about">About</RouterLink>
            </li>
            <li className="footer__section-item">
              <RouterLink to="/home#projects">Projects</RouterLink>
            </li>
            <li className="footer__section-item">
              <RouterLink to="/home#skills">Skills</RouterLink>
            </li>
            <li className="footer__section-item">
              <RouterLink to="/home#contacts">Contacts</RouterLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__footer">
        <p className="footer__copyright">© 2026 Matvej Povroznyk</p>
        <RouterLink to="#" className="footer__back-to-top" onClick={(e) => {
          e.preventDefault();
          document.getElementById("header")?.scrollIntoView({behavior: "smooth"})
        }}>
          Back to top
        </RouterLink>
      </div>
    </footer>
  );
};

export default Footer;
