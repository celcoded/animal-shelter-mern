import React, {Fragment, useEffect, useState} from 'react';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {Link, useNavigate} from 'react-router-dom';
import {getAdopterProfile, updateAdopterProfile, getUser, clearErrors} from '../../actions/userActions';
import {UPDATE_ADOPTER_PROFILE_RESET} from '../../constants/userConstants';

const AdopterProfile = () => {
	const dispatch = useDispatch();
	const alert = useAlert();
	const navigate = useNavigate();

	const {loading, user} = useSelector(state=>state.user);
	const {user: animals} = useSelector(state=>state.viewAdopter);
	const {loading: updateLoading, error, isUpdated} = useSelector(state=>state.updateAdopterProfile);

	const [image, setImage] = useState('');
	const [imagePreview, setImagePreview] = useState('');

	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [contact_number, setContactNumber] = useState(0);
	const [password, setPassword] = useState('');

	const [viewMode, setViewMode] = useState(true);
	const [changePassword, setChangePassword] = useState(false);

	useEffect(() => {
		if(error){
			alert.error(error);
			dispatch(clearErrors());
			setViewMode(true);
			setChangePassword(false);
			setPassword('');
		}
		if(isUpdated){
			alert.success('PROFILE UPDATED');
			dispatch({type: UPDATE_ADOPTER_PROFILE_RESET});
			dispatch(getUser());
			navigate('/adopter/profile');
		}
		if(user && user._id){
			dispatch(getAdopterProfile(user._id));
			setName(user.name);
			setEmail(user && user.email);
			setContactNumber(user && user.contact_number);
			setImagePreview(user && user.image && user.image.url);
		}
	}, [dispatch, alert, navigate, user, error, isUpdated]);

	const cancelHandler = () => {
		setChangePassword(false);
		setPassword('');
	}

	const onChange = e => {
		const reader = new FileReader();
		reader.onload = () => {
			if(reader.readyState === 2){
				setImagePreview(reader.result);
				setImage(reader.result);
			}
		}
		reader.readAsDataURL(e.target.files[0]);
	}

	const submitHandler = (e) => {
		e.preventDefault();

		const formData = new FormData();
		if(changePassword === true){
			formData.set('password', password);
		}

		formData.set('name', name);
		formData.set('contact_number', contact_number);
		formData.set('email', email);
		formData.set('image', image);
		dispatch(updateAdopterProfile(formData));
	}

	return(
		<Fragment>
		<MetaData title="PROFILE | adopter"/>
			{loading ? <Loader/> : (
				(user && animals && (
				<Fragment>
					<div className="container-fluid position-relative pt-5" style={{
						backgroundImage: `url('/../images/background-server.png')`,
						backgroundPosition: 'bottom',
						minHeight: '45em',
						backgroundRepeat: 'no-repeat'
						}}>
						<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: 'auto'}}>
							<h1 className="float-end fw-bold">PROFILE</h1>
							<hr/>
							<p className="float-none fs-5 fw-light">Adopter</p>
							<p className="float-none fw-bold">ID#{user._id}</p>

							<div className="text-black">
								<div className="row">
									<div className="col-sm-12 col-lg-6">

										<div className="overflow-hidden rounded-3 d-flex align-items-center m-auto mb-3 bg-secondary position-relative"
											style={{
												width: '20em',
												height: '20em'
											}}>
											<img
												style={{
													maxWidth: '20em',
													maxHeight: 'auto',
												}}
												alt="Adopter"
												src={imagePreview}
											/>
										</div>

									</div>
									<div className="col-sm-12 col-lg-6">
									<form onSubmit={submitHandler}>
										{/*IMAGE*/}
										<input
											className="form-control mb-3"
											aria-describedby="image_label"
											type="file"
											id="image"
											name="image"
											hidden={viewMode?true:false}
											onChange={onChange}
											disabled={updateLoading?true:viewMode}/>
										{/*NAME*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Name"
												id="name"
												name="name"
												value={name}
												onChange={(e) =>setName(e.target.value)}
												disabled={updateLoading?true:viewMode}/>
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
												onChange={(e) =>setContactNumber(e.target.value)}
												disabled={updateLoading?true:viewMode}/>
											<label htmlFor="contact_number">Contact Number</label>
										</div>
										{/*E-MAIL*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="E-mail Address"
												id="email"
												name="email"
												value={email}
												onChange={(e) =>setEmail(e.target.value)}
												disabled={updateLoading?true:(user.googleId?true:viewMode)}/>
											<label htmlFor="email">E-mail Address</label>
										</div>
										{/*STATUS*/}
										<div className="form-floating mb-3">
											<input
												className="form-control text-uppercase"
												placeholder="Status"
												id="status"
												name="status"
												value={user.status}
												disabled/>
											<label htmlFor="status">Status</label>
										</div>
										{/*PASSWORD*/}
										<div className="form-floating mb-3">
											<input
												className="form-control text-uppercase"
												placeholder="Password"
												type="password"
												id="password"
												name="password"
												value={password}
												hidden={!changePassword}
												onChange={(e) =>setPassword(e.target.value)}
												disabled={updateLoading?true:(viewMode?true:!changePassword)}/>
											<label htmlFor="password" 
												hidden={!changePassword}>Password</label>
											<div className="float-end btn btn-secondary btn-outline-light" 
												hidden={viewMode?true:(user.googleId?true:changePassword)} disabled={updateLoading} onClick={()=>setChangePassword(true)}>CHANGE PASSWORD</div><div className="float-end btn btn-secondary btn-outline-light" 
												hidden={!changePassword} disabled={updateLoading} onClick={()=>cancelHandler()}>CANCEL CHANGE PASSWORD</div>
										</div>
										<button 
											className="btn btn-secondary mb-3"
											type="submit"
											id="button"
											hidden={viewMode?true:false}
											disabled={updateLoading?true:false}
											onClick={()=>setViewMode(true)}
										>SAVE</button>
									</form>
									<button 
										type="button"
										className="btn btn-warning mb-3"
										hidden={viewMode?false:true}
										disabled={updateLoading?true:false}
										onClick={()=>setViewMode(false)}
									>EDIT PROFILE</button>
									</div>
									<div className="col-12">
										<div className="row p-5 bg-light bg-opacity-50 f-flex justify-content-center rounded-3">
											<h3 className="float-end fw-bold">ADOPTED ANIMALS</h3>
											<hr/>
											<div className="row">
												{animals && animals.adoptedAnimals && animals.adoptedAnimals.map(animal=>(
													<Fragment key={animal._id}>
														<div className="col m-1">
															<Link to={`/animal/${animal._id}`} className="overflow-hidden rounded-3 d-flex align-items-center m-auto bg-secondary"
																style={{
																	width: '110px',
																	height: '110px'
																	}}
															><img className="adoptedAnimals"
																style={{
																	maxWidth: '110px',
																	maxHeight: 'auto',
																}}
																alt="Animal"
																src={animal.image.url}/></Link>
															<p className="text-center fw-bold">{animal.name}</p>
														</div>
													</Fragment>
												))}
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</Fragment>
				))
			)}
		</Fragment>
		)
}

export default AdopterProfile;