import React, {Fragment} from 'react';
import {Navigate} from 'react-router-dom';
import {useSelector} from 'react-redux';
import Loader from '../layouts/loader';

const ProtectedRoute = ({children, isAuth=false, isAdopter=false, isVet=false}) => {
	const {isAuthenticated, loading, user} = useSelector(state=>state.user);
	const personnelRoles = ['volunteer','veterinarian','employee','admin']
	if(loading === false){
		if(isAuthenticated === false){
			return <Navigate to='/login'/>
		}
		if(isAuth === true && (!personnelRoles.includes(user.role))){
			return <Navigate to="/"/>
		}
		if(isAdopter === true && (user.role !== 'adopter')){
			return <Navigate to="/"/>
		}
		if(isVet === true && (user.role !== 'veterinarian' && user.role !== 'admin')){
			return <Navigate to="/"/>
		}
		return children
	}
	return <Loader/>
}

export default ProtectedRoute;