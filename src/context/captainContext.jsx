
import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

// CaptainContext provides captain auth/profile state and helpers
export const CaptainContextData = createContext(null);

export const CaptainProvider = ({ children }) => {
	const [captain, setCaptain] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const BASE = import.meta.env.VITE_BASE_URL;

	const fetchProfile = async () => {
		setLoading(true);
		setError(null);
		
        try {
			const res = await axios.get(`${BASE}/captains/profile`, { withCredentials: true });
			// API may return { captain } or the captain object directly
			const data = res.data?.captain || res.data;
			setCaptain(data || null);
			return data;
		} catch (err) {
			setCaptain(null);
			return null;
		} finally {
			setLoading(false);
		}
        
	};

	useEffect(() => {
		fetchProfile();
	}, []);

	const login = async ({ email, password }) => {
		setLoading(true);
		setError(null);
		try {
			const res = await axios.post(
				`${BASE}/captains/login`,
				{ email, password },
				{ withCredentials: true }
			);
			const data = res.data?.captain || res.data?.user || res.data;
			setCaptain(data || null);
			return data;
		} catch (err) {
			setError(err.response?.data || err.message);
			throw err;
		} finally {
			setLoading(false);
		}
	};

	const register = async (payload) => {
		setLoading(true);
		setError(null);
		try {
			const res = await axios.post(`${BASE}/captains/register`, payload, { withCredentials: true });
			const data = res.data?.newCaptain || res.data?.captain || res.data;
			setCaptain(data || null);
			return data;
		} catch (err) {
			setError(err.response?.data || err.message);
			throw err;
		} finally {
			setLoading(false);
		}
	};

	const logout = async () => {
		setLoading(true);
		try {
			await axios.get(`${BASE}/captains/logout`, { withCredentials: true });
		} catch (err) {
			// ignore error but clear local state
		} finally {
			setCaptain(null);
			setLoading(false);
		}
	};

	return (
		<CaptainContextData.Provider
			value={{ captain, setCaptain, loading, error, login, logout, register, fetchProfile }}>
			{children}
		</CaptainContextData.Provider>
	);
};

export const useCaptainContext = () => {
	const ctx = useContext(CaptainContextData);
	if (!ctx) throw new Error('useCaptainContext must be used inside CaptainProvider');
	return ctx;
};

export default CaptainProvider;
