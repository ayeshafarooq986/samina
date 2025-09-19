export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gradient-to-b from-yellow-50 to-yellow-200 items-center px-12 py-10">
      {/* Text on Left */}
      <div className="space-y-6 text-center md:text-left">
        <h1 className="text-4xl font-semibold text-yellow-800">Get in Touch</h1>
        <p className="text-md md:text-lg text-gray-900 leading-8">
          The Contact Page lets you connect with us.  
          Ask questions, share feedback, or suggest new ideas.  
          Together, we can make better projects happen.
        </p>
      </div>

      {/* Diamond Image on Right */}
      <div className="flex justify-center md:justify-end mt-8 md:mt-0">
        <img
          src="/front.jpg"
          alt="Contact"
          width={220}
          height={220}
          className="rotate-45 border-4 border-yellow-600 shadow-2xl"
        />
      </div>
    </div>
  );
}
