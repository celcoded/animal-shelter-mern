import React, {Fragment, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {MDBDataTable} from 'mdbreact';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {getAnimals, removeAnimal, clearErrors} from '../../actions/animalActions';
import {REMOVE_ANIMAL_RESET} from '../../constants/animalConstants';

const AnimalsDT = () => {
	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const {loading, error, animals} = useSelector(state => state.animals);
	const {error: removeError, isRemoved} = useSelector(state => state.animal);
	
	useEffect(() => {
		dispatch(getAnimals());

		if(error){
			alert.error(error);
			dispatch(clearErrors);
		}
		if(removeError){
			alert.error(removeError);
			dispatch(clearErrors())
		}
		if(isRemoved){
			alert.success('RECORD DELETED');
			navigate(`/authorized/animals`);
			dispatch({type: REMOVE_ANIMAL_RESET});
		}
	}, [dispatch, alert, error, removeError, isRemoved, navigate])

	const removeAnimalHandler = (id) => {
		dispatch(removeAnimal(id));
	}

	const setAnimals = () => {
		const data = {
			columns: [
				{
					label: 'IMAGE',
					field: 'image',
				},
				{
					label: 'ID',
					field: 'id'
				},
				{
					label: 'CATEGORY',
					field: 'category',
					sort: 'asc'
				},
				{
					label: 'BREED',
					field: 'breed',
					sort: 'asc'
				},
				{
					label: 'NAME',
					field: 'name'
				},
				{
					label: 'GENDER',
					field: 'gender'
				},
				{
					label: 'APPROX. AGE',
					field: 'approx_age'
				},
				{
					label: 'DATE RESCUED',
					field: 'date_added'
				},
				{
					label: 'HEALTH STATUS',
					field: 'health_status',
				},
				{
					label: 'ADOPTION STATUS',
					field: 'adoption_status'
				},
				{
					label: 'ACTIONS',
					field: 'actions'
				},
			],
			rows: []
		}
		animals.forEach(animal=>{
			data.rows.push({
				image: <div className="overflow-hidden rounded-3 d-flex align-items-center m-auto bg-secondary"
						style={{
							width: '110px',
							height: '110px'
							}}
					><img
						style={{
							maxWidth: '110px',
							maxHeight: 'auto',
						}}
						alt="Animal"
						src={animal.image.url}/></div>,
				id: animal._id,
				category: animal.category,
				breed: animal.breed,
				name: animal.name,
				gender: animal.gender,
				approx_age: animal.approx_age,
				date_added: new Date(animal.date_added).toLocaleString('en-GB'),
				hidden_health_status: animal.health.status, 
				hidden_adoption_status:  animal.adoption.status,
				health_status: 
					<Fragment>
						{(animal.health.status === "cleared") ? (
							<p className="text-success fw-bold text-uppercase">{animal.health.status}</p>) : (<p className={animal.health.status === "not cleared" ? "text-warning fw-bold text-uppercase" : "text-danger fw-bold text-uppercase"}>{animal.health.status}</p>)}
					</Fragment>,
				adoption_status: 
					<Fragment>
						{(animal.adoption.status === "adopted") ? (
							<p className="text-success fw-bold text-uppercase">{animal.adoption.status}</p>) : (<p className={animal.adoption.status === "processing" ? "text-warning fw-bold text-uppercase" : "text-danger fw-bold text-uppercase"}>{animal.adoption.status}</p>)}
					</Fragment>,
				actions:
				<Fragment>
					<div className="d-flex justify-content-center m-auto">
						<Link to={`/authorized/animal/${animal._id}`} className="btn btn-info"><span className="bi bi-eye"></span></Link>
						<Link to={`/authorized/animal/${animal._id}/edit`} className="btn btn-warning"><span className="bi bi-pen"></span></Link>
						<button className="btn btn-danger"
							onClick={()=>removeAnimalHandler(animal._id)}>
							<span className="bi bi-trash"></span>
						</button>
					</div>
				</Fragment>
			})
		})

		return data;
	}

	return(
		<Fragment>
		<MetaData title="ANIMALS"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
				<Fragment>
				<div className="container-fluid">
					<h1 className="float-end fw-bold">ANIMALS</h1><hr/>
						<div className="position-sticky top-0 start-0">
							<Link to={`/authorized/animal/new`} className="btn btn-outline-light btn-secondary mx-4 mt-1 rounded"
							><span className="fs-2">ADD</span>
							</Link>
						</div>
						<MDBDataTable
							data={setAnimals()}
							className="overflow-auto"
							striped
							bordered
							hover
							style={{
								background: 'white',
								marginTop: '1em'
							}}
						/>
					</div>
				</Fragment>
			)}
		</Fragment>
		)
}

export default AnimalsDT;