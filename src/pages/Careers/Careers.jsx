import React from 'react';
import { motion } from 'framer-motion';
import Freightquote from './../Careers/Freightquote/Freightquote';
import ContactUs1 from './../ContactUs1/ContactUs1/ContactUs1';
import SEO from './../../components/SEO/SEO';
import styles from "./Careers.module.scss";

const Careers = () => {
    return (
        <>
            <SEO
                title="FREIGHT QUOTE | UZB TRANS INC"
                description="Get a fast and reliable Freight Quote from UZB TRANS INC for all your logistics needs across the USA."
                keywords="Freight Quote, logistics pricing, USA transport, shipping cost."
                image="https://i.postimg.cc/yxbX71wY/fright-quote-img1.jpg"
                url="https://www.uzbtransinc.com/freightquote"
            />

            <motion.div
                className={styles.careers}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                <motion.div
                    className={styles.careers__wrapper}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                >
                    <h2>Freight Quote</h2>
                    <h1>Get your shipping cost instantly</h1>
                    <p>
                        Request a quick and accurate freight quote tailored to your shipment needs.
                        With transparent pricing and reliable service, we make it easy to plan
                        your deliveries with confidence.
                    </p>
                </motion.div>
            </motion.div>

            <br /><br /><br />
            <Freightquote />
            <br />
            <ContactUs1 />
        </>
    );
};

export default Careers;
