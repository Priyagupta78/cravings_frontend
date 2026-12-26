import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="w-full bg-orange-600 py-3 px-10 flex justify-between">
        <Link to={"/"} className="text-2xl text-white font-extrabold">
          Cravings
        </Link>

        <div className="flex gap-4">
          <Link
            to={"/login"}
            className="hover:border border border-transparent hover:border-white text-white px-5 py-2 rounded"
          >
            Login
          </Link>
          <Link
            to={"/register"}
            className="border bg-white hover:bg-transparent hover:text-white border-white text-orange-400 px-5 py-2 rounded"
          >
            Register
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;