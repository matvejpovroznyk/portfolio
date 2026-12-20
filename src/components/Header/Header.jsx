import { Link as RouterLink } from 'react-router-dom';
import menuIcon from '../../assets/menu-icon.svg'

import './Header.css'

const Header = function () {
    return (
        <header className="container header" id="header">
            <p className="header__logo">Matvej Povroznyk</p>
            <ul className="header__nav">
                <li className="header__nav-item">
                    <RouterLink to="/home">Home</RouterLink>
                </li>
                <li className="header__nav-item">
                    <RouterLink to="/blog">Blog</RouterLink>
                </li>
                <li className="header__nav-item">
                    <RouterLink to="/roadmap">Roadmap</RouterLink>
                </li>
                <li className="header__nav-item">
                    <RouterLink to="/achievements">Achievements</RouterLink>
                </li>
                <li className="header__nav-item">Sections</li>
            </ul>
            <div className="header__actions">
                <button className="header__settings-btn action action--settings">Settings</button>
                <button className="header__mobile-btn action action--mobile-menu">
                    <img src={menuIcon} alt="Mobile Menu Icon" />
                </button>
            </div>
        </header>
    )
}

export default Header;
