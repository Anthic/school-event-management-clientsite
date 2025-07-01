import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import studen1 from "../assets/image/one student.jpg";
import studen2 from "../assets/image/two student.jpg";
import gurdian from "../assets/image/gurdian.jpg";
const Testimonials = () => {
  const testimonials = [
    {
      name: "Rafiul Islam",
      role: "Ex-Student, Batch 2020",
      image: studen1,
      message:
        "Thakurgaon Govt. Boys High School gave me more than just education — it gave me confidence, discipline, and lifelong friendships.",
    },
    {
      name: "Tania Akter",
      role: "Gurdian",
      image: gurdian,
      message:
        "I’m really impressed by the dedication of teachers here. My son has improved tremendously both in academics and behavior.",
    },
    {
      name: "Mehedi Hasan",
      role: "Current Student, Class 9",
      image: studen2,
      message:
        "I love participating in school events and science fairs. The teachers encourage us to explore our talents beyond the classroom.",
    },
  ];
  return (
    <section className="w-11/12 mx-auto py-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-white mb-8">
          What Our Students Say
        </h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="w-full"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center px-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-24 h-24 rounded-full shadow-lg mb-4 object-cover"
                />
                <h3 className="text-2xl font-semibold text-white">
                  {testimonial.name}
                </h3>
                <p className="text-lg font-semibold text-gray-200 mb-2">
                  {testimonial.role}
                </p>
                <p className="text-white max-w-xl">{testimonial.message}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <style>{`
  .swiper-pagination {
    position: static !important;
    margin-top: 1.5rem;
    display: flex;
    justify-content: center;
    gap: 0.5rem;
  }
  .swiper-pagination-bullet {
    background: #3c3b92;
    opacity: 0.5;
    width: 12px;
    height: 12px;
    margin: 0 4px;
    transition: background 0.3s, opacity 0.3s;
  }
  .swiper-pagination-bullet-active {
    background: #ffff;
    opacity: 1;
  }
  @media (max-width: 640px) {
    .swiper-pagination {
      margin-top: 1rem;
    }
  }
`}</style>
    </section>
  );
};

export default Testimonials;
