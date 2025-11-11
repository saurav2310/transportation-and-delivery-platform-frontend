import React from 'react';
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import appLogo from '../../assets/app-logo.png';
import { CaptainContextData } from '../../context/captainContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const CaptainSignup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [userData, setUserData] = useState({});
  const [vehicleColor, setVehicleColor] = useState('');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [vehicleCapacity, setVehicleCapacity] = useState('');
  const [vehicleType, setVehicleType] = useState('');

  const { captain, setCaptain } = useContext(CaptainContextData);


  const navigate = useNavigate();


  const submitHandler = async (e) => {

    e.preventDefault();

    const captainData = {
      fullname: {
        firstname: firstName,
        lastname: lastName,
      },
      email: email,
      password: password,
      vehicle:{
        color:vehicleColor,
        plate:vehiclePlate,
        capacity:vehicleCapacity,
        vehicleType:vehicleType
      }
    };

    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/register`,captainData);

    if(response.status ===201){
      const data = response.data;
      setCaptain(data.captain);
      navigate('/captain/home');
    }



    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
    setVehicleCapacity('');
    setVehiclePlate('');
    setVehicleType('');
    setVehicleColor('');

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
          <h3 className="text-base font-medium mb-2 ">Vehicle Details</h3>
          <div className="mb-3 flex gap-2">
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="bg-[#eeeeee] rounded px-4 py-2 w-full text-base mb-3"
              required
            >
              <option value="">Vehicle Type</option>
              <option value="car">Car</option>
              <option value="bike">Bike</option>
              <option value="auto">Auto</option>
            </select>
            <input
            value={vehicleCapacity}
            onChange={(e) => setVehicleCapacity(e.target.value)}
            className="bg-[#eeeeee] rounded px-4 py-2 w-full text-base placeholder:text-sm placeholder:text-[#7f7f7f] mb-3"
            type="number"
            placeholder="Vehicle Capacity"
            required
          />
          </div>

          <div className="flex gap-2 mb-3">
            <input
              value={vehicleColor}
              onChange={(e) => setVehicleColor(e.target.value)}
              className="bg-[#eeeeee] rounded px-4 py-2 w-full text-base placeholder:text-sm placeholder:text-[#7f7f7f]"
              type="text"
              placeholder="Vehicle Color"
              required
            />
            <input
              value={vehiclePlate}
              onChange={(e) => setVehiclePlate(e.target.value)}
              className="bg-[#eeeeee] rounded px-4 py-2 w-full text-base placeholder:text-sm placeholder:text-[#7f7f7f]"
              type="text"
              placeholder="Vehicle Plate Number"
              required
            />
          </div>

          
          <button className="bg-[#111] text-white font-semibold  rounded px-4 py-2 w-full mt-6" type="submit">Create Account</button>

          <p className="mt-5 text-center">Already have a account? <Link to='/captain/login' className="text-blue-600">Login here</Link></p>
        </form>
      </div>
      <div className="pb-12">
        <p className='text-gray-600 text-xs text-center'>
          By proceeding, you agree to our <Link to='/' className="text-blue-600">Terms of Service</Link> and acknowledge that you have read our <Link to='/' className="text-blue-600">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  )
}

export default CaptainSignup