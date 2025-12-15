import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';

import {useNavigate} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {registerPersonnel, personnelGoogleRegister, clearErrors} from '../../actions/userActions';
import {GoogleLogin} from 'react-google-login';
import {REGISTER_PERSONNEL_RESET} from '../../constants/userConstants';

const AdopterRegister = () => {

	const [user, setUser] = useState({
		name: '',
		contact_number: '',
		email: '',
		password: '',
		role: '',
	});

	const {name, contact_number, email, password, role} = user;

	const [image, setImage] = useState('');
	const [imagePreview, setImagePreview] = useState('/images/user-default.png')

	const roles = ['employee', 'volunteer','veterinarian'];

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
			dispatch({type: REGISTER_PERSONNEL_RESET});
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
		formData.set('role', role);
		formData.set('image', image);
		dispatch(registerPersonnel(formData));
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

	const GoogleRegisterVolunteer = (response) => {
		dispatch(personnelGoogleRegister({tokenId: response.tokenId, role: "volunteer", googleId: response.googleId}));
	}
	const GoogleRegisterEmployee = (response) => {
		dispatch(personnelGoogleRegister({tokenId: response.tokenId, role: "employee", googleId: response.googleId}));
	}
	const GoogleRegisterVeterinarian = (response) => {
		dispatch(personnelGoogleRegister({tokenId: response.tokenId, role: "veterinarian", googleId: response.googleId}));
	}
	const GoogleRegisterFail = (response) => {
		navigate('/personnel/register');
	}

	return(
		<Fragment>
		<MetaData title="REGISTER | Personnel"/>
			<div className="container-fluid position-relative mt-5" style={{
					backgroundImage: `url("../images/background.png")`,
					backgroundPosition: 'bottom',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">REGISTER</h1>
					<hr/>
					<p className="float-none fs-5 fw-light">Personnel</p>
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
								alt="Personnel"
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
								disabled={loading ? true:false}
								onChange={onChange}/>
						</div>
							{/*ROLE*/}
						<div className="input-group mb-3">
							<select
								className="form-select fs-6"
								id="role"
								name="role"
								value={role}
								disabled={loading ? true:false}
								onChange={onChange}>
								<option value={null}>Category</option>
								{roles.map(role => (
									<option key={role} value={role}>{role}</option>
									))}
							</select>
						</div>
							{/*NAME*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Name"
								id="name"
								name="name"
								value={name}
								disabled={loading ? true:false}
								onChange={onChange}/>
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
								disabled={loading ? true:false}
								onChange={onChange}/>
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
								disabled={loading ? true:false}
								onChange={onChange}/>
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
								disabled={loading ? true:false}
								onChange={onChange}/>
							<label htmlFor="password">Password</label>
						</div>

						<button 
							className="btn btn-secondary"
							type="submit"
							id="button"
							disabled={loading ? true:false}
						>REGISTER</button>

						<button
							className="btn btn-secondary float-end"
							type="button"
							data-bs-toggle="modal"
							data-bs-target="#roleModal"
							disabled={loading ? true:false}><i className="bi bi-google"></i> REGISTER WITH GOOGLE
						</button>
					</form>

					<div className="modal fade" id="roleModal" tabindex="-1" aria-labelledby="roleModalLabel" aria-hidden="true">
					<div className="modal-dialog modal-dialog-centered">
						<div className="modal-content bg-warning" data-bs-dismiss="modal">
						<GoogleLogin
							className="m-1"
							clientId="895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com"
						    buttonText="VOLUNTEER"
						    onSuccess={GoogleRegisterVolunteer}
						    onFailure={GoogleRegisterFail}
						    cookiePolicy={'single_host_origin'}
						/><GoogleLogin
							className="m-1"
							clientId="895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com"
						    buttonText="EMPLOYEE"
						    onSuccess={GoogleRegisterEmployee}
						    onFailure={GoogleRegisterFail}
						    cookiePolicy={'single_host_origin'}
						/><GoogleLogin
							className="m-1"
							clientId="895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com"
						    buttonText="VETERINARIAN"
						    onSuccess={GoogleRegisterVeterinarian}
						    onFailure={GoogleRegisterFail}
						    cookiePolicy={'single_host_origin'}
						/>
						</div>
					</div>
					</div>
				</div>
			</div>
		</Fragment>
		)
}

export default AdopterRegister