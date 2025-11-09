import React,{useEffect} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import {CaptainContextData} from '../../context/captainContext';
import {useContext} from 'react';

const CaptainLogout = () => {

    const {setCaptain} = useContext(CaptainContextData);
    const navigate = useNavigate();

    axios.get(`${import.meta.env.VITE_BASE_URL}/captains/logout`,{
        withCredentials:true,
    }).then((response)=>{
        if(response.status===200){
            setCaptain(null);
            navigate('/captain/login');
        }
    });
    

    return (
        <>
            <div className='text-black'>
                Logging out...
            </div>
        </>
    )
}

export default CaptainLogout