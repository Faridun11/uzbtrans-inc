import React from 'react';
import { motion } from 'framer-motion';
import AboutUzb from './AboutUzb/AboutUzb';
import SEO from './../../components/SEO/SEO';
import AboutFleet from "./AboutFleet/AboutFleet";
import styles from './AboutUs.module.scss';

const AboutUs = () => {
    return (
        <>
            <SEO
                title="ABOUT US | UZB TRANS INC"
                description="Learn more about UZB TRANS INC, our mission, team, and logistics services in the USA."
                keywords="About Us, logistics company, USA transport, freight services"
                image="https://i.postimg.cc/VLrwW7s3/aboutus-img1.png"
                url="https://www.uzbtransinc.com/aboutus"
            />

            <motion.div
                className={styles.aboutus}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                <motion.div
                    className={styles.aboutus__wrapper}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                >
                    <h2>About Us</h2>
                    <h1>Reliable logistics built on trust</h1>
                    <p>
                        With more than 8 years of experience, we provide safe, dependable, and sustainable transportation solutions. Our mission is to move your business forward with efficiency and care.
                    </p>
                </motion.div>
            </motion.div>

            <AboutUzb />
            <AboutFleet />
        </>
    );
};

export default AboutUs;
