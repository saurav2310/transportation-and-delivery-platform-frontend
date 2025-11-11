import React, { useState, useContext } from "react";
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";

import appLogo from '../../assets/app-logo.png';
import { UserContextData } from "../../context/userContext";


const UserLogin = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userData, setUserData] = useState({});

  const { user, setUser } = useContext(UserContextData);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    const userData = {
      email: email,
      password: password
    };

    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/users/login`,
      userData,
      {
        withCredentials: true
      }
    );
    if (response.status === 200) {
      const data = response.data;
      setUser(data.user);
      navigate('/user/home');
    }


    // Clear the form fields after submission
    setEmail('');
    setPassword('');
  }

  return (
    <div className="p-7 flex flex-col justify-between h-screen">
      <div >
        <form onSubmit={(e) => {
          submitHandler(e)
        }}>
          <img className="w-20 invert mb-4" src={appLogo} alt="" />
          <h2 className="text-3xl mb-6  text-center font-semibold">User Login</h2>
          <h3 className="text-base font-medium mb-2 ">Email</h3>

          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="mb-3 bg-[#eeeeee] rounded px-4 py-2 w-full text-md placeholder:text-base placeholder:text-[#7f7f7f]" type="email" placeholder="example@email.com" required />
          <h3 className="text-base font-medium mb-2 ">Password</h3>
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="mb-3 bg-[#eeeeee] rounded px-4 py-2 w-full text-md placeholder:text-base placeholder:text-[#7f7f7f]" type="password" placeholder="Enter your password" required />
          <button className="bg-[#111] text-white font-semibold  rounded px-4 py-2 w-full mt-6" type="submit">Login</button>
          <p className="mt-5 text-center">New Here?, <Link to='/user/signup' className="text-blue-600">Create an account</Link></p>
        </form>
      </div>
      <div className="pb-12">
        <Link
          to='/captain/login'
          className="bg-[#FFF44F] flex items-center justify-center text-black font-semibold  rounded px-4 py-2 w-full mt-6"
        >Sign In as Captain
        </Link>
      </div>
    </div>
  );
};

export default UserLogin;
