import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignIn, setIsSignin] = useState(true);

  const toggleSignIn = () => {
    setIsSignin(!isSignIn);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/435e8bb8-7f1b-49cb-8da8-bff997124294/web/IN-en-20260511-TRIFECTA-perspective_ec39852e-0b48-4e8a-b415-dd8376cd83ce_large.jpg"
          alt="background-login"
        />
      </div>
      <from className=" w-4/12 absolute p-12 bg-black/80 my-36 mx-auto right-0 left-0 text-white">
        <h1 className="font-bold text-3xl py-4">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h1>
        {!isSignIn ? (
          <input
            type="text"
            placeholder="Full Name"
            className="p-4 my-2 bg-gray-900 w-full"
          />
        ) : (
          ""
        )}
        <input
          type="text"
          placeholder="Email or Phone Number"
          className="p-4 my-2 bg-gray-900 w-full"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 my-2 bg-gray-900 w-full"
        />
        <button className="p-4 my-4 cursor-pointer bg-red-700 w-full rounded-lg">
          {isSignIn ? "Sign In" : "Sign Up"}
        </button>
        <p>
          {isSignIn ? "Are you new to Netflix" : ""}{" "}
          <span
            className="cursor-pointer font-bold underline"
            onClick={toggleSignIn}
          >
            {isSignIn ? "Sign Up" : "Already Registered Sign In"}
          </span>{" "}
          Now
        </p>
      </from>
    </div>
  );
};

export default Login;
