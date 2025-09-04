import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import './Swipper1.scss';

const Swipper1 = () => {
    const logos = [
        { id: 1, img: "https://i.postimg.cc/VN9rdpv6/england-logistics.webp" },
        { id: 2, img: "https://i.postimg.cc/DZBScGq3/jb-hunt.webp" },
        { id: 3, img: "https://i.postimg.cc/gj7rCPSM/kl-freight.webp" },
        { id: 4, img: "https://i.postimg.cc/FKGFt41j/longship.webp" },
        { id: 5, img: "https://i.postimg.cc/Vv0zb0gR/oppy-transport.webp" },
        { id: 6, img: "https://i.postimg.cc/SN8zBn4C/rxo.webp" },
        { id: 7, img: "https://i.postimg.cc/hG4zQMd1/schneider.webp" },
        { id: 8, img: "https://i.postimg.cc/Y9hvb984/uber-freight.webp" },
        { id: 9, img: "https://i.postimg.cc/WpqDZdhC/vp-logistics.webp" },
        { id: 10, img: "https://i.postimg.cc/hvYqD4qd/arrive-logistics.webp" },
        { id: 11, img: "https://i.postimg.cc/y6ch0QGF/buchanan-logistics.webp" },
        { id: 12, img: "https://i.postimg.cc/0NKKPrRp/armstrong-transport.webp" },
    ];
    const repeatedLogos = [...logos];

    return (
        <div className="all">
            <div className="card-carousel">
                <h2 className="carousel-title">Trusted by</h2>
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    freeMode={true}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: false
                    }}
                    speed={3000}
                    loop={true}
                    slidesPerView="auto"
                    spaceBetween={50}
                    allowTouchMove={true}
                    grabCursor={true}
                    className="swiper-card-wrapper"
                >
                    {repeatedLogos.map((card, index) => (
                        <SwiperSlide key={index} style={{ width: "180px" }}>
                            <div
                                className="card-image"
                                style={{
                                    backgroundImage: `url(${card.img})`
                                }}
                            ></div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default Swipper1;
