import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from '../config/axios'
// import { Children } from 'react'

// Create the UserContext
export const UserContext = createContext();


// Create a provider component
export const UserProvider = ({ children }) => {


    const [user, setUser] = useState(null);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get("/users/auth/me");
                if (response.data.user) {
                    setUser(response.data.user);
                }
            } catch (error) {
                if (error.response?.status !== 401) {
                    console.error("Error checking authentication:", error);
                }
                setUser(null);
            }
        }
        checkAuth();
    }, []);

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );
}
