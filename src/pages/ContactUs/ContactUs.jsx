import React from 'react';
import { motion } from 'framer-motion';
import ContactUs2 from './../ContactUs1/ContactUs2/ContactUs2';
import SEO from './../../components/SEO/SEO';
import styles from "./ContactUs.module.scss";

const ContactUs = () => {
    return (
        <>
            <SEO
                title="CONTACT US | UZB TRANS INC"
                description="Get in touch with UZB TRANS INC for questions about our logistics services, freight support, or shipments across the USA."
                keywords="Contact Us, logistics support, freight services, USA transport."
                image="https://i.postimg.cc/BnGMhgfh/contact-img1.jpg"
                url="https://www.uzbtransinc.com/contactus"
            />

            <motion.div
                className={styles.contact}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                <motion.div
                    className={styles.contact__wrapper}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                >
                    <h2>Contact Us</h2>
                    <h1>Let’s get in touch today</h1>
                    <p>
                        Have questions about our services or need shipment support? Reach out
                        to our team anytime — we’re here to provide quick assistance and
                        reliable solutions.
                    </p>
                </motion.div>
            </motion.div>

            <ContactUs2 />
        </>
    );
};

export default ContactUs;
