import React, {Fragment, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useParams} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';

import {getDiseaseInjury, clearErrors} from '../../actions/diseaseInjuryActions';

const ViewDiseaseInjury = () => {

	const alert = useAlert();
	const dispatch = useDispatch();
	let {id} = useParams();

	const{loading, error, record} = useSelector(state=>state.viewRecord);

	useEffect(()=>{
		if(record && record._id !== id){
		dispatch(getDiseaseInjury(id));
		}

		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
	}, [dispatch, alert, error, id, record])

	return(
		<Fragment>
		<MetaData title="VIEW | Disease and Injury"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
				<div className="container-fluid position-relative pt-5" style={{
						backgroundImage: `url("/../images/background-server.png")`,
						backgroundPosition: 'bottom',
						minHeight: '45em',
						backgroundRepeat: 'no-repeat'
					}}>
					<div className="container-md align-self-center bg-white p-5 mb-5"
						style={{
							'--bs-bg-opacity': '.2', 
							maxWidth: '600px'
						}}>
						<h1 className="float-end fw-bold">VIEW</h1>
						<hr/>
						<p className="float-none fs-5 fw-light">Disease and Injury</p>
						<p className="float-none fw-bold">ID#{record._id}</p>
						<div className="text-black">
								{/*NAME*/}
							<div className="form-floating mb-3">
								<input
									className="form-control"
									placeholder="Name"
									id="name"
									name="name"
									value={record.name}
									disabled/>
								<label htmlFor="name">Name</label>
							</div>
								{/*DESCRIPTION*/}
							<div className="form-floating mb-3">
								<textarea
									className="form-control"
									placeholder="Description"
									id="description"
									name="description"
									value={record.description}
									disabled
									style={{minHeight: '10em'}}/>
								<label htmlFor="description">Description</label>
							</div>
						</div>
					</div>
				</div>
			)}
		</Fragment>
		)
}

export default ViewDiseaseInjury;