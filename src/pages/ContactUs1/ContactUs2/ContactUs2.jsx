import React, { useState } from 'react';
import { motion } from "framer-motion";
import styles from './ContactUs.module.scss';

const ContactUs2 = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        city: "",
        phone: "",
        email: "",
        company: "",
        website: "",
        industry: "",
        message: ""
    });

    const [error, setError] = useState("");

    const BOT_TOKEN = "8400588280:AAFKFINYDDneWmxDNPpY6C8M136cmpqteOY";
    const CHAT_ID = "-1002783507962";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError("");
    };

    const handleSubmit = async () => {
        const allFilled = Object.values(formData).every(value => value.trim() !== "");
        if (!allFilled) {
            setError("❌ Please fill out all fields!");
            return;
        }

        const text = `
📩 *New message from the Contact Us!*  

👤 Name: ${formData.firstName} ${formData.lastName}  
🏙️ City: ${formData.city}  
📞 Phone: ${formData.phone}  
📧 Email: ${formData.email}  
🏢 Company: ${formData.company}  
🌐 Website: ${formData.website}  
🏭 Industry: ${formData.industry}  
💬 Message: ${formData.message}
        `;

        try {
            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: text,
                    parse_mode: "Markdown"
                })
            });

            alert("✅ Message sent to Telegram!");
            setFormData({
                firstName: "",
                lastName: "",
                city: "",
                phone: "",
                email: "",
                company: "",
                website: "",
                industry: "",
                message: ""
            });
        } catch (error) {
            alert("❌ Error while sending message!");
            console.error(error);
        }
    };

    const inputVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const isDisabled = !Object.values(formData).every(val => val.trim() !== "");

    return (
        <div className={styles.contact}>
            <div className={styles.contact__wrapper}>
                <motion.div
                    className={styles.aloqa}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className={styles.img}></div>
                    <h1>Already shipping with us?</h1>
                    <p>
                        If you are a UZB TRANS INC customer and need assistance with booking or tracking a shipment, billing questions and more, please log in to your UZB TRANS INC account for further assistance.
                    </p>

                    <a href="tel:+17086166266"><i className="fa-solid fa-phone"></i> +1 708 616 6266</a>
                    <a href="tel:+16308801220"><i className="fa-solid fa-phone"></i> +1 630 880 1220</a>
                    <a href="mailto:info@uzbtransinc.com"><i className="fa-solid fa-envelope"></i> info@uzbtransinc.com</a>
                </motion.div>

                <div className={styles.login}>
                    <motion.h1 className={styles.h1}>How can we help you today?</motion.h1>
                    <motion.p className={styles.p}>
                        Whether you need a freight quote, an in-depth consultation or have a question about a recent shipment, we’re here to help. Contact us by submitting the form below.
                    </motion.p>

                    {error && <p style={{ color: "red", fontSize: "16px" }}>{error}</p>}

                    <div className={styles.input}>
                        {[
                            { name: "firstName", placeholder: "First name" },
                            { name: "city", placeholder: "City / state" },
                            { name: "phone", placeholder: "Phone number" },
                            { name: "website", placeholder: "Company website (URL)" },
                            { name: "lastName", placeholder: "Last name" },
                            { name: "email", placeholder: "Email address" },
                            { name: "company", placeholder: "Company name" },
                            { name: "industry", placeholder: "Select industry" }
                        ].map((input, i) => (
                            <motion.input
                                key={input.name}
                                type="text"
                                name={input.name}
                                value={formData[input.name]}
                                onChange={handleChange}
                                placeholder={input.placeholder}
                                variants={inputVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                required
                            />
                        ))}
                    </div>

                    <motion.textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder='Message us'
                        variants={inputVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: 0.9 }}
                        required
                    />

                    <motion.button
                        onClick={handleSubmit}
                        disabled={isDisabled}
                        style={{ opacity: isDisabled ? 0.5 : 1, cursor: isDisabled ? "not-allowed" : "pointer" }}
                    >
                        Send message
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default ContactUs2;
