const About = () => {
  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-10 border border-indigo-100 text-center">
        <div className="text-5xl mb-4">🏫</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          About This App
        </h2>
        <p className="text-gray-600 max-w-lg mx-auto leading-relaxed">
          A simple student registration system for classes 1st to 6th. Add
          student names and their class, and view them in a clean table. Built
          with{" "}
          <span className="text-indigo-600 font-semibold">Tailwind CSS</span>{" "}
          for styling.
        </p>
        <div className="mt-8 flex justify-center gap-6 text-sm text-gray-500">
          <span>🔧 HTML</span>
          <span>🎨 Tailwind CSS</span>
          <span>⚡ React JS</span>
        </div>
      </div>
    </>
  );
};

export default About;
