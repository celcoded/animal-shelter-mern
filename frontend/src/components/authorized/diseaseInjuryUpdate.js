import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useNavigate, useParams} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';

import {updateDiseaseInjury, getDiseaseInjury, clearErrors} from '../../actions/diseaseInjuryActions';
import {UPDATE_RECORD_RESET} from '../../constants/diseaseInjuryConstants';
import {VIEW_RECORD_RESET} from '../../constants/diseaseInjuryConstants';

const UpdateDiseaseInjury = () => {
	
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');

	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();
	let {id} = useParams();

	const{error, record} = useSelector(state=>state.viewRecord);
	const{loading, error: updateError, isUpdated} = useSelector(state=>state.record);
	useEffect(()=>{
		if(record && record._id !== id){
			dispatch(getDiseaseInjury(id));
		}
		else{
			setName(record.name);
			setDescription(record.description);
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
			navigate('/authorized/diseases-injuries');
			alert.success('RECORD UPDATED');
			dispatch({type: UPDATE_RECORD_RESET});
			dispatch({type: VIEW_RECORD_RESET});
		}
	}, [dispatch, alert, error, updateError, isUpdated, navigate, record, id])

	const submitHandler = (e) => {
		e.preventDefault();

		const formData = new FormData();
		formData.set('name', name);
		formData.set('description', description);

		dispatch(updateDiseaseInjury(id,formData));
	}

	return(
		<Fragment>
		<MetaData title="UPDATE | Disease and Injury"/>
		<DashboardHeader/>
			<div className="container-fluid position-relative pt-5" style={{
					backgroundImage: `url("/../images/background-server.png")`,
					backgroundPosition: 'bottom',
					minHeight: '45em',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">UPDATE</h1>
					<hr/>
					<p className="float-none fs-5 fw-light">Disease and Injury</p>
					<form className="text-black" onSubmit={submitHandler}>
							{/*NAME*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Name"
								id="name"
								name="name"
								value={name}
								onChange={(e)=>setName(e.target.value)}
								disabled={loading ? true:false}/>
							<label htmlFor="name">Name</label>
						</div>
							{/*DESCRIPTION*/}
						<div className="form-floating mb-3">
							<textarea
								className="form-control"
								placeholder="Description"
								id="description"
								name="description"
								value={description}
								onChange={(e)=>setDescription(e.target.value)}
								disabled={loading ? true:false}
								style={{minHeight: '10em'}}/>
							<label htmlFor="description">Description</label>
						</div>

						<button 
							className="btn btn-secondary"
							type="submit"
							id="button"
							disabled={loading ? true:false}
						>UPDATE</button>
					</form>
				</div>
			</div>
		</Fragment>
		)
}

export default UpdateDiseaseInjury;