import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useNavigate, useParams} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';

import {newCheckupData, clearErrors} from '../../actions/checkupActions';
import {viewAnimal} from '../../actions/animalActions';
import {getDiseasesInjuries} from '../../actions/diseaseInjuryActions';
import {NEW_CHECKUP_RESET} from '../../constants/checkupConstants';
import {VIEW_ANIMAL_RESET} from '../../constants/animalConstants';

const UpdateCheckup = () => {

	const dispatch = useDispatch();
	const alert = useAlert();
	let navigate = useNavigate();
	let {id} = useParams();

	const [status, setStatus] = useState('');
	const [diseasesInjuries, setDiseasesInjuries] = useState([]);
	const [otherDiseaseInjury, setOtherDiseaseInjury] = useState('');

	const statusOptions=['cleared', 'not cleared'];

	const {loading: animalLoading, animal} = useSelector(state=>state.viewAnimal);
	const {records} = useSelector(state=>state.records);
	const {loading: checkupLoading, error, success} = useSelector(state=>state.newCheckup);

	useEffect(()=>{
		if(animal && animal._id !== id){
			dispatch(viewAnimal(id))
		}
		if(animal.health){
			setStatus(animal.health.status);
			animal.health.diseasesInjuries.forEach(record=>{
				diseasesInjuries.push(record.id);
			})
		}
		dispatch(getDiseasesInjuries())

		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
		if(success){
			alert.success("HEALTH RECORD UPDATED");
			navigate('/authorized/checkup-list');
			dispatch({type: NEW_CHECKUP_RESET});
			dispatch({type: VIEW_ANIMAL_RESET});
		}

	}, [id, animal, error, success, alert, dispatch, navigate])

	const submitHandler = (e) => {
		e.preventDefault();

		dispatch(newCheckupData(id, status, diseasesInjuries, otherDiseaseInjury));
	}

	const onChange = e => {

		if(e.target.checked === true){
			setDiseasesInjuries([...diseasesInjuries, e.target.id]);
		}
		else{
			const newRecord = (diseaseInjury) => {
				return diseaseInjury !== e.target.id;
			}
			const record = diseasesInjuries.filter(newRecord)
			setDiseasesInjuries(record);
		}
	}

	return(
		<Fragment>
		<MetaData title="NEW | Checkup"/>
		<DashboardHeader/>
		{animalLoading ? <Loader/> : (
			<Fragment>
			<div className="container-fluid position-relative pt-5" style={{
					backgroundImage: `url("/../images/background-server.png")`,
					backgroundPosition: 'bottom',
					minHeight: '45em',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">CHECK UP</h1>
					<hr/>
					<p className="float-none fs-5 fw-light">Update</p>
					<form className="text-black"
					onSubmit={submitHandler}
					>
							{/*CATEGORY*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Category"
								id="category"
								name="category"
								value={animal.category}
								disabled/>
							<label htmlFor="name">Category</label>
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
							{/*APPROXIMATE AGE*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Approximate Age"
								id="approx_age"
								name="approx_age"
								value={animal.approx_age}
								disabled/>
							<label htmlFor="approx_age">Approximate Age</label>
						</div><hr/>
							{/*STATUS*/}
						<div className="input-group mb-3">
							<select
								className="form-select fs-6"
								id="status"
								name="status"
								value={status}
								disabled={checkupLoading ? true:false}
								onChange={(e) => setStatus(e.target.value)}
								>
								<option value="status">Status</option>
								{statusOptions.map(status => (
									<option key={status} value={status}>{status}</option>
									))}
							</select>
						</div>
						<p className="float-none fs-5 fw-light">Diseases and Injuries</p>

							{/*DISEASES AND INJURIES*/}
						<div className="input-group mb-3 d-grid">

							{/*OTHER*/}
							<div className="form-floating mb-3">
								<input
									className="form-control"
									placeholder="Other"
									id="other"
									name="other"
									value={otherDiseaseInjury}
									onChange={(e) => setOtherDiseaseInjury(e.target.value)}
									/>
								<label htmlFor="other">Other</label>
							</div>
							<div className="overflow-auto d-grid" style={{maxHeight: "12em"}}>
							{records.map(diseaseInjury => (
								<Fragment key={diseaseInjury._id}>
								<input type="checkbox" className="btn-check" id={diseaseInjury._id} autoComplete="off"
								checked={diseasesInjuries.includes(diseaseInjury._id)?true:false}
								onChange={onChange}
								/>
								<label className="btn btn-light btn-outline-secondary" htmlFor={diseaseInjury._id}>{diseaseInjury.name}</label>
								</Fragment>
							))}
							</div>
						</div>

						<button 
							className="btn btn-secondary"
							type="submit"
							id="button"
							disabled={checkupLoading ? true:false}
						>CONFIRM</button>
					</form>
				</div>
			</div>
			</Fragment>
			)}
		</Fragment>
		)
}

export default UpdateCheckup;