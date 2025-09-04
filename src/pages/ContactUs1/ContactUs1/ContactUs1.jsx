import React, { useState } from "react";
import { motion } from "framer-motion";
import styles from "./ContactUs1.module.scss";

const fadeInUp = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
    viewport: { once: true, amount: 0.3 }
};

const ContactUs1 = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        equipment: "",
        trailerType: "",
        commodity: "",
        weight: "",
        description: "",
        pickupZip: "",
        pickupDate: "",
        deliveryZip: "",
        deliveryDate: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validateForm = () => {
        for (let key in formData) {
            if (!formData[key].trim()) {
                alert("❌ Please fill out all fields!");
                return false;
            }
        }
        if (!isValidEmail(formData.email)) {
            alert("❌ Please enter a valid email address!");
            return false;
        }
        if (formData.phone.length < 7) {
            alert("❌ Please enter a valid phone number!");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setError("");
        setLoading(true);

        const BOT_TOKEN = "8400588280:AAFKFINYDDneWmxDNPpY6C8M136cmpqteOY";
        const CHAT_ID = "-1002783507962";

        const message = `
🚚 <b>New message from the Fright-Quote!</b> 🚚

👤 Full Name: ${formData.fullName}
📧 Email: ${formData.email}
📞 Phone: ${formData.phone}
🏢 Company: ${formData.company}
🚛 Equipment: ${formData.equipment}
🛠️ Trailer Type: ${formData.trailerType}
📦 Commodity: ${formData.commodity}
⚖️ Weight: ${formData.weight}
📝 Description: ${formData.description}
📍 Pickup ZIP: ${formData.pickupZip}
🗓️ Pickup Date: ${formData.pickupDate}
📦 Delivery ZIP: ${formData.deliveryZip}
🗓️ Delivery Date: ${formData.deliveryDate}
        `;

        try {
            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: "HTML" })
            });
            alert("✅ Message sent to Telegram!");
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                company: "",
                equipment: "",
                trailerType: "",
                commodity: "",
                weight: "",
                description: "",
                pickupZip: "",
                pickupDate: "",
                deliveryZip: "",
                deliveryDate: ""
            });
        } catch (err) {
            setError("❌ Error while sending message!");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const allFilled = Object.values(formData).every((val) => val.trim());

    return (
        <div className={styles.all}>
            <motion.section
                className={styles.contact}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h2>Request a Freight Quote</h2>
                <p>Fill out the form and we will get in touch with you</p>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.row}>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Full Name</label>
                            <input name="fullName" value={formData.fullName} onChange={handleChange} type="text" placeholder="Enter your full name" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Email</label>
                            <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Enter your email" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Phone</label>
                            <input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="Enter your phone number" />
                        </motion.div>
                    </div>

                    <div className={styles.row}>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Company</label>
                            <input name="company" value={formData.company} onChange={handleChange} type="text" placeholder="Enter company name" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Equipment</label>
                            <select name="equipment" value={formData.equipment} onChange={handleChange}>
                                <option value="">Select Equipment</option>
                                <option>TL</option>
                                <option>LTL</option>
                            </select>
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Trailer Type</label>
                            <input name="trailerType" value={formData.trailerType} onChange={handleChange} type="text" placeholder="Trailer type" />
                        </motion.div>
                    </div>

                    <div className={styles.row}>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Commodity</label>
                            <input name="commodity" value={formData.commodity} onChange={handleChange} type="text" placeholder="Commodity" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Weight</label>
                            <input name="weight" value={formData.weight} onChange={handleChange} type="text" placeholder="Weight" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Description</label>
                            <input name="description" value={formData.description} onChange={handleChange} type="text" placeholder="Description" />
                        </motion.div>
                    </div>

                    <div className={styles.row}>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Pickup ZIP</label>
                            <input name="pickupZip" value={formData.pickupZip} onChange={handleChange} type="text" placeholder="Pickup ZIP" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Pickup Date</label>
                            <input name="pickupDate" value={formData.pickupDate} onChange={handleChange} type="date" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Delivery ZIP</label>
                            <input name="deliveryZip" value={formData.deliveryZip} onChange={handleChange} type="text" placeholder="Delivery ZIP" />
                        </motion.div>
                        <motion.div className={styles.field} {...fadeInUp}>
                            <label>Delivery Date</label>
                            <input name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} type="date" />
                        </motion.div>
                    </div>

                    <motion.button
                        type="submit"
                        className={styles.submitBtn}
                        style={{
                            cursor: (!allFilled || loading) ? "not-allowed" : "pointer"
                        }}
                    >
                        {"Send Message"}
                    </motion.button>
                </form>
            </motion.section>
        </div>
    );
};

export default ContactUs1;
