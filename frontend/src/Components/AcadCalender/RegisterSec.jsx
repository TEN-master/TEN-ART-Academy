function RegisterSec() {
  const scrollToTerms = () => {
    const target = document.getElementById("register-now");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="relative w-full h-[350px] bg-cover bg-center flex items-center justify-center text-center"
      style={{
        backgroundImage: "url('/images/backgroundimgac.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-40 z-0"></div>

      <div className="relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow">
          Academic Calendar
        </h1>
        <button
          onClick={scrollToTerms}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 text-sm font-medium rounded-full shadow-lg transition"
        >
          REGISTER NOW
        </button>
      </div>
    </div>
  );
}

export default RegisterSec;
