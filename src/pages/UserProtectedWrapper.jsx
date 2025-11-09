import React, { useContext, useState, useEffect } from 'react';
import { UserContextData } from '../context/userContext';
import { useNavigate, Navigate } from 'react-router-dom';
import axios from 'axios';

const UserProtectedWrapper = ({
    children
}) => {

    const { user, setUser } = useContext(UserContextData);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        let mounted = true;

        const checkAuth = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
                    withCredentials: true,
                });

                if (!mounted) return;
                if (res?.data) {
                
                    setUser(res.data.user || res.data);
                    setLoading(false);
                    return;
                }
            } catch (error) {
                
                if (!mounted) return;
                setLoading(false);
                return;
            }

            if (mounted) {
                setLoading(false);
            }
        };

        checkAuth();

        return () => {
            mounted = false;
        };
    }, [navigate, setUser]);
    
    
    if (loading) {
        return <div className='text-black'>Loading...</div>;
    }

    if (!user || !user.email) {
        // Use <Navigate> to avoid updating navigation during render
        return <Navigate to="/user/login" replace />;
    }
    return (
        <>
            {children}
        </>
    )
}

export default UserProtectedWrapper
