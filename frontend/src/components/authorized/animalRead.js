import React, {Fragment, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {useParams, Link} from 'react-router-dom';
import {viewAnimal, clearErrors} from '../../actions/animalActions';

const ViewAnimal = () => {
	const dispatch = useDispatch();
	const alert = useAlert();
	let {id} = useParams();

	const {loading, error, animal} = useSelector(state=>state.viewAnimal);

	useEffect(() => {
		if(animal && animal._id !== id){
			dispatch(viewAnimal(id));
		}
		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
	}, [dispatch, alert, error, id, animal]);

	return(
		<Fragment>
		<MetaData title="VIEW | Animal"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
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
							<p className="float-none fs-5 fw-light">Animal</p>
							<p className="float-none fw-bold">ID#{animal._id}</p>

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
												alt="Animal"
												src={(animal && animal.image) ? (animal.image.url) : ("../../images/dog-default.png"
												)}
											/>
										</div>
									</div>
									<div className="col-sm-12 col-lg-6">
										{/*CATEGORY*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Category"
												id="category"
												name="category"
												value={animal.category}
												disabled/>
											<label htmlFor="category">Category</label>
										</div>
										{/*BREED*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Breed"
												id="breed"
												name="breed"
												value={animal.breed}
												disabled/>
											<label htmlFor="breed">Breed</label>
										</div>
										{/*NAME*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Name"
												id="name"
												name="name"
												value={animal.name}
												disabled/>
											<label htmlFor="name">Name</label>
										</div>
										{/*GENDER*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Gender"
												id="gender"
												name="gender"
												value={animal.gender}
												disabled/>
											<label htmlFor="gender">Gender</label>
										</div>
										{/*APPROX. AGE*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Approx. Age"
												id="approx_age"
												type="number"
												name="approx_age"
												value={animal.approx_age}
												disabled/>
											<label htmlFor="approx_age">Approx. Age</label>
										</div>
									</div><hr/>
									<div className="col-sm-12 col-lg-6">
										<p className="float-none fs-5 fw-light">Health</p>
										{animal.health ? (
											<Fragment>
												<div className="form-floating mb-3">
													<input
														className="form-control text-uppercase"
														placeholder="Status"
														id="health_status"
														name="health_status"
														value={animal.health.status}
														disabled/>
													<label htmlFor="health_status">Status</label>
												</div>
													{(animal.health.vet_id !== undefined) && (
													<Fragment>
														<div className="form-floating mb-3">
															<input
																className="form-control"
																placeholder="Veterinarian ID"
																id="vet_id"
																name="vet_id"
																value={animal.health.vet_id}
																disabled/>
															<label htmlFor="vet_id">Veterinarian ID</label>
														</div>
														<div className="form-floating mb-3">
															<input
																className="form-control"
																placeholder="Veterinarian Name"
																id="vet_name"
																name="vet_name"
																value={animal.health.vet_name}
																disabled/>
															<label htmlFor="vet_name">Veterinarian Name</label>
														</div>
														<div className="form-floating mb-3">
															<input
																className="form-control"
																placeholder="Date"
																id="health_date"
																name="health_date"
																value={new Date(animal.health.date).toLocaleDateString()}
																disabled/>
															<label htmlFor="health_date">Last Updated</label>
														</div>
														<div className="overflow-auto text-wrap" style={{maxHeight: "23em"}}>
															<table className="table table-sm table-striped table-hover table-bordered 
																table-light
																text-secondary">
																<tbody>
																	<tr>
																		<td className="fw-bold table-light">DISEASES AND INJURIES</td>
																	</tr>
																	{animal.health && animal.health.diseasesInjuries.map(diseaseInjury=>(
																		<Fragment key={diseaseInjury.id}>
																			<tr>
																				<td><Link className="nav-link link-secondary" to={`/authorized/disease-injury/${diseaseInjury.id}`}>{diseaseInjury.name}</Link></td>
																			</tr>
																		</Fragment>
																	))}
																	
																</tbody>
															</table>
															</div>
													</Fragment>
													)}
											</Fragment>
										) : (
											<div className="placeholder-glow" aria-hidden="true">
												<span className="placeholder placeholder-lg col-12 py-5 mb-3"></span>
											</div>
										)}
									</div>
									<div className="col-sm-12 col-lg-6">
										<p className="float-none fs-5 fw-light">Adoption</p>
										{animal.adoption ? (
											<Fragment>
												<div className="form-floating mb-3">
													<input
														className="form-control text-uppercase"
														placeholder="Status"
														id="adoption_status"
														name="adoption_status"
														value={animal.adoption.status}
														disabled/>
													<label htmlFor="adoption_status">Status</label>
												</div>
													{(animal.adoption.adopter_id !== undefined) ? (
													<Fragment>
														<div className="form-floating mb-3">
															<input
																className="form-control"
																placeholder="Adopter"
																id="adopter_id"
																name="adopter_id"
																value={animal.adoption.adopter_id}
																disabled/>
															<label htmlFor="adopter_id">Adopter ID</label>
														</div>
														<div className="form-floating mb-3">
															<input
																className="form-control"
																placeholder="Adopter Name"
																id="adopter_name"
																name="adopter_name"
																value={animal.adoption.adopter_name}
																disabled/>
															<label htmlFor="adopter_name">Adopter Name</label>
														</div>
														<div className="form-floating mb-3">
															<input
																className="form-control"
																placeholder="Date"
																id="adoption_date"
																name="adoption_date"
																value={new Date(animal.adoption.date).toLocaleDateString()}
																disabled/>
															<label htmlFor="adoption_date">Last Updated</label>
														</div>
													</Fragment>
													) : null}
											</Fragment>
										) : (
											<div className="placeholder-glow" aria-hidden="true">
												<span className="placeholder placeholder-lg col-12 py-5 mb-3"></span>
											</div>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
				</Fragment>
				)
			}
		</Fragment>
		)
}

export default ViewAnimal;