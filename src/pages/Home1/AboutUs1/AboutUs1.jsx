import React from 'react';
import { motion } from "framer-motion";
import styles from "./AboutUs1.module.scss";

const AboutUs1 = () => {

    const cards = [
        {
            title: "Logistics support",
            description: "We deliver reliable logistics services tailored to your needs, ensuring smooth, safe, and timely operations.",
            image: "https://i.postimg.cc/jqcv2yzV/home-aboutus1-images1.jpg",
        },
        {
            title: "Freight forwarding",
            description: "Our forwarding team connects global markets with fast, affordable shipping options designed for every business..",
            image: "https://i.postimg.cc/2yyWVLDm/home-aboutus1-images2.jpg",
        },
        {
            title: "Customs bokerage",
            description: "We simplify clearance at borders, providing professional support for all shipment types and customs needs.",
            image: "https://i.postimg.cc/XJ7GzBXF/home-aboutus1-images3.png",
        },
        {
            title: "Route preplanning",
            description: "Thorough trip evaluation ensures your cargo moves safely with efficiency, reducing risks and saving time.",
            image: "https://i.postimg.cc/4NhKqg48/home-aboutus1-images4.jpg",
        },
        {
            title: "Smart dispatching",
            description: "We assign the best available routes, ensuring your shipments are matched with optimal timing and safety.",
            image: "https://i.postimg.cc/pTTrZN1J/home-aboutus1-images5.png",
        },
        {
            title: "Shipment tracking",
            description: "Stay updated in real time with accurate shipment tracking tools that keep you fully informed and secure.",
            image: "https://i.postimg.cc/gr90mxcg/home-aboutus1-images6.png",
        }
    ];

    return (
        <motion.div
            className={styles.aboutus}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.aboutus__wrapper}>
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className={styles.hh1}
                >
                    Guidance you can trust
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className={styles.pp1}
                >
                    Our team ensures smooth logistics and clear support, helping
                    you succeed from planning to arrival.
                </motion.p>

                <div className={styles["aboutus__wrapper-item"]}>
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
                            <p className={styles.p}>{card.description}</p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </motion.div>
    );
};

export default AboutUs1;
