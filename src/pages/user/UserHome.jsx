import React, { useState, useRef, useEffect } from 'react';
import appLogo from '../../assets/app-logo.png';
import gsap from 'gsap';
import 'remixicon/fonts/remixicon.css';
import LocationSearchPanel from '../../components/LocationSearchPanel';

import VehiclePanel from '../../components/VehiclePanel';
import ConfirmedRide from '../../components/ConfirmedRide';
import LookingForDriver from '../../components/LookingForDriver';
import WaitingForDriver from '../../components/WaitingForDriver';
// note: using gsap directly with useEffect works reliably





const Home = () => {

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [confirmedRidePanel, setConfirmedRidePanel] = useState(false);
  const [vehicleFound, setVehicleFound] = useState(false);
  const [waitingForDriver, setWaitingForDriver] = useState(false);

  const panelRef = useRef(null);
  const panelCloseRef = useRef(null);
  const vehiclePanelRef = useRef(null);
  const confirmedRidePanelRef = useRef(null);
  const vehicleFoundPanelRef = useRef(null);
  const waitingForDriverPanelRef = useRef(null);

  // animate panel when `panelOpen` changes
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    if (panelOpen) {
      gsap.to(el, {
        height: '75%',
        duration: 0.5,
        ease: 'power2.out'
      });
      gsap.to(panelCloseRef.current, {
        rotation: 180,
        duration: 0.4,
        opacity: 1,
        ease: 'power2.inOut'
      });
    } else {
      gsap.to(el, {
        height: '0%',
        duration: 0.4,
        ease: 'power2.inOut'
      });
      gsap.to(panelCloseRef.current, {
        rotation: 0,
        duration: 0.4,
        opacity: 0,
        ease: 'power2.inOut'
      });
    }
  }, [panelOpen]);

  useEffect(() => {
    const el = vehiclePanelRef.current;
    if (!el) return;

    if (vehiclePanel) {
      gsap.to(el, {
        transform: 'translateY(0)',
      });
    } else {
      gsap.to(el, {
        transform: 'translateY(100%)',
      });
    }
  }, [vehiclePanel]);
  useEffect(() => {
    const el = confirmedRidePanelRef.current;
    if (!el) return;

    if (confirmedRidePanel) {
      gsap.to(el, {
        transform: 'translateY(0)',
      });
    } else {
      gsap.to(el, {
        transform: 'translateY(100%)',
      });
    }
  }, [confirmedRidePanel]);
  useEffect(() => {
    const el = vehicleFoundPanelRef.current;
    if (!el) return;

    if (vehicleFound) {
      gsap.to(el, {
        transform: 'translateY(0)',
      });
    } else {
      gsap.to(el, {
        transform: 'translateY(100%)',
      });
    }
  }, [vehicleFound]);
  useEffect(() => {
    const el = waitingForDriverPanelRef.current;
    if (!el) return;

    if (waitingForDriver) {
      gsap.to(el, {
        transform: 'translateY(0)',
      });
    } else {
      gsap.to(el, {
        transform: 'translateY(100%)',
      });
    }
  }, [waitingForDriver]);



  const submitHandler = (e) => {
    e.preventDefault();
  }
  return (
    <div>
      <div className="relative h-screen">
        <img className="w-20 invert absolute left-5 top-5" src={appLogo} alt="" />
        <div className="h-screen w-screen">
          <img className="h-full w-full object-cover" src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="" />
        </div>
        <div className=" h-screen flex flex-col justify-end overflow-y-hidden absolute bottom-0 w-full  rounded-t-3xl">
          <div className="h-[25%] bg-white p-5 relative ">
            <h5 ref={panelCloseRef} onClick={() => { setPanelOpen(false) }} className='absolute opacity-0 right-6 top-6 text-2xl'><i className='ri-arrow-down-wide-line'></i></h5>
            <h4 className='text-3xl font-semibold mb-5' >Find a trip</h4>
            <form onSubmit={(e) => {
              submitHandler(e);
            }}>
              <div className="line absolute h-17 w-1 top-[45%] left-10 bg-gray-800 rounded-full" ></div>
              <input
                onClick={() => {
                  setPanelOpen(true);
                }}
                value={pickup}
                onChange={(e) => {
                  setPickup(e.target.value)
                }}
                className='bg-[#eee] rounded-lg mb-3 px-12 py-3 w-full text-md placeholder:text-base placeholder:text-[#7f7f7f]' type="text" placeholder='Add a pick-up location' />
              <input
                onClick={() => {
                  setPanelOpen(true);
                }}
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value)
                }}
                className='bg-[#eee] rounded-lg mb-3 px-12 py-3 w-full text-md placeholder:text-base placeholder:text-[#7f7f7f]' type="text" placeholder='Enter your destination' />
            </form>
          </div>
          <div ref={panelRef} className="h-0 px-2 bg-white ">
            <LocationSearchPanel setPanelOpen={setPanelOpen} setVehiclePanel={setVehiclePanel} />
          </div>
        </div>
        <div ref={vehiclePanelRef} className="fixed z-10 bottom-0 bg-white w-full px-3 py-8 translate-y-full">
          <VehiclePanel setConfirmedRidePanel={setConfirmedRidePanel} setVehiclePanel={setVehiclePanel} setPanelOpen={setPanelOpen} />
        </div>
        <div ref={confirmedRidePanelRef} className="fixed z-10 bottom-0 bg-white w-full px-3 py-8 translate-y-full">
          <ConfirmedRide setConfirmedRidePanel={setConfirmedRidePanel} setVehicleFound={setVehicleFound} setVehiclePanel={setVehiclePanel} />
        </div>
        <div ref={vehicleFoundPanelRef} className="fixed z-10 bottom-0 bg-white w-full px-3 py-8 translate-y-full">
          <LookingForDriver setVehicleFound={setVehicleFound}/>
        </div>
        <div ref={waitingForDriverPanelRef} className="fixed z-10 bottom-0 bg-white w-full px-3 py-8  pt-3 translate-y-full">
          <WaitingForDriver setWaitingForDriver={setWaitingForDriver} />
        </div>
      </div>
    </div>
  )
}

export default Home