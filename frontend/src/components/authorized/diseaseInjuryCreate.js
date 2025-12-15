import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useNavigate} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';

import {newDiseaseInjury, clearErrors} from '../../actions/diseaseInjuryActions';
import {NEW_RECORD_RESET} from '../../constants/diseaseInjuryConstants';

const NewDiseaseInjury = () => {
	
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');

	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const{loading, error, success} = useSelector(state=>state.newRecord);

	useEffect(()=>{
		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
		if(success){
			navigate('/authorized/diseases-injuries');
			alert.success('RECORD ADDED');
			dispatch({type: NEW_RECORD_RESET});
		}
	}, [dispatch, alert, error, success, navigate])

	const submitHandler = (e) => {
		e.preventDefault();

		const formData = new FormData();
		formData.set('name', name);
		formData.set('description', description);

		dispatch(newDiseaseInjury(formData));
	}

	return(
		<Fragment>
		<MetaData title="ADD | Disease and Injury"/>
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
								style={{minHeight: '10em'}}
								disabled={loading ? true:false}/>
							<label htmlFor="description">Description</label>
							<p className="float-end fw-light"><small>{description.length}/1000</small></p>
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

export default NewDiseaseInjury;