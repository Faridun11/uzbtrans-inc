import React from 'react'
import { motion } from "framer-motion"
import styles from "./AboutUzb.module.scss"

const AboutUzb = () => {
    return (
        <div className={styles.aboutuzb}>
            <motion.div
                className={styles.aboutuzb__wrapper}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.2 }}
            >
                <h1>About UZB TRANS INC</h1>
                <br />
                <p>
                    UZB TRANS INC is a trusted leader in logistics and supply chain
                    management, dedicated to delivering reliable and efficient solutions
                    across USA and beyond. As a full-service logistics provider, we proudly
                    serve a diverse range of clients — from growing startups to established
                    enterprises — ensuring their goods move seamlessly from point A to
                    point B.
                </p>
                <br />
                <p>
                    Our services include warehousing, freight transportation, distribution,
                    fulfillment, and customized logistics solutions designed to meet the
                    unique needs of every customer. With a strong focus on innovation and
                    efficiency, we continuously invest in modern technologies and
                    infrastructure to provide top-tier logistics support.
                </p>
                <br />
                <p>
                    Founded with a clear mission to simplify and optimize supply chains,
                    UZB TRANS INC has grown steadily to become one of the most dependable
                    logistics companies in the region. Today, we operate multiple
                    facilities across key strategic locations, enabling us to provide fast,
                    secure, and cost-effective logistics solutions for both domestic and
                    international partners.
                </p>
            </motion.div>
        </div>
    )
}

export default AboutUzb
