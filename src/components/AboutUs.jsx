import schoolImage from "../assets/image/school image.jpg";
const AboutUs = () => {
  return (
    <section className="w-11/12 mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">About Us</h1>
        <p className="text-white text-lg max-w-2xl mx-auto">
          Learn more about Thakurgaon Govt. Boys High School—our legacy, our
          mission, and how we empower students to grow academically and
          personally in a supportive environment.
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Left Side - Image */}
        <div className="w-full md:w-1/2">
          <img
            src={schoolImage}
            alt="Thakurgaon Govt. Boys High School"
            className="rounded-xl shadow-md w-full object-cover"
          />
        </div>

        {/* Right Side - Description */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Thakurgaon Govt. Boys High School
          </h2>
          <p className="text-white text-lg leading-relaxed font-semibold">
            Thakurgaon Govt. Boys High School is one of the most prestigious
            educational institutions in the region, nurturing young minds since
            its establishment. With a legacy of academic excellence, discipline,
            and co-curricular activities, the school is committed to producing
            future leaders and responsible citizens. Students here are
            encouraged to explore their full potential through modern teaching
            methods and inclusive learning environments.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
