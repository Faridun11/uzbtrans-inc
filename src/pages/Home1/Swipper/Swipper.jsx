import React from 'react';
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Swipper.scss";
import "swiper/css";

const Swipper = () => {
    const coruselAPI = [
        {
            id: 1,
            title: "Trucking Services",
            title1: "Safe & Reliable Trucking",
            poster: "https://i.postimg.cc/1XGkVXcC/home-sw-ipper-img1.png",
            info: "Our trucking services are built on safety, reliability, and efficiency. Whether it's short-haul or long-haul, we guarantee that your goods will reach their destination on time, every time."
        },
        {
            id: 2,
            title: "Logistics Solutions",
            title1: "Smart Logistics for Your Business",
            poster: "https://i.postimg.cc/GtCNRrwk/home-sw-ipper-img2.png",
            info: "We provide end-to-end logistics solutions tailored to your business needs. From warehousing and inventory management to distribution, we streamline every step of your supply chain."
        },
        {
            id: 3,
            title: "Freight Quote",
            title1: "Get Your Freight Quote Fast",
            poster: "https://i.postimg.cc/rwmHMQbY/home-sw-ipper-img3.png",
            info: "Need to ship freight? Request a free, transparent quote today. We offer competitive rates and clear pricing, so you can plan your transportation costs with confidence."
        }

    ];

    return (
        <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 10000 }}
            speed={2000}
        >
            {coruselAPI.map((item) => (
                <SwiperSlide key={item.id}>
                    <motion.div
                        className="corusel__wrapper"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 2, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${item.poster})`
                        }}
                    >
                        <h2>{item.title}</h2>
                        <h1>{item.title1}</h1>
                        <p>{item.info}</p>
                        <div className="btn">
                            <NavLink className="b1" to="/driver">
                                <button className="b1" to="/driver">Driver</button>
                            </NavLink>

                            <NavLink className="b2" to="/freightquote">
                                <button className="b2" to="/freightquote">Get an online quote</button>
                            </NavLink>
                        </div>
                    </motion.div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default Swipper;
