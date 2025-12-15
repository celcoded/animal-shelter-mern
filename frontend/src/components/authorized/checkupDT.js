import React, {Fragment, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {MDBDataTable} from 'mdbreact';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {getCheckupList, updateCheckup, clearErrors} from '../../actions/checkupActions';
import {UPDATE_CHECKUP_RESET} from '../../constants/checkupConstants';
import {VIEW_ANIMAL_RESET} from '../../constants/animalConstants';

const CheckupListDT = () => {
	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const {loading, error, checkupList} = useSelector(state => state.checkupList);
	const {error: updateError, isUpdated} = useSelector(state => state.updateCheckup);
	const {user} = useSelector(state=>state.user);

	useEffect(() => {
		dispatch(getCheckupList());

		if(error){
			alert.error(error);
			dispatch(clearErrors);
		}
		if(updateError){
			alert.error(updateError);
			dispatch(clearErrors);
		}
		if(isUpdated){
			alert.success("HEALTH RECORD UPDATED")
			dispatch({type: UPDATE_CHECKUP_RESET});
			dispatch({type: VIEW_ANIMAL_RESET});
			navigate(`/authorized/checkup-list`);
		}
	}, [dispatch, alert, error, navigate, updateError, isUpdated])

	const rehabilitatedHandler = (id) => {
		dispatch(updateCheckup(id));
	}

	const setCheckupList = () => {
		const data = {
			columns: [
				{
					label: 'IMAGE',
					field: 'image',
				},
				{
					label: 'CATEGORY',
					field: 'category',
					sort: 'asc'
				},
				{
					label: 'ID',
					field: 'id'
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
					label: 'LAST UPDATED',
					field: 'date',
				},
				{
					label: 'HEALTH STATUS',
					field: 'health_status',
				},
				{
					label: 'VETERINARIAN',
					field: 'vet_id',
				},
				{
					label: 'ACTIONS',
					field: 'actions'
				},
			],
			rows: []
		}
		checkupList.forEach(animal=>{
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
				category: animal.category,
				hidden_id: animal._id,
				id: <Link className="link-secondary" to={`/authorized/animal/${animal._id}`}>{animal._id}</Link>,
				name: animal.name,
				gender: animal.gender,
				approx_age: animal.approx_age,
				date: animal.health.date ? new Date(animal.health.date).toLocaleString('en-GB') : "N/A",
				hidden: animal.health.status,
				health_status:
					<Fragment>
						{(animal.health.status === "cleared") ? (
							<p className="text-success fw-bold text-uppercase">{animal.health.status}</p>) : (<p className={animal.health.status === "not cleared" ? "text-warning fw-bold text-uppercase" : "text-danger fw-bold text-uppercase"}>{animal.health.status}</p>)}
					</Fragment>,
				vet_id: <Link className="link-secondary" to={`/authorized/personnel/${animal.health.vet_id}`}>{animal.health.vet_id}</Link>,
				actions:
				user && (user.role === "veterinarian") && (
				<Fragment>
					{animal.health.status === "waiting" ? (
					<div className="d-flex justify-content-center m-auto">
						<Link to={`/authorized/checkup/${animal._id}`} className="btn btn-warning"><span className="bi bi-file-earmark-medical-fill"></span>UPDATE RECORD</Link>
					</div>
					):null}
					{animal.health.status === "not cleared" && (
					<div className="d-flex justify-content-center m-auto">
						<Link to={`/authorized/checkup/${animal._id}/update`} className="btn btn-warning"><span className="bi bi-file-earmark-medical-fill"></span>UPDATE RECORD</Link>
						<button className="btn btn-success" onClick={()=>rehabilitatedHandler(animal._id)}><span className="bi bi-bandaid">REHABILITATED</span></button>
						
						</div>
					)}
				</Fragment>)
			})
		})

		return data;
	}

	return(
		<Fragment>
		<MetaData title="CHECKUP LIST"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
				<Fragment>
				<div className="container-fluid">
					<h1 className="float-end fw-bold">CHECKUP LIST</h1><hr/><br/>
						<MDBDataTable
							data={setCheckupList()}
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

export default CheckupListDT;