import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';

import {useNavigate} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {register, adopterGoogleRegister, clearErrors} from '../../actions/userActions';
import {GoogleLogin} from 'react-google-login';
import {REGISTER_ADOPTER_RESET} from '../../constants/userConstants';

const AdopterRegister = () => {

	const [user, setUser] = useState({
		name: '',
		contact_number: '',
		email: '',
		password: ''
	});

	const {name, contact_number, email, password} = user;

	const [image, setImage] = useState('');
	const [imagePreview, setImagePreview] = useState('/images/user-default.png')


	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const{isAuthenticated, error, success, loading} = useSelector(state=>state.user);

	useEffect(()=>{
		if(isAuthenticated){
			navigate('/');
		}
		if(success){
			alert.success('SUCCESSFULLY REGISTERED');
			dispatch({type: REGISTER_ADOPTER_RESET});
		}
		if(error){
			if(error !== "LOGIN TO CONTINUE"){
				alert.error(error);
			}
			dispatch(clearErrors());
		}
	}, [dispatch, alert, error, isAuthenticated, navigate, success]);

	const submitHandler = (e) => {
		e.preventDefault();

		const formData = new FormData();
		formData.set('name', name);
		formData.set('contact_number', contact_number);
		formData.set('email', email);
		formData.set('password', password);
		formData.set('image', image);
		dispatch(register(formData));
	}

	const onChange = e => {
		if(e.target.name === 'image'){
			const reader = new FileReader();

			reader.onload = () => {
				if(reader.readyState === 2){
					setImagePreview(reader.result);
					setImage(reader.result);
				}
			}
			reader.readAsDataURL(e.target.files[0]);
		}
		else{
			setUser({...user, [e.target.name]: e.target.value})
		}
	}

	const GoogleRegisterSuccess = (response) => {
		dispatch(adopterGoogleRegister({tokenId: response.tokenId, googleId: response.googleId}));
	}
	const GoogleRegisterFail = (response) => {
		navigate('/register');
	}

	return(
		<Fragment>
		<MetaData title="REGISTER | Adopter"/>
			<div className="container-fluid position-relative mt-5" style={{
					backgroundImage: `url("./images/background.png")`,
					backgroundPosition: 'bottom',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">REGISTER</h1>
					<hr/>
					<p className="float-none fs-5 fw-light">Adopter</p>
					<form className="text-black" onSubmit={submitHandler}>
							{/*IMAGE*/}
						<div className="overflow-hidden rounded-3 d-flex align-items-center m-auto mb-3 bg-secondary"
							style={{
								width: '10em',
								height: '10em'
							}}>
							<img
								style={{
									maxWidth: '10em',
									maxHeight: 'auto',
								}}
								alt="Adopter"
								src={imagePreview}/>
						</div>
						<div className="input-group mb-3">
							<span className="input-group-text bg-light" id="image_label">Profile Picture</span>
							<input
								className="form-control"
								aria-describedby="image_label"
								type="file"
								name="image"
								id="image"
								onChange={onChange}
								disabled={loading ? true:false}
								/>
						</div>
							{/*NAME*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Name"
								id="name"
								name="name"
								value={name}
								onChange={onChange}
								disabled={loading ? true:false}
								/>
							<label htmlFor="name">Name</label>
						</div>
							{/*CONTACT NUMBER*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Contact Number"
								id="contact_number"
								type="number"
								name="contact_number"
								value={contact_number}
								onChange={onChange}
								disabled={loading ? true:false}
								/>
							<label htmlFor="contact_number">Contact Number</label>
						</div>
							{/*E-MAIL ADDRESS*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="E-mail Address"
								id="email"
								name="email"
								value={email}
								onChange={onChange}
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
								name="password"
								value={password}
								onChange={onChange}
								disabled={loading ? true:false}
								/>
							<label htmlFor="password">Password</label>
						</div>

						<button 
							className="btn btn-secondary"
							type="submit"
							id="button"
							disabled={loading ? true:false}
						>REGISTER</button>

						<GoogleLogin
							className="float-end"
							clientId="895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com"
						    buttonText="REGISTER WITH GOOGLE"
						    onSuccess={GoogleRegisterSuccess}
						    onFailure={GoogleRegisterFail}
						    cookiePolicy={'single_host_origin'}
						/>
					</form>
				</div>
			</div>
		</Fragment>
		)
}

export default AdopterRegister