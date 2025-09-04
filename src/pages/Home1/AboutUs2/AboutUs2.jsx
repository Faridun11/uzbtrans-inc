import React from 'react'
import { motion } from "framer-motion"
import { NavLink } from 'react-router-dom'
import styles from "./AboutUs2.module.scss"

const AboutUs2 = () => {
    return (
        <motion.div
            className={styles.aboutus}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.aboutus__wrapper}>
                <motion.div
                    className={styles["aboutus__wrapper-text"]}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                >
                    <h1>ABOUT - UZB TRANS INC</h1>
                    <p>
                        Founded in 2017, UZB TRANS INC is a trusted leader in logistics and supply chain management. We specialize in delivering reliable and efficient solutions across the USA and beyond. With a modern fleet and a dedicated team, we ensure that goods move seamlessly from point A to point B.
                    </p>
                    <NavLink to="/aboutus"><button>Read More</button></NavLink>
                </motion.div>

                <motion.div
                    className={styles["aboutus__wrapper-img"]}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                />
            </div>
        </motion.div>
    )
}

export default AboutUs2
