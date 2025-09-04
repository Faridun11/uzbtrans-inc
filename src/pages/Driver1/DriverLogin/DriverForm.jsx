import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from "framer-motion";
import styles from "./DriverForm.module.scss";

const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut",
            staggerChildren: 0.15
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const DriverForm = () => {
    const [form, setForm] = useState({
        name: "",
        city: "",
        email: "",
        phone: "",
        message: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const BOT_TOKEN = "8400588280:AAFKFINYDDneWmxDNPpY6C8M136cmpqteOY";
    const CHAT_ID = "-1002783507962";

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "phone") {
            let cleaned = value.replace(/[^\d+]/g, "");

            if (cleaned.startsWith("+")) {
                cleaned = "+" + cleaned.slice(1).replace(/\+/g, "");
            } else {
                cleaned = cleaned.replace(/\+/g, "");
            }

            setForm({ ...form, phone: cleaned });
        } else {
            setForm({ ...form, [name]: value });
        }

        setError("");
    };

    const validateForm = () => {
        if (!form.name.trim() || !form.city.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) {
            alert("❌ Please fill in all fields!");
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            alert("❌ Please enter a valid email address!");
            return false;
        }
        if (form.phone.length < 8) {
            alert("❌ Please enter a valid phone number!");
            return false;
        }
        return true;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        setLoading(true);
        const { name, city, email, phone, message } = form;

        const text = `
📩 <b>New message from the Driver!</b>

👤 Name: ${name}
🌆 City: ${city}
📧 Email: ${email}
📱 Phone: ${phone}
💬 Message: ${message}
        `;

        try {
            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: text,
                    parse_mode: "HTML"
                })
            });

            alert("✅ Message sent to Telegram!");
            setForm({ name: "", city: "", email: "", phone: "", message: "" });
        } catch (error) {
            console.error("Error:", error);
            alert("❌ Error while sending message!");
        } finally {
            setLoading(false);
        }
    };

    const isDisabled = !Object.values(form).every(val => val.trim() !== "");

    return (
        <motion.div
            className={styles.driverform}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
            <motion.div className={styles.driverform__wrapper} variants={containerVariants}>

                <motion.div className={styles.text} variants={containerVariants}>
                    <motion.h1 variants={itemVariants}>Drive with Us</motion.h1>

                    {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

                    <motion.input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        variants={itemVariants}
                    />
                    <motion.input
                        type="text"
                        name="city"
                        placeholder="City / State"
                        value={form.city}
                        onChange={handleChange}
                        variants={itemVariants}
                    />
                    <motion.input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        variants={itemVariants}
                    />
                    <motion.input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        onFocus={() => {
                            if (!form.phone.startsWith("+")) {
                                setForm({ ...form, phone: "+" + form.phone });
                            }
                        }}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        variants={itemVariants}
                    />
                    <motion.textarea
                        name="message"
                        placeholder="Your Message"
                        value={form.message}
                        onChange={handleChange}
                        variants={itemVariants}
                    ></motion.textarea>

                    <motion.div className={styles.btn} variants={itemVariants}>
                        <NavLink
                            to="https://intelliapp.driverapponline.com/c/uzbtransinc?uri_b=ia_uzbtransinc_587299374"
                            target='blank'
                        >
                            <motion.button className={styles.btn1} variants={itemVariants}>
                                Full Application
                            </motion.button>
                        </NavLink>
                        <motion.button
                            className={styles.btn2}
                            onClick={handleSubmit}
                            disabled={isDisabled || loading}
                            style={{
                                opacity: (isDisabled || loading) ? 0.6 : 1,
                                cursor: (isDisabled || loading) ? "not-allowed" : "pointer"
                            }}
                            variants={itemVariants}
                        >
                            {"Send Message"}
                        </motion.button>
                    </motion.div>
                </motion.div>

                <motion.div className={styles.img} variants={itemVariants}>
                    <img
                        src="https://i.postimg.cc/dQnXZG8g/driver-driverform-img1.jpg"
                        alt="Drive with us"
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default DriverForm;
