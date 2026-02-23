import { useState } from "react";
import Header from "../components/Header";
import Footer from "../Components/Footer";
import React from "react";

const Signup = () => {
  return (
      <>
      <Header />
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold text-center mb-6">
          Signup Form
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-2 rounded"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
          />

          <button className="w-full bg-blue-600 text-white p-2 rounded">
            Sign Up
          </button>
        </form>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Signup;
