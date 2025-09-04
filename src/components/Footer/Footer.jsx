import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./Footer.module.scss";

const containerVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut",
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Footer() {
    return (
        <motion.footer
            className={styles.footer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
            <motion.div className={styles.container} variants={containerVariants}>
                <motion.div className={styles.logo} variants={itemVariants}>
                    <NavLink to="/" className={styles.img}>
                        <div className={styles.img}></div>
                    </NavLink>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <h3 className={styles.title}>Pages</h3>
                    <ul>
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/aboutus">About us</NavLink></li>
                        <li><NavLink to="/driver">Driver</NavLink></li>
                        <li><NavLink to="/freightquote">Freight quote</NavLink></li>
                        <li><NavLink to="/contactus">Contact us</NavLink></li>
                    </ul>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <h3 className={styles.title}>Address street</h3>
                    <p>15850 New Ave, Suite 102,<br />Lemont, IL 60439</p>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <h3 className={styles.title}>Contact us</h3>
                    <ul>
                        <li>
                            <a href="tel:+17086166266"><i className="fas fa-phone"></i> +1 708 616 6266</a>
                        </li>
                        <li>
                            <a href="tel:+16308801220"><i className="fas fa-phone"></i> +1 630 880 1220</a>
                        </li>
                        <li>
                            <a href="mailto:info@uzbtransinc.com"><i className="fas fa-envelope"></i> info@uzbtransinc.com</a>
                        </li>
                    </ul>
                    <div className={styles.social}>
                        <a href="https://www.instagram.com/uzbtrans/" target="_blank" rel="noreferrer"><i className="fa-brands fa-square-instagram"></i></a>
                        <a href="https://t.me/uzbtransinc_safety" target="_blank" rel="noreferrer"><i className="fab fa-telegram"></i></a>
                        <a href="https://www.facebook.com/share/1ByjYNcokg/?mibextid=wwXIfr" target="_blank" rel="noreferrer"><i className="fa-brands fa-square-facebook"></i></a>
                    </div>
                </motion.div>
            </motion.div>

            <motion.div className={styles.bottom} variants={itemVariants}>
                © 2025 UZB - TRANS INC | Developed by{" "}
                <a className={styles.dev} href="https://t.me/Web_Faridun" target="_blank" rel="noreferrer">FaridunDev</a>
            </motion.div>
        </motion.footer>
    );
}
