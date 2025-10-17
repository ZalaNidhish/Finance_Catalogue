import React from "react";

const contactUs = () => {
  return (
    <div className="w-[80%] m-auto h-screen flex items-center justify-evenly flex-col bg-white p-10">
      <h1 className="text-indigo-400 font-bold text-5xl">CONTACT US</h1>
      <div className="flex gap-4 items-center justify-center w-full">
        <div className="mt-4 w-[50%] flex flex-col items-start pl-20 justify-center gap-4">
          <p className="text-gray-600">
            Email:
            <a
              href="mailto:example@example.com"
              className="text-indigo-400 hover:underline"
            >
              {" "}
              example@example.com
            </a>
          </p>
          <p className="text-gray-600">
            Phone:
            <a
              href="tel:+1234567890"
              className="text-indigo-400 hover:underline"
            >
              {" "}
              +1 234 567 890
            </a>
          </p>
          <p className="text-gray-600">
            Address:
            <span className="text-indigo-400"> 123 Main St, Anytown, USA</span>
          </p>
        </div>
        <div className="w-[50%] flex items-center justify-center">
          <form className="flex flex-col gap-4 shadow-md p-6 rounded-lg">
            <h1 className="text-2xl font-semibold text-indigo-400 text-center">Get in Touch</h1>
            <input
              type="text"
              placeholder="Name"
              className="p-2 w-80 bg-neutral-100 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              className="p-2 w-80 bg-neutral-100 rounded"
            />
            <textarea
              placeholder="Message"
              className="p-2 w-80 h-20 bg-neutral-100 rounded"
            />
            <button
              type="submit"
              className="bg-indigo-400 cursor-pointer text-white rounded-lg p-2 w-80 hover:bg-indigo-500 transition-all duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default contactUs;
