import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Servise.module.scss';

const Servise = () => {
    return (
        <motion.section
            className={styles.servise}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.servise__wrapper}>

                <motion.div
                    className={styles.text}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <h1>FREIGHT QUOTE - SIMPLE & TRANSPARENT</h1>
                    <p>
                        Plan your shipments with confidence. Our quick and accurate Freight Quote tool gives you instant pricing tailored to your load — no hidden fees, no delays.
                    </p>
                    <p>
                        At UZB TRANS INC, more than 97% of our loads are delivered on time and safely, ensuring your cargo reaches its destination with reliability and care.
                    </p>
                    <NavLink to="/freightquote">
                        <button>Read More</button>
                    </NavLink>
                </motion.div>

                <motion.div
                    className={styles.img}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    <div className={styles.log}></div>
                </motion.div>

            </div>
        </motion.section>
    );
};

export default Servise;
