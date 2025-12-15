import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useNavigate} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';

import {newUser, clearErrors} from '../../actions/userActions';
import {NEW_USER_RESET} from '../../constants/userConstants';

const NewPersonnel = () => {
	
	const [user, setUser] = useState({
		name: '',
		contact_number: '',
		email: '',
		password: '',
		role: ''
	});

	const {name, contact_number, email, password, role} = user;

	const [image, setImage] = useState('');
	const [imagePreview, setImagePreview] = useState('/images/user-default.png')

	const roles = ['employee', 'volunteer','veterinarian'];

	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const{error, success, loading} = useSelector(state=>state.newUser);

	useEffect(()=>{
		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
		if(success){
			navigate(`/authorized/personnels`);
			alert.success('RECORD ADDED');
			dispatch({type: NEW_USER_RESET});
		}
	}, [dispatch, alert, success, error, navigate]);

	const submitHandler = (e) => {
		e.preventDefault();

		const formData = new FormData();
		formData.set('name', name);
		formData.set('contact_number', contact_number);
		formData.set('email', email);
		formData.set('password', password);
		formData.set('role', role);
		formData.set('image', image);
		dispatch(newUser(formData));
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

	return(
		<Fragment>
		<MetaData title="ADD | Personnel"/>
		<DashboardHeader/>
			<div className="container-fluid position-relative pt-5" style={{
					backgroundImage: `url("/../images/background-server.png")`,
					backgroundPosition: 'bottom',
					minHeight: '45em',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">ADD</h1>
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
								onChange={onChange}
								disabled={loading ? true:false}
								/>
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
						>ADD</button>
					</form>
				</div>
			</div>
		</Fragment>
	)
}

export default NewPersonnel;