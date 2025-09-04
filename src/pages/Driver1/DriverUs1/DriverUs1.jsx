import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './DriverUs.module.scss';

const DriverUs1 = () => {
    return (
        <motion.section
            className={styles.driver}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.driver__wrapper}>
                <motion.div
                    className={styles.img}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <img src="https://i.postimg.cc/CKc4csmq/home-driverus1-img1.jpg" alt="Drive for Uzb trans inc. At UZB TRANS INC, drivers always come first. We offer competitive pay, steady miles, and a supportive team that treats you like family. Whether you re an owner operator or a company driver, you ll find the respect, opportunities, and resources to move your career forward." className={styles.truck} />
                </motion.div>

                <motion.div
                    className={styles.text}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    <h1>Drive for Uzb trans inc</h1>
                    <p>
                        At UZB TRANS INC, drivers always come first. We offer competitive
                        pay, steady miles, and a supportive team that treats you like family.
                        Whether you re an owner operator or a company driver, you ll find
                        the respect, opportunities, and resources to move your career
                        forward.
                    </p>
                    <NavLink to="/driver">
                        <button>Read More</button>
                    </NavLink>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default DriverUs1;
