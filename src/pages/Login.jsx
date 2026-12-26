import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import loginBg from "../assets/login1.jpg";

const Login = () => {
  const [userEmail, setUserEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const LoginDataPacket = {
      userEmail: userEmail,
      password: password,
    };

    console.log("Login Successfull", LoginDataPacket);
  };

  return (
    <>
      <div
        className="min-h-screen bg-cover bg-center flex items-center px-8 "
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        <div className=" w-110 bg-white rounded-xl shadow-lg p-8 md:p-8">

          <h1 className="text-center text-3xl  font-bold text-orange-700">
            Welcome Back
          </h1>

          <h2 className="text-center text-gray-500 text-lg mt-3">
            Login to your Cravings account
          </h2>

          <form onSubmit={handleSubmit} className="grid ">

            <label htmlFor="userEmail" className="font-semibold text-gray-700 text-md">
              Email
            </label>

            <input
              type="email"
              id="userEmail"
              value={userEmail}
              placeholder="Enter your email"
              required
              className="border border-gray-300 p-2 rounded-lg outline-none focus:border-orange-700 focus:border-2"
              onChange={(e) => setUserEmail(e.target.value)}
            />

            <label htmlFor="password" className="font-semibold text-gray-700 text-md ">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                placeholder="Enter your password"
                required
                className="w-full border border-gray-300 p-2 rounded-lg outline-none focus:border-orange-700 focus:border-2"
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

            <div className="flex justify-between items-center mt-3">

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-5 h-5 accent-orange-600"
                />

                <label htmlFor="remember" className="text-gray-500">
                  Remember me
                </label>
              </div>

              <a href="#" className="text-orange-700 hover:underline">
                Forgot Password?
              </a>

            </div>

            <button
              type="submit"
              className="w-full mt-5 rounded-lg py-4 bg-orange-700 hover:bg-orange-800 text-white font-bold text-lg"
            >
              Login
            </button>

            <div className="flex items-center gap-3 mt-4">

              <hr className="flex-1 border-gray-300" />

              <span className="text-gray-500">
                Don't have an account?
              </span>

              <hr className="flex-1 border-gray-300" />

            </div>

            <a
              href="#"
              className="text-center text-orange-700 font-semibold text-lg mt-4 hover:underline"
            >
              Create an account
            </a>

          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
