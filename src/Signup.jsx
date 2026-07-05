import React from "react";
import gym from "./assets/gym.jpg";
import logo from './assets/logo.png'
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${gym})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center px-8 md:px-16 py-6 text-white">
      <img src={logo} alt="Fitness" className='h-16 object-cover' />

        <ul className="hidden md:flex gap-8">
          <li>
            <Link to="/" className="hover:text-purple-400">
              Home
            </Link>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400">
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Signup Form */}
      <div className="relative z-10 flex justify-center items-center min-h-[85vh] px-5">

        <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">

          <h2 className="text-4xl font-bold text-center text-white">
            Create Account
          </h2>

          <p className="text-gray-300 text-center mt-2">
            Start your fitness journey today.
          </p>

          <form className="mt-8 space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />


  <Link to="/" >
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-[#7B61FF] to-[#A855F7] font-semibold text-white hover:scale-105 transition"
            >
              Sign Up
            </button>
            </Link>

          </form>

          <p className="text-center text-gray-300 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-400 hover:underline">
              Login
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Signup;