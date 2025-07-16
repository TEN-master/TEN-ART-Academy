function RegisterSec() {
  return (
    <>
      <div
        className="relative w-full h-[350px] bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage: "url('/images/backgroundimgac.jpg')",
        }}
      >
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow">
            Academic Calendar
          </h1>
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 text-sm font-medium rounded-full shadow-lg transition">
            REGISTER NOW
          </button>
        </div>
      </div>
    </>
  );
}
export default RegisterSec;
