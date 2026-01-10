import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import nike1 from "../assets/photos/nike1.jpg";


import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    title: "Adidas Originals x Willy Chavarria ‘SS26’",
    image: nike1,
  },
  {
    title: "Nike Air Max Limited Edition",
    image: "https://media.istockphoto.com/id/1303978937/photo/white-sneaker-on-a-blue-gradient-background-mens-fashion-sport-shoe-sneakers-lifestyle.jpg?s=1024x1024&w=is&k=20&c=W1Q8DFYv3EPqRZPCm1glXu7NkF9fbj_EthIBppHQ-eg=",
  },
  {
    title: "New Balance Fresh Drops",
    image: "https://images.pexels.com/photos/33148/shoes-lebron-nike-spalding.jpg",
  },
];

function HeroSlider() {
  return (
    <section className="relative w-full pt-20">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop
        className="h-[600px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/30" />

              {/* TEXT */}
              <div className="relative z-10 flex h-full items-end">
                <div className="p-12 max-w-xl">
                  <h2 className="text-white text-4xl font-bold uppercase leading-tight">
                    {slide.title}
                  </h2>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default HeroSlider;
