import React from "react";
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import appLogo from '../../assets/app-logo.png';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainContextData } from "../../context/captainContext";

const CaptainLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captainData, setCaptainData] = useState({});

  const {captain,setCaptain} = useContext(CaptainContextData);

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    const captain = {
      email: email,
      password: password
    };

    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/login`,
      captain,
      {
        withCredentials:true
      }
    );


    if(response.status===200){
      const data = response.data;
      setCaptain(data.captain);
      navigate('/captain/home');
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
          <h2 className="text-3xl mb-6  text-center font-semibold">Captain Login</h2>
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
          <p className="mt-5 text-center">Drive. Earn. Lead. <Link to='/captain/signup' className="text-blue-600">Register as Captain</Link></p>
        </form>
      </div>
      <div className="pb-12">
        <Link
          to='/user/login'
          className="bg-[#32CD32] flex items-center justify-center text-white font-semibold  rounded px-4 py-2 w-full mt-6"
        >Sign In as User
        </Link>
      </div>
    </div>
  );
}

export default CaptainLogin