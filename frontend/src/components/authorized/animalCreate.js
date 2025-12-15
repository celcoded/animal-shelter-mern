import React, {Fragment, useState, useEffect} from 'react';

import MetaData from '../layouts/metadata';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useNavigate} from 'react-router-dom';
import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';

import {newAnimal, clearErrors} from '../../actions/animalActions';
import {NEW_ANIMAL_RESET} from '../../constants/animalConstants';

const NewAnimal = () => {
	
	const [image, setImage] = useState('');
	const [imagePreview, setImagePreview] = useState('/images/dog-default.png')

	const [animal, setAnimal] = useState({
		category: '',
		breed: '',
		name: '',
		gender: '',
		approx_age: 1,
	});

	const categories=['dog', 'cat'];
	const genders=['male', 'female'];

	const {category, breed, name, gender, approx_age} = animal;

	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const{loading, error, success, animal: newAnimalData} = useSelector(state=>state.newAnimal);
	const{user} = useSelector(state=>state.user);

	useEffect(()=>{
		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}
		if(success){
			if(user && (user.role === "veterinarian")){
				navigate(`/authorized/checkup/${newAnimalData._id}`);
			}
			else{
				navigate(`/authorized/animals`);
			}
			alert.success('ANIMAL ADDED');
			dispatch({type: NEW_ANIMAL_RESET});
		}
	}, [dispatch, alert, error, success, navigate, newAnimalData._id, user])

	const submitHandler = (e) => {
		e.preventDefault();

		const formData = new FormData();
		formData.set('image', image);
		formData.set('name', name);
		formData.set('category', category);
		formData.set('breed', breed);
		formData.set('gender', gender);
		formData.set('approx_age', approx_age);

		dispatch(newAnimal(formData));
	}

	const onChange = e => {
		if(e.target.name === 'image'){
			const reader = new FileReader();
			reader.onload = () => {
				if(reader.readyState === 2){

					setImagePreview(reader.result);
					setImage(reader.result);
				}
			}
			reader.readAsDataURL(e.target.files[0]);
		}
		else{
		setAnimal({...animal, [e.target.name]: e.target.value})
		}
	}

	return(
		<Fragment>
		<MetaData title="ADD | Animal"/>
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
					<p className="float-none fs-5 fw-light">Animal</p>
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
									alt="Animal"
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
							{/*CATEGORY*/}
						<div className="input-group mb-3">
							<select
								className="form-select fs-6"
								id="category"
								name="category"
								value={category}
								disabled={loading ? true:false}
								onChange={onChange}>
								<option value={null}>Category</option>
								{categories.map(category => (
									<option key={category} value={category}>{category}</option>
									))}
							</select>
						</div>
							{/*BREED*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Breed"
								id="breed"
								name="breed"
								value={breed}
								onChange={onChange}
								disabled={loading ? true:false}/>
							<label htmlFor="breed">Breed</label>
						</div>
							{/*NAME*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Name"
								id="name"
								name="name"
								value={name}
								onChange={onChange}
								disabled={loading ? true:false}/>
							<label htmlFor="name">Name</label>
						</div>
							{/*GENDER*/}
						<div className="input-group mb-3">
							<select 
								className="form-select"
								id="gender"
								name="gender"
								value={gender}
								onChange={onChange}
								disabled={loading ? true:false}>
								<option value={null}>Gender</option>
								{genders.map(gender => (
									<option key={gender} value={gender}>{gender}</option>
									))}
							</select>
						</div>
							{/*APPROXIMATE AGE*/}
						<div className="form-floating mb-3">
							<input
								className="form-control"
								placeholder="Approximate Age"
								id="approx_age"
								name="approx_age"
								type="number"
								min="1"
								value={approx_age}
								onChange={onChange}
								disabled={loading ? true:false}/>
							<label htmlFor="approx_age">Approximate Age</label>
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

export default NewAnimal;