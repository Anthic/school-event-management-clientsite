import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import banner1 from "../assets/image/banner1.avif";
import banner2 from "../assets/image/banner2.avif";
import banner3 from "../assets/image/banner3.jpg"
import "../components/customcss/swiper.css"
const Banner = () => {
  const slide = [
    {
      image: banner1,
      title: "Annual Sports Day",
      discription:
        "'Join us for a day of fun, games, and friendly competition.'",
      buttonLink: "#",
    },
    {
      image: banner2,
      title: "Science Fair 2025",
      discription:
        "Explore the innovations and experiments by our young scientists.",
      buttonLink: "#",
    },
    {
      image: banner3,
      title: "Cultural Program Night",
      discription:
        "A colorful evening of drama, dance, and music performances.",
      buttonLink: "#",
    },
  ];

  return (
    <div className="w-full h-[60vh] md:h-[80vh] lg:h-[90vh] relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        className="h-full"
      >
        {slide.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-[60vh] md:h-[80vh] lg:h-[90vh] bg-cover bg-center bg-no-repeat relative flex items-center justify-start px-4 md:px-12"
              style={{
                backgroundImage: `url(${item.image})`,
              }}
            >
              {/* Overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0) 100%)",
                  zIndex: 1,
                }}
              ></div>
              {/* Content */}
              <div className="relative z-10  p-4 md:p-8 rounded-lg max-w-xl">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {item.title}
                </h1>
                <p className="text-white text-base md:text-md font-semibold mb-6">
                  {item.discription}
                </p>
                <a
                  href={item.buttonLink}
                  className="bg-gradient-to-tr from-purple-600 to-blue-600 text-white font-semibold px-6 py-2 rounded shadow transition"
                >
                  Learn More
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

  
    </div>
  );
};

export default Banner;
