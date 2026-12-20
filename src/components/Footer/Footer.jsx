import { Link as RouterLink } from "react-router-dom";

import './Footer.css'

const Footer = function () {
  return (
    <footer className="container footer">
      <div className="footer__content"><div className="footer__info">
        <p className="footer__logo">Matvej Povroznyk</p>
        <p className="footer__desc">
          Frontend developer. I build clean, user-friendly interfaces.
        </p>
      </div>
      <div className="footer__pages-container">
        <h3 className="footer__pages-title">Pages</h3>
        <ul className="footer__pages-list">
          <li className="footer__page-item">
            <RouterLink to="/home">Home</RouterLink>
          </li>
          <li className="footer__page-item">
            <RouterLink to="/blog">Blog</RouterLink>
          </li>
          <li className="footer__page-item">
            <RouterLink to="/roadmap">Roadmap</RouterLink>
          </li>
          <li className="footer__page-item">
            <RouterLink to="/achievements">Achievements</RouterLink>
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
        <a href="#header" className="footer__back-to-top">Back to top</a>
      </div>
    </footer>
  );
};

export default Footer;
