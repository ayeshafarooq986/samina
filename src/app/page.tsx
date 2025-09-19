export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 bg-gradient-to-r from-blue-100 to-blue-300 items-center px-12 py-10">
      {/* Text on Left */}
      <div className="space-y-5 text-center md:text-left">
        <h1 className="text-5xl font-extrabold text-blue-900">Home Page</h1>
        <p className="text-lg text-gray-800 leading-8">
          This is the Home Page of our Next.js app.  
          It uses a two-column layout with a diamond image.  
          Tailwind CSS makes it responsive and stylish.
        </p>
      </div>

      {/* Diamond Image on Right */}
      <div className="flex justify-center md:justify-end">
        <img
          src="/front.jpg"
          alt="Home"
          width={220}
          height={220}
          className="rotate-45 border-8 border-white shadow-2xl"
        />
      </div>
    </main>
  );
}
