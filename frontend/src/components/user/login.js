import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';

import {useNavigate} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {login, googleLogin, clearErrors} from '../../actions/userActions';
import {GoogleLogin} from 'react-google-login';
import {LOGIN_USER_RESET} from '../../constants/userConstants';

const Login = () => {

	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const{isAuthenticated, error, success, loading} = useSelector(state=>state.user);

	useEffect(()=>{
		if(isAuthenticated){
			navigate('/');
		}
		if(success){
			alert.success('LOGGED IN')
			dispatch({type: LOGIN_USER_RESET});
		}
		if(error){
			if(error !== "LOGIN TO CONTINUE"){
				alert.error(error);
			}
			dispatch(clearErrors());
		}
	}, [dispatch, alert, error, isAuthenticated, navigate])

	const submitHandler = (e) => {
		e.preventDefault();
		dispatch(login(email, password))
	}

	const GoogleLoginSuccess = (response) => {
		dispatch(googleLogin({tokenId: response.tokenId}))
	}
	const GoogleLoginFail = (response) => {
		navigate('/login');
	}

	return(
		<Fragment>
		<MetaData title="LOGIN"/>

			<div className="container-fluid mt-5" style={{
					backgroundImage: `url("./images/background.png")`,
					backgroundPosition: 'bottom',
					height: '43em',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">LOGIN</h1>
					<hr/><br/>
					<form className="text-black" onSubmit={submitHandler}>
							{/*E-MAIL ADDRESS*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="E-mail Address"
								id="email"
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								disabled={loading ? true:false}
								/>
							<label htmlFor="email">E-mail Address</label>
						</div>
							{/*PASSWORD*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Password"
								id="password"
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								disabled={loading ? true:false}
								/>
							<label htmlFor="password">Password</label>
						</div>

						<button 
							className="btn btn-secondary me-3"
							type="submit"
							id="login_button"
							disabled={loading ? true:false}
						>LOGIN</button>

						<GoogleLogin
							className="float-end"
							clientId="895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com"
						    buttonText="LOGIN WITH GOOGLE"
						    onSuccess={GoogleLoginSuccess}
						    onFailure={GoogleLoginFail}
						    cookiePolicy={'single_host_origin'}
						/>
					</form>
				</div>
			</div>
		</Fragment>
		)
}

export default Login