import React, {Fragment, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {useParams} from 'react-router-dom';
import {getPersonnel, clearErrors} from '../../actions/userActions';

const ViewPersonnel = () => {
	const dispatch = useDispatch();
	const alert = useAlert();
	let {id} = useParams();

	const {loading, error, user} = useSelector(state=>state.viewPersonnel);

	useEffect(() => {
		if(user && user._id !== id){
			dispatch(getPersonnel(id));
		}
		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
	}, [dispatch, alert, error, id, user]);
	
	return(
		<Fragment>
		<MetaData title="VIEW | Personnel"/>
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
							<p className="float-none fs-5 fw-light">Personnel</p>
							<p className="float-none fw-bold">ID#{user._id}</p>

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
												alt="Personnel"
												src={(user.image) ? (user.image.url) : ("../../images/user-default.png"
												)}
											/>
										</div>
									</div>
									<div className="col-sm-12 col-lg-6">
										{/*ROLE*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Role"
												id="role"
												name="role"
												value={user.role}
												disabled/>
											<label htmlFor="role">Role</label>
										</div>
										{/*NAME*/}
										<div className="form-floating mb-3">
											<input
												className="form-control"
												placeholder="Name"
												id="name"
												name="name"
												value={user.name}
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
												value={user.contact_number}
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
												value={user.email}
												disabled/>
											<label htmlFor="email">E-mail Address</label>
										</div>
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

export default ViewPersonnel;