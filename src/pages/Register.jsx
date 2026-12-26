
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import loginBg from "../assets/register.jpg";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const RegisterDataPacket = {
      userName: userName,
      userEmail: userEmail,
      password: password,
      confirmPassword: confirmPassword,
    };

    console.log("Registration Successfull", RegisterDataPacket);
  };

  return (
    <>
      <div
        className="min-h-screen bg-cover bg-center flex items-center px-6 "
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        <div className="w-110 m-5  bg-white rounded-xl shadow-lg p-8 md:p-8">

          <h1 className="text-center text-3xl  font-bold text-orange-700">
            Create Account
          </h1>

          <h2 className="text-center text-gray-500 text-md ">
            Join us as a Customer, Restaurant, or Rider
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-3 mt-4">

            <label htmlFor="userName" className="font-semibold text-gray-700 text-md">
              Name
            </label>

            <input
              type="text"
              id="userName"
              value={userName}
              placeholder="Enter your name"
              required
              className="border border-gray-300 p-2 rounded-lg outline-none focus:border-orange-700 focus:border-2"
              onChange={(e) => setUserName(e.target.value)}
            />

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

            <label htmlFor="password" className="font-semibold text-gray-700 text-md">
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
                {showPassword ?   <FaEye/> : <FaEyeSlash /> }
              </button>
            </div>

            <label htmlFor="confirmPassword" className="font-semibold text-gray-700 text-md">
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                value={confirmPassword}
                placeholder="Confirm your password"
                required
                className="w-full border border-gray-300 p-2 rounded-lg outline-none focus:border-orange-700 focus:border-2"
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showConfirmPassword ?   <FaEye /> : <FaEyeSlash />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full mt-5 rounded-lg py-2 bg-orange-700 hover:bg-orange-800 text-white font-bold text-md"
            >
              Create Account
            </button>

            <div className="flex items-center  mt-2">
              <hr className="flex-1 border-gray-300" />

              <span className="text-gray-500 ">
                Already have an account?
              </span>

              <hr className="flex-1 border-gray-300" />
            </div>

            <a
              href="#"
              className="text-center text-orange-700 font-semibold text-md"
            >
              Login
            </a>

          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
