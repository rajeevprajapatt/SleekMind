import React, { useContext } from "react";
import { UserContext } from "../context/user-context";
import { Navigate } from "react-router-dom";

const UserAuth = ({ children }) => {
    const { user, loading } = useContext(UserContext);

    // Wait until authentication check is complete
    if (loading) {
        return <div>Loading...</div>;
    }

    // If user is not authenticated, redirect
    if (!user) {
        return <Navigate to="/" replace />;
    }

    // If authenticated, allow access
    return children;
};

export default UserAuth;