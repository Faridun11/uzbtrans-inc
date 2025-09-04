import React from 'react';
import { motion } from "framer-motion";
import styles from "./AboutFleet.module.scss";

const AboutUs1 = () => {

    const cards = [
        {
            image: "https://i.postimg.cc/SsHhB8DZ/aboutus-aboutfleet-img1.jpg",
        },
        {
            image: "https://i.postimg.cc/fbLQk5P2/aboutus-aboutfleet-img2.jpg",
        },
        {
            image: "https://i.postimg.cc/fy7r80FS/aboutus-aboutfleet-img3.jpg",
        },
        {
            image: "https://i.postimg.cc/MGyVMbjB/aboutus-aboutfleet-img4.jpg",
        }
    ];

    return (
        <motion.div
            className={styles.aboutfleet}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.aboutfleet__wrapper}>
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className={styles.hh1}
                >
                    Our Fleets
                </motion.h1>

                <div className={styles["aboutfleet__wrapper-item"]}>
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            className={styles.item1}
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                delay: index * 0.15,
                                duration: 0.6,
                                ease: "easeOut"
                            }}
                        >
                            <div
                                className={styles.img}
                                style={{ backgroundImage: `url(${card.image})` }}
                            ></div>
                            <h1 className={styles.h1}>{card.title}</h1>
                        </motion.div>
                    ))}
                </div>

            </div>
        </motion.div>
    );
};

export default AboutUs1;
