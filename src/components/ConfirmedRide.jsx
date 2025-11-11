import React from 'react';
import carLogo from '../assets/car-logo.jpg';

const ConfirmedRide = (props) => {
    return (
        <>
            <h3 className=' text-2xl font-semibold '>Confirm your ride</h3>
            <h5 onClick={() => { props.setConfirmedRidePanel(false); props.setVehiclePanel(true) }} className='absolute  right-6 top-6 text-2xl'><i className='ri-arrow-down-wide-line'></i></h5>
            <div className="flex itmes-center flex-col justify-center">
                <img className='mt-5 w-[50%] flex items-center mx-auto my-0 justify-center' src={carLogo} alt="" />
                <div className="w-full my-7">
                    <div className="flex items-center gap-5 py-3 px-2 border-b-2 border-gray-300">
                        <i className="text-lg ri-map-pin-2-fill"></i>
                        <div className="">
                            <h3 className="text-xl font-medium">562/11A</h3>
                            <p className='text-sm text-gray-600'>Some random address</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-5 py-3 px-2 border-b-2 border-gray-300">
                        <i className="text-lg ri-map-pin-user-fill"></i>
                        <div className="">
                            <h3 className="text-xl font-medium">562/11A</h3>
                            <p className='text-sm text-gray-600'>Some random address</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-5 py-3 px-2 border-b-2 border-gray-300">
                        <i className="text-lg ri-currency-line"></i>
                        <div className="">
                            <h3 className="text-xl font-medium">Rs. 192</h3>
                            <p className='text-sm text-gray-600'>Cash Amount</p>
                        </div>
                    </div>
                </div>
                <button onClick={()=>{
                    props.setVehicleFound(true);
                    props.setConfirmedRidePanel(false);
                }} className="w-full bg-green-600 text-white rounded-lg p-3 text-xl font-semibold">Confirm</button>
            </div>
        </>
    )
}

export default ConfirmedRide;