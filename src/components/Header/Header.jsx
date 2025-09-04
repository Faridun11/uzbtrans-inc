import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.scss';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = ({ animationType = 'fade' }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <motion.header
            className={styles.header}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <div className={styles.header__wrapper}>
                <ul>
                    <li>
                        <NavLink to="/" onClick={closeMenu}>
                            {/* <div className={styles.logo}></div> */}
                            <img src="https://i.postimg.cc/kMv46MXB/uzb-trans-inc-img-1.png" className={styles.logo} alt="" />
                        </NavLink>
                    </li>
                </ul>

                <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
                    <ul>
                        <li>
                            <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : '')} onClick={closeMenu}>
                                home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/aboutus" className={({ isActive }) => (isActive ? styles.active : '')} onClick={closeMenu}>
                                About Us
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/driver" className={({ isActive }) => (isActive ? styles.active : '')} onClick={closeMenu}>
                                Driver
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/freightquote" className={({ isActive }) => (isActive ? styles.active : '')} onClick={closeMenu}>
                                Freight Quote
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/contactus" className={({ isActive }) => (isActive ? styles.active : '')} onClick={closeMenu}>
                                Contact Us
                            </NavLink>
                        </li>
                    </ul>

                    <ul className={styles.socialIcons}>
                        <li>
                            <a href="https://www.facebook.com/share/1ByjYNcokg/?mibextid=wwXIfr" className={styles.aaa} target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-square-facebook"></i>
                            </a>
                        </li>
                        <li>
                            <a href="https://www.instagram.com/uzbtrans/" className={styles.aa} target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-square-instagram"></i>
                            </a>
                        </li>
                        <li>
                            <a href="tel:+17086166266" className={styles.a}>
                                <i className="fa-solid fa-phone"></i> Call
                            </a>
                        </li>
                    </ul>
                </nav>

                <button className={styles.menuToggle} onClick={toggleMenu}>
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </motion.header>
    );
};

export default Header;
