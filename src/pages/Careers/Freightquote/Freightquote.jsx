import React, { useRef } from 'react';
import { motion, useInView } from "framer-motion";
import styles from "./Freightquote.module.scss";

const Freightquote = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <motion.div
            className={styles.free}
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            <div className={styles.free__wrapper}>
                <motion.div className={styles.img} variants={itemVariants}>
                    <div className={styles.free}></div>
                </motion.div>

                <motion.div className={styles.text} variants={itemVariants}>
                    <h1>What sets UZB TRANS INC apart</h1>
                    <p>On-Time Delivery: We guarantee on-time delivery for every shipment, ensuring your freight arrives as scheduled</p>
                    <p>Comprehensive Insurance Coverage: We offer A+ Insurance Coverage with a $250,000 Cargo Protection Limit for peace of mind</p>
                    <p>Expertise with High-Value Loads: Our highly skilled team drivers are experienced in handling time-critical and high-value shipments, ensuring secure and efficient transportation</p>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Freightquote;
