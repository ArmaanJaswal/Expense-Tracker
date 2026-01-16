import React, { useState } from 'react'

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")

  const submitHandler=(e)=>{
    console.log("Form Submitted")
    e.preventDefault();
    setEmail("");
    setPassword("");
  }
  return (
    <div className="flex h-screen w-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">

  <div className=" w-1/2 flex items-center justify-center ">
    <div className="flex flex-col items-center px-12">
      <h1 className="font-bold text-7xl font-serif leading-none">
        Hello
      </h1>
      <h1 className="font-bold text-7xl font-serif leading-none">
        Tracker
      </h1>

      <p className="text-2xl font-serif text-center mt-6 max-w-md leading-relaxed">
        Small expenses add up.
        <br />
        Good decisions start with knowing where your money goes.
      </p>
    </div>
  </div>


  <div className=" w-1/2 flex items-center justify-center">
    <div className="bg-white p-10 rounded-xl shadow-lg w-[380px]">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Login
      </h2>

      <form  className="flex flex-col gap-4" onSubmit={(e)=>{
        submitHandler(e);
      }}>
        <input
          className="text-lg px-4 py-3 rounded-md outline-none focus:ring-2 focus:ring-red-400"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value);
          }}
        />

        <input
          className="text-lg px-4 py-3 rounded-md outline-none focus:ring-2 focus:ring-red-400"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value)
          }}
        />

        <button className="mt-4 py-3 rounded-lg text-lg font-medium text-white
              bg-rose-500 hover:bg-rose-600 transition">
          Submit
        </button>
      </form>
    </div>
  </div>
</div>

  )
}

export default Login
