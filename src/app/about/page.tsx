const AboutPage = () => {
  return (
    <section className="min-h-screen grid md:grid-cols-2 bg-gradient-to-l from-green-50 to-green-200 items-center px-12 py-10">
      {/* Diamond Image on Left */}
      <div className="flex justify-center md:justify-start mb-8 md:mb-0">
        <img
          src="/front.jpg"
          alt="About"
          width={220}
          height={220}
          className="rotate-45 border-4 border-green-600 shadow-xl"
        />
      </div>

      {/* Text on Right */}
      <div className="space-y-5 text-center md:text-left">
        <h2 className="text-4xl font-bold text-green-700">About Us</h2>
        <p className="text-base md:text-lg text-gray-700 leading-7">
          The About page explains our journey, goals, and inspiration.  
          Every project helps us improve and learn more.  
          The design keeps things modern with a unique image layout.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
