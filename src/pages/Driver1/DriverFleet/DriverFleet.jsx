import React, { useState } from 'react';
import { motion } from "framer-motion";
import styles from "./DriverFleet.module.scss";

const AboutUs1 = () => {

    const cards = [
        {
            title: "NAIMJON NORBOEV",
            ptext: "“I have been working as an Owner Operator with UZB TRANS INC since 2018. The company provides excellent support — from truck financing to 24/7 safety, fleet, and dispatcher services. I am proud to be part of UZB TRANS INC.”",
            image: "https://i.postimg.cc/CLzxv3VN/NAIMJON-NORBOEV.jpg",
        },
        {
            title: "IVAN DE LA CRUZ",
            ptext: "“I have worked for many companies before, but I have never met a boss and a team like this.I feel truly happy to be part of UZB TRANS INC — here, I found not just a workplace but a family.The company always provides me with new and reliable trucks, and they make sure drivers are supported in every situation.I am proud to drive here and plan to stay with this team for the long run.”",
            image: "https://i.postimg.cc/BZ8vNW3C/IVAN-DE-LA-CRUZ.jpg",
        },
        {
            title: "LONG NGUYEN",
            ptext: "“My name is Long Nguyen. Since joining UZB TRANS INC, I have found real professionalism and respect. The company always provides good equipment, fair treatment, and great support for drivers. I especially want to thank Kevin — he is always there to help me whenever I need it. Working here makes me feel confident and proud every single day.”",
            image: "https://i.postimg.cc/kXvPvw2c/LONG-NGUYEN.jpg",
        },
    ];

    return (
        <motion.div
            className={styles.driverfleet}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.driverfleet__wrapper}>
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className={styles.hh1}
                >
                    Driver Reviews
                </motion.h1>

                <div className={styles["driverfleet__wrapper-item"]}>
                    {cards.map((card, index) => (
                        <ReadMoreCard key={index} card={card} index={index} />
                    ))}
                </div>

            </div>
        </motion.div>
    );
};

const ReadMoreCard = ({ card, index }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <motion.div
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
            <h2 className={styles.h1}>{card.title}</h2>
            <p className={styles.p}>
                {expanded ? card.ptext : card.ptext.slice(0, 105) + "..."}
            </p>
            <button
                className={styles.readMoreBtn}
                onClick={() => setExpanded(!expanded)}
            >
                {expanded ? "Show less" : "Read more"}
            </button>
        </motion.div>
    );
};

export default AboutUs1;
