import React from 'react'
import carLogo from '../assets/car-logo.jpg';
import bikeLogo from '../assets/user-bike.webp';
import autoLogo from '../assets/uber-auto.webp';
const VehiclePanel = (props) => {
    return (
        <>
            <h3 className=' text-2xl font-semibold'>Choose a Vehicle</h3>
            <h5 onClick={() => { props.setVehiclePanel(false); props.setPanelOpen(true) }} className='absolute  right-6 top-6 text-2xl'><i className='ri-arrow-down-wide-line'></i></h5>
            <div onClick={()=>{
                props.setConfirmedRidePanel(true);
                props.setVehiclePanel(false)
            }} className="flex border-2 my-4 active:border-black  rounded-xl items-center justify-between  p-3 ">
                <img className='h-12' src={carLogo} alt="" />
                <div className="w-1/2">
                    <h4 className='font-medium text-sm'>CAR GO <span><i className="ri-user-3-fill"></i>4</span></h4>
                    <h5 className='font-medium text-sm'>2 Mins away</h5>
                    <p className='font-normal text-xs text-grap-600'>Affordable, compact rides</p>
                </div>
                <h2 className="text-lg font-semibold">Rs. 193</h2>
            </div>
            <div onClick={()=>{
                props.setConfirmedRidePanel(true);
                props.setVehiclePanel(false)
            }} className="flex border-2 my-4 active:border-black  rounded-xl items-center justify-between  p-3 ">
                <img className='h-12' src={bikeLogo} alt="" />
                <div className="w-1/2">
                    <h4 className='font-medium text-sm'>MOTO GO <span><i className="ri-user-3-fill"></i>1</span></h4>
                    <h5 className='font-medium text-sm'>3 Mins away</h5>
                    <p className='font-normal text-xs text-grap-600'>Affordable Motor Cycle rides</p>
                </div>
                <h2 className="text-lg font-semibold">Rs. 65</h2>
            </div>
            <div onClick={()=>{
                props.setConfirmedRidePanel(true);
                props.setVehiclePanel(false)
            }} className="flex border-2 my-4 active:border-black  rounded-xl items-center justify-between  p-3 ">
                <img className='h-12' src={autoLogo} alt="" />
                <div className="w-1/2">
                    <h4 className='font-medium text-sm'>AUTO GO <span><i className="ri-user-3-fill"></i>3</span></h4>
                    <h5 className='font-medium text-sm'>5 Mins away</h5>
                    <p className='font-normal text-xs text-grap-600'>Affordable Auto rides</p>
                </div>
                <h2 className="text-lg font-semibold">Rs. 118</h2>
            </div>
        </>
    )
}

export default VehiclePanel