import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';

const slides = [
        {
            id: 1,
            img: "https://i.postimg.cc/d3S10Mxp/a6.webp",
            title: "Post Your First Task",
            des: "Easily post what you need and let professionals handle the rest."
        },
        {
            id: 2,
            img: "https://i.postimg.cc/BnK4fPcx/a.jpg",
            title: "Browse Freelance Opportunities",
            des: "Find work that fits your skills, interests, and schedule."
        },
        {
            id: 3,
            img: "https://i.postimg.cc/Bn50Y9C3/a7.jpg",
            title: "Safe & Transparent Bidding",
            des: "Bid securely, communicate clearly, and get the job done with confidence."
        }
    ];

const AutoPlay = () => {

    const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 2000,
    cssEase: "linear"
  };

    return (
        <div>
            <Slider {...settings}>
                {
                    slides.map((slide) =>(
                        <div key={slide.id}>
                            <div className="h-64 md:h-80 lg:h-96 bg-cover bg-center flex flex-col justify-end p-6 text-white" 
                            style={{
                                backgroundImage: `url(${slide.img})`,
                                backgroundSize: `cover`,
                                backgroundPosition: `center`,
                                backgroundRepeat: `no-repeat`
                            }}
                            >
                <div className="text-center bg-black text-whie p-2 rounded-2xl">
                    <h2 className="text-2xl md:text-xl font-bold">{slide.title}</h2>
                    <h2 className="text-2xl md:text-sm">{slide.des}</h2>
                </div>

                            </div>
                        </div>
                    ))
                }
            </Slider>
        </div>
    );
};

export default AutoPlay;
