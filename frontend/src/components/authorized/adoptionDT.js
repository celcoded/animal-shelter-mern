import React, {Fragment, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {MDBDataTable} from 'mdbreact';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {getAdoptionList, updateAdoption, clearErrors} from '../../actions/adoptionActions';
import {UPDATE_ADOPTION_RESET} from '../../constants/adoptionConstants';
import {VIEW_ANIMAL_RESET} from '../../constants/animalConstants';

const AdoptersDT = () => {
	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const {loading, error, adoptionList} = useSelector(state => state.adoptionList);
	const {loading: updateLoading, error: updateError, isUpdated} = useSelector(state => state.updateAdoption);
	
	useEffect(() => {
		dispatch(getAdoptionList());

		if(error){
			alert.error(error);
			dispatch(clearErrors);
		}
		if(updateError){
			alert.error(updateError);
			dispatch(clearErrors);
		}
		if(isUpdated){
			alert.success(isUpdated.message);
			dispatch({type: UPDATE_ADOPTION_RESET});
			dispatch({type: VIEW_ANIMAL_RESET});
			navigate(`/authorized/adoption-list`);
		}
	}, [dispatch, alert, error, navigate, isUpdated, updateError])

	const approveAdoptionHandler = (id) => {
		dispatch(updateAdoption(id, {status: "adopted"}));
		navigate(`/authorized/adoption-list`);
	}
	const disapproveAdoptionHandler = (id) => {
		dispatch(updateAdoption(id, {status: "rejected"}));
		navigate(`/authorized/adoption-list`);
	}

	const setAdoptionList = () => {
		const data = {
			columns: [
				{
					label: 'IMAGE',
					field: 'animal_image',
				},
				{
					label: 'Animal ID',
					field: 'animal_id'
				},
				{
					label: 'ANIMAL NAME',
					field: 'animal_name'
				},
				{
					label: 'Adopter ID',
					field: 'adopter_id'
				},
				{
					label: 'ADOPTER NAME',
					field: 'adopter_name'
				},
				{
					label: 'LAST UPDATED',
					field: 'date'
				},
				{
					label: 'STATUS',
					field: 'status'
				},
				{
					label: 'ACTIONS',
					field: 'actions'
				},
			],
			rows: []
		}
		adoptionList.forEach(adoption=>{
			data.rows.push({
				animal_image: <div className="overflow-hidden rounded-3 d-flex align-items-center m-auto bg-secondary"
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
						src={adoption.image.url}/></div>,
				hidden_id: adoption._id,
				hidden_adopter_id: adoption.adoption.adopter_id,
				animal_id: <Link className="link-secondary" to={`/authorized/animal/${adoption._id}`}>{adoption._id}</Link>,
				animal_name: adoption.name,
				adopter_id: <Link className="link-secondary" to={`/authorized/adopter/${adoption.adoption.adopter_id}`}>{adoption.adoption.adopter_id}</Link>,
				adopter_name: adoption.adoption.adopter_name,
				date: new Date(adoption.adoption.date).toLocaleString('en-GB'),
				hidden: adoption.adoption.status, 
				status: 
					<Fragment>
						{(adoption.adoption.status === "adopted") ? (
							<p className="text-success fw-bold text-uppercase">approved</p>) : (<p className="text-danger fw-bold text-uppercase">{adoption.adoption.status}</p>)}
					</Fragment>,
				actions:
				<Fragment>
					<div className="d-flex justify-content-center m-auto">
						{(adoption.adoption.status === "processing") && (
							<Fragment>
							<button className="btn btn-success"
								disabled = {updateLoading ? true : false}
								onClick={() => approveAdoptionHandler(adoption._id)}>APPROVE</button>
							<button className="btn btn-warning"
								disabled = {updateLoading ? true : false}
								onClick={() => disapproveAdoptionHandler(adoption._id)}
							>REJECT</button>
							</Fragment>)
							}
					</div>
				</Fragment>
			})
		})

		return data;
	}

	return(
		<Fragment>
		<MetaData title="APPLICATIONS | Adoption"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
				<Fragment>
				<div className="container-fluid">
					<h1 className="float-end fw-bold">ADOPTION APPLICATIONS</h1><hr/><br/>
						<MDBDataTable
							data={setAdoptionList()}
							className="overflow-auto"
							striped
							bordered
							hover
							style={{
								background: 'white',
								marginTop: '1em',
							}}
						/>
					</div>
				</Fragment>
			)}
		</Fragment>
		)
}

export default AdoptersDT;