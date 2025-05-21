
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const AutoPlay = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000
    };

    const slides = [
        {
            img: "https://i.postimg.cc/htJ5F3hZ/a1.png",
            title: "Post Your First Task",
            desc: "Easily post what you need and let professionals handle the rest."
        },
        {
            img: "https://images.unsplash.com/photo-1531496651551-427ad0159ec2",
            title: "Browse Freelance Opportunities",
            desc: "Find work that fits your skills, interests, and schedule."
        },
        {
            img: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9",
            title: "Safe & Transparent Bidding",
            desc: "Bid securely, communicate clearly, and get the job done with confidence."
        }
    ];

    return (
        <div className="w-full mx-auto p-1">
            <Slider {...settings}>
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className="h-[300px] md:h-[400px] flex items-center justify-center text-white bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${slide.img})`
                        }}
                    >
                        <div className="bg-black bg-opacity-50 p-6 md:p-10 rounded-xl text-center max-w-2xl mx-auto">
                            <h2 className="text-2xl md:text-4xl font-bold mb-2">{slide.title}</h2>
                            <p className="text-sm md:text-lg">{slide.desc}</p>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default AutoPlay;
