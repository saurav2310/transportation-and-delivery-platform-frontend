import React from 'react'
import carLogo from '../assets/car-logo.jpg';

const WaitingForDriver = (props) => {
  return (
    <>
      {/* <h3 className=' text-2xl font-semibold '>Looking For Ride</h3> */}
      <h5 onClick={() => { props.setWaitingForDriver(false); props.setVehicleFound(true) }} className=' flex justify-center w-full  text-2xl'><i className='ri-arrow-down-wide-line'></i></h5>
      <div className="flex items-center justify-between">
        <img className="h-15" src={carLogo} alt="" />
        <div className="text-right">
          <h2 className='text-lg font-medium'>Sarthak</h2>
          <h4 className='text-xl font-semibold'>DL ER ER 5950</h4>
          <p className='text-sm text-gray-600'>Maruti Suzuki WagonR</p>
        </div>
      </div>
      <div className="flex itmes-center flex-col justify-center">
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
      </div>
    </>
  )
}

export default WaitingForDriver