import React,{useEffect} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import {UserContextData} from '../../context/userContext';
import {useContext} from 'react';

const UserLogout = () => {

    const {setUser} = useContext(UserContextData);
    const navigate = useNavigate();

    axios.get(`${import.meta.env.VITE_BASE_URL}/users/logout`,{
        withCredentials:true,
    }).then((response)=>{
        if(response.status===200){
            setUser(null);
            navigate('/user/login');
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

export default UserLogout