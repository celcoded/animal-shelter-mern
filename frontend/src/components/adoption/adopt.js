import React, {Fragment, useEffect} from 'react'

import MetaData from '../layouts/metadata';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {useParams, useNavigate} from 'react-router-dom';
import {newAdoptionData, clearErrors} from '../../actions/adoptionActions'
import {viewAnimalProfile} from '../../actions/animalActions'
import {ALL_ADOPTABLE_ANIMALS_RESET} from '../../constants/animalConstants'
import {NEW_ADOPTION_RESET} from '../../constants/adoptionConstants'

const Adopt = () => {

	const dispatch = useDispatch();
	const alert = useAlert();
	let {id} = useParams();
	let navigate = useNavigate();

	const {loading, error, success} = useSelector(state=>state.newAdoption);
	const {animal} = useSelector(state=>state.viewAnimal);

	useEffect(() => {
		dispatch(viewAnimalProfile(id));
		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
		if(success){
			navigate(`/`);
			alert.success('ADOPTION REQUEST SENT');
			dispatch({type: ALL_ADOPTABLE_ANIMALS_RESET});
			dispatch({type: NEW_ADOPTION_RESET});
		}
	}, [dispatch, alert, error, success, id, navigate]);

	const submitHandler = (e) => {
		e.preventDefault();
		dispatch(newAdoptionData(id));
	}

	return(
		<Fragment>
		<MetaData title="CONFIRMATION | Adoption"/>
			<div className="container-fluid position-relative pt-5" style={{
					backgroundImage: `url('/../images/background-server.png')`,
					backgroundPosition: 'bottom',
					minHeight: '45em',
					backgroundRepeat: 'no-repeat'
				}}>
				<div className="container-md align-self-center bg-white p-5 mb-5" style={{'--bs-bg-opacity': '.2', maxWidth: '600px'}}>
					<h1 className="float-end fw-bold">ADOPTION</h1>
					<hr/>
					<p className="float-none fs-5 fw-light">Confirmation</p>
					<form className="text-black"
						onSubmit={submitHandler}
						>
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
									alt="Animal"
									src={animal && animal.image ? animal.image.url : null}/>
						</div>
							{/*ID*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="ID"
								id="id"
								name="id"
								value={animal._id}
								disabled/>
							<label htmlFor="id">ID</label>
						</div>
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
								id="name"
								name="name"
								value={animal.gender}
								disabled/>
							<label htmlFor="gender">Name</label>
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
						</div>
						<button 
							className="btn btn-secondary"
							type="submit"
							id="button"
							disabled={loading ? true:false}
						>CONFIRM</button>
					</form>
				</div>
			</div>
		</Fragment>
		)
}

export default Adopt;