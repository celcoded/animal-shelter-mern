import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useNavigate, useParams} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';

import {updateUser, getPersonnel, getUser, clearErrors} from '../../actions/userActions';
import {UPDATE_USER_RESET, GET_PERSONNEL_RESET} from '../../constants/userConstants';

const UpdatePersonnel = () => {
	
	const [image, setImage] = useState('');
	const [imagePreview, setImagePreview] = useState('/images/user-default.png');

	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [contact_number, setContactNumber] = useState('');
	const [role, setRole] = useState('');

	const roles = ['employee', 'volunteer','veterinarian'];

	const alert = useAlert();
	const dispatch = useDispatch();
	let {id} = useParams();
	let navigate = useNavigate();

	const {loading, error, user} = useSelector(state=>state.viewPersonnel);
	const {loading: updateLoading, error: updateError, isUpdated} = useSelector(state=>state.updateUser);

	useEffect(()=>{
		if(user && user._id !== id){
			dispatch(getPersonnel(id));
		} else{
			setName(user.name);
			setEmail(user.email);
			setContactNumber(user.contact_number);
			setRole(user.role);
			setImagePreview(user.image.url);
		}

		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
		if(updateError){
			alert.error(updateError);
			dispatch(clearErrors());
		}
		if(isUpdated){
			navigate('/authorized/personnels');
			alert.success('PERSONNEL UPDATED');
			dispatch({type: UPDATE_USER_RESET});
			dispatch({type: GET_PERSONNEL_RESET});
			dispatch(getUser());
		}
	}, [dispatch, alert, error, updateError, isUpdated, navigate, user, id])

	const submitHandler = (e) => {
		e.preventDefault();

		const formData = new FormData();
		formData.set('name', name);
		formData.set('contact_number', contact_number);
		formData.set('email', email);
		formData.set('role', role);
		formData.set('image', image);
		dispatch(updateUser(id, formData));
	}

	const onChange = e => {
		setImagePreview([]);
		setImage([]);

		const reader = new FileReader();
		reader.onload = () => {
			if(reader.readyState === 2){
				setImagePreview(reader.result);
				setImage(reader.result);
			}
		}
		reader.readAsDataURL(e.target.files[0]);
	}

	return(
		<Fragment>
		<MetaData title="UPDATE | Personnel"/>
		<DashboardHeader/>
			<div className="container-fluid position-relative pt-5" style={{
					backgroundImage: `url('/../images/background-server.png')`,
					backgroundPosition: 'bottom',
					minHeight: '45em',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">UPDATE</h1>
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
							<span className="input-group-text bg-light" id="image_label">Picture</span>
							<input
								className="form-control"
								aria-describedby="image_label"
								type="file"
								id="image"
								name="image"
								onChange={onChange}
								disabled={loading ? true:false}/>
						</div>
							{/*NAME*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Name"
								id="name"
								name="name"
								value={name}
								onChange={(e) =>setName(e.target.value)}
								disabled={loading ? true:false}/>
							<label htmlFor="name">Name</label>
						</div>
							{/*TYPE*/}
						<div className="input-group mb-3">
							<select
								className="form-select fs-6"
								id="role"
								name="role"
								value={role}
								disabled={loading ? true:false}
								onChange={(e) =>setRole(e.target.value)}>
								<option value={null}>Type</option>
								{roles.map(role => (
									<option key={role} value={role}>{role}</option>
									))}
							</select>
						</div>
							{/*CONTACT NUMBER*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Contact_number"
								id="contact_number"
								type="number"
								name="contact_number"
								value={contact_number}
								onChange={(e) =>setContactNumber(e.target.value)}
								disabled={loading ? true:false}/>
							<label htmlFor="contact_number">Contact_number</label>
						</div>
							{/*EMAIL*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="E-mail Address"
								id="email"
								name="email"
								value={email}
								onChange={(e) =>setEmail(e.target.value)}
								disabled={loading ? true:false}/>
							<label htmlFor="email">E-mail Address</label>
						</div>

						<button 
							className="btn btn-secondary"
							type="submit"
							id="button"
							disabled={updateLoading ? true:false}
						>UPDATE</button>
					</form>
				</div>
			</div>
		</Fragment>
		)
}

export default UpdatePersonnel;