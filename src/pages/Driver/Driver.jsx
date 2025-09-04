import React from 'react';
import { motion } from 'framer-motion';
import DriverForm from './../Driver1/DriverLogin/DriverForm';
import DriverQuseon from "./../Driver1/DriverQuseon/DriverQuseon";
import DriverFleet from './../Driver1/DriverFleet/DriverFleet';
import SEO from './../../components/SEO/SEO';
import styles from './Driver.module.scss';

const Driver = () => {
    return (
        <>
            <SEO
                title="DRIVER SERVICES | UZB TRANS INC"
                description="Join UZB TRANS INC as a professional driver or learn about our driver services across the USA."
                keywords="Driver Services, logistics drivers, USA trucking, careers"
                image="https://i.postimg.cc/zvs7nDp2/home-servise-img2.jpg"
                url="https://www.uzbtransinc.com/driver"
            />

            <motion.div
                className={styles.driver}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                <motion.div
                    className={styles.driver__wrapper}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                >
                    <h2>Careers at UZB Trans Inc</h2>
                    <h1>Drive with a company that values you</h1>
                    <p>
                        At UZB TRANS INC, drivers come first. We offer steady miles,
                        competitive pay, and a supportive team that treats you like family.
                        Whether you’re an owner-operator or a company driver, you’ll find
                        the opportunities and respect you deserve.
                    </p>
                </motion.div>
            </motion.div>

            <DriverForm />
            <DriverQuseon />
            <DriverFleet />
        </>
    );
};

export default Driver;
