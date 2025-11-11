import React from 'react'
import {Link} from 'react-router-dom';
import homeBg from '../assets/home-bg.jpg';
import appLogo from '../assets/app-logo.png';
const Home = () => {
    return (
        <div >
            <div className="h-screen bg-center bg-cover w-full flex flex-col justify-between 
            p-8 bg-gray-800"
            style={{backgroundImage:`url(${homeBg})`}}
            >
                <img className="w-25 " src={appLogo} alt="" />
                <div className=" pb-20  max-w-md">
                    <h2 className="text-3xl text-white font-bold mb-4">Welcome to the Transportation and Delivery Platform</h2>
                    <Link to='user/login' className='flex items-center justify-center w-full w-full bg-white text-black font-bold py-3 rounded mt-2'>Continue</Link>
                </div>
            </div>
        </div>
    )
}

export default Home