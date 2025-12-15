import React, {Fragment, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {useParams, Link} from 'react-router-dom';
import {getAdopter, clearErrors} from '../../actions/userActions';

const ViewAdopter = () => {
	const dispatch = useDispatch();
	const alert = useAlert();
	let {id} = useParams();

	const {loading, error, user} = useSelector(state=>state.viewAdopter);

	useEffect(() => {
		dispatch(getAdopter(id));
		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
	}, [dispatch, alert, error, id]);
	return(
		<Fragment>
		<MetaData title="VIEW | Adopter"/>
			<DashboardHeader/>
			{loading ? <Loader/> : (
				user && user.user ? (
					<Fragment>
						<div className="container-fluid position-relative pt-5" style={{
							backgroundImage: `url('/../images/background-server.png')`,
							backgroundPosition: 'bottom',
							minHeight: '45em',
							backgroundRepeat: 'no-repeat'
							}}>
							<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: 'auto'}}>
								<h1 className="float-end fw-bold">VIEW</h1>
								<hr/>
								<p className="float-none fs-5 fw-light">Adopter</p>
								<p className="float-none fw-bold">ID#{user.user._id}</p>

								<div className="text-black">
									<div className="row">
										<div className="col-sm-12 col-lg-6">

											<div className="overflow-hidden rounded-3 d-flex align-items-center m-auto mb-3 bg-secondary"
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
													src={user.user.image.url}
												/>
											</div>
										</div>
										<div className="col-sm-12 col-lg-6">
											{/*NAME*/}
											<div className="form-floating mb-3">
												<input
													className="form-control"
													placeholder="Name"
													id="name"
													name="name"
													value={user.user.name}
													disabled/>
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
													value={user.user.contact_number}
													disabled/>
												<label htmlFor="contact_number">Contact Number</label>
											</div>
											{/*E-MAIL*/}
											<div className="form-floating mb-3">
												<input
													className="form-control"
													placeholder="E-mail Address"
													id="email"
													name="email"
													value={user.user.email}
													disabled/>
												<label htmlFor="email">E-mail Address</label>
											</div>
											{/*STATUS*/}
											<div className="form-floating mb-3">
												<input
													className="form-control text-uppercase"
													placeholder="Status"
													id="status"
													name="status"
													value={user.user.status}
													disabled/>
												<label htmlFor="status">Status</label>
											</div>
										</div>
										<div className="col-12">
											<div className="row p-5 bg-light bg-opacity-50 f-flex justify-content-center rounded-3">
												<h3 className="float-end fw-bold">ADOPTED ANIMALS</h3>
												<hr/>
												<div className="row">
													{user && user.adoptedAnimals.map(animal=>(
														<Fragment key={animal._id}>
															<div className="col m-1">
																<Link to={`/authorized/animal/${animal._id}`} className="overflow-hidden rounded-3 d-flex align-items-center m-auto bg-secondary"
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
				) : null
			)}
		</Fragment>
		)
}

export default ViewAdopter;