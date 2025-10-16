import React, { use } from 'react';
import { AuthContext } from '../context/Authcontext/Authcontext';
import { Navigate, useLocation } from 'react-router';

const PriveteRoutes = ({children}) => {

    const {user, loading} = use(AuthContext)

    const location = useLocation()

    if(loading){
        return <span className="loading loading-dots loading-xl"></span>
    }

    if(user){
        return children
    }

    return <Navigate state={location?.pathname} to="/login"></Navigate>;
};

export default PriveteRoutes;