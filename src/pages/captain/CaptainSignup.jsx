import React from 'react';
import {useState} from 'react';
import { Link } from 'react-router-dom';
import appLogo from '../../assets/app-logo.png';

const CaptainSignup = () => {
   const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [userData, setUserData] = useState({});


    const submitHandler = (e) => {

    e.preventDefault();

    setUserData({
      fullname:{
        firstName: firstName,
        lastName: lastName,
      },
      email: email,
      password: password
    });
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');

  }


  return (
    <div className="p-7 flex flex-col justify-between h-screen">
      <div >
        <form onSubmit={(e) => {
          submitHandler(e)
        }}>
          <img className="w-20 invert mb-4" src={appLogo} alt="" />
          <h2 className="text-3xl mb-6  text-center font-semibold">Captain Sign Up</h2>

          <h3 className="text-base font-medium mb-2 ">What's your name</h3>

          <div className="flex gap-2 mb-5">
            <input
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value)
              }}
              className=" bg-[#eeeeee] rounded px-4 py-2 w-full text-base placeholder:text-sm placeholder:text-[#7f7f7f]" type="text" placeholder="first name" required />

            <input
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value)
              }}
              className=" bg-[#eeeeee] rounded px-4 py-2 w-full text-base placeholder:text-sm placeholder:text-[#7f7f7f]" type="text" placeholder="last name" />
          </div>

          <h3 className="text-base font-medium mb-2 ">Email</h3>
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            className=" bg-[#eeeeee] rounded px-4 py-2 w-full text-base placeholder:text-sm placeholder:text-[#7f7f7f] mb-3" type="email" placeholder="example@email.com" required />

          <h3 className="text-base font-medium mb-2 ">Password</h3>
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            className="mb-3 bg-[#eeeeee] rounded px-4 py-2 w-full text-base placeholder:text-sm placeholder:text-[#7f7f7f] mb-3" type="password" placeholder="Enter your password" required />

          <button className="bg-[#111] text-white font-semibold  rounded px-4 py-2 w-full mt-6" type="submit">Login</button>

          <p className="mt-5 text-center">Already have a account? <Link to='/captain/login' className="text-blue-600">Login here</Link></p>
        </form>
      </div>
      <div className="">
        <p className='text-gray-600 text-xs text-center'>
          By proceeding, you agree to our <Link to='/' className="text-blue-600">Terms of Service</Link> and acknowledge that you have read our <Link to='/' className="text-blue-600">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  )
}

export default CaptainSignup