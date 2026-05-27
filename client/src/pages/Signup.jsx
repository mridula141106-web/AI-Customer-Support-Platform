function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-3xl font-bold text-center text-green-600 mb-6">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          className="w-full p-3 border rounded-lg mb-4"
        />

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 border rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 border rounded-lg mb-4"
        />

        <button className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700">
          Signup
        </button>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <a href="/" className="text-green-600 font-semibold">
            Login
          </a>
        </p>

      </div>

    </div>
  );
}

export default Signup;