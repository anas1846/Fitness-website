import { Link } from "react-router-dom";
import gym from "./assets/gym.jpg";
import logo from './assets/logo.png'


export default function Login() {
  return (
         <div style={{ backgroundImage: `url(${gym})` }} className='w-full h-screen bg-cover bg-center backdrop-blur-3xl '>
   
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center px-10 lg:px-16 py-6">
      <img src={logo} alt="Fitness" className='h-16 object-cover' />

        <div className="hidden md:flex gap-8 text-white">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <Link
          to="/signup"
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
        >
          Sign Up
        </Link>
      </nav>

      {/* Login Form */}
      <div className="relative z-10 flex justify-center items-center h-[85vh]">
        <div className="w-[90%] max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-4xl font-bold text-white text-center">
            Welcome Back
          </h2>

          <p className="text-gray-300 text-center mt-2">
            Login to continue your fitness journey.
          </p>

          <form className="mt-8 space-y-5">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-400 outline-none focus:border-purple-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-400 outline-none focus:border-purple-500"
            />

            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-300">
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="#" className="text-purple-400 hover:underline">
                Forgot Password?
              </a>
            </div>

        <Link  to='/'>    <button className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-white font-semibold">
              Login
            </button></Link>
          </form>

          <p className="text-center text-gray-300 mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-purple-400 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}