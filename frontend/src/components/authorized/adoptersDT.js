import React, {Fragment, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {MDBDataTable} from 'mdbreact';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {getAdopters, removeUser, deactivateAdopter, activateAdopter, clearErrors} from '../../actions/userActions';
import {REMOVE_USER_RESET, DEACTIVATE_ADOPTER_RESET, ACTIVATE_ADOPTER_RESET} from '../../constants/userConstants';

const AdoptersDT = () => {
	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const {loading, error, adopters} = useSelector(state => state.adopters);
	const {error: removeError, isRemoved} = useSelector(state => state.removedUser);
	const {error: updateError, isDeactivated, isActivated} = useSelector(state => state.statusAdopter);
	const {user} = useSelector(state=>state.user);

	useEffect(() => {
		dispatch(getAdopters());

		if(error){
			alert.error(error);
			dispatch(clearErrors);
		}
		if(updateError){
			alert.error(updateError);
			dispatch(clearErrors())
		}
		if(removeError){
			alert.error(removeError);
			dispatch(clearErrors())
		}
		if(isRemoved){
			dispatch({type: REMOVE_USER_RESET})
			alert.success('RECORD DELETED');
			navigate(`/authorized/adopters`);
		}
		if(isDeactivated){
			alert.success('ADOPTER DEACTIVATED');
			dispatch({type: DEACTIVATE_ADOPTER_RESET})
			navigate(`/authorized/adopters`);
		}
		if(isActivated){
			alert.success('ADOPTER ACTIVATED');
			dispatch({type: ACTIVATE_ADOPTER_RESET})
			navigate(`/authorized/adopters`);
		}
	}, [dispatch, alert, error, updateError, removeError, isRemoved, isDeactivated, isActivated, navigate])

	const removeUserHandler = (id) => {
		dispatch(removeUser(id));
	}
	const deactivateAdopterHandler = (id) => {
		dispatch(deactivateAdopter(id));
	}
	const activateAdopterHandler = (id) => {
		dispatch(activateAdopter(id));
	}

	const setAdopters = () => {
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
					label: 'NAME',
					field: 'name'
				},
				{
					label: 'CONTACT NUMBER',
					field: 'contact_number'
				},
				{
					label: 'E-MAIL ADDRESS',
					field: 'email'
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
		adopters.forEach(adopter=>{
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
						alt="Adopter"
						src={adopter.image.url}/></div>,
				id: adopter._id,
				name: adopter.name,
				contact_number: adopter.contact_number,
				email: adopter.email,
				hidden: adopter.status,
				status: 
					<Fragment>
						{(adopter.status === "active") ? (
							<p className="text-success fw-bold text-uppercase">{adopter.status}</p>) : (<p className="text-danger fw-bold text-uppercase">{adopter.status}</p>)}
					</Fragment>,
				actions:
				<Fragment>
					<div className="d-flex justify-content-center m-auto">
						<Link to={`/authorized/adopter/${adopter._id}`} className="btn btn-info"><span className="bi bi-eye"></span></Link>
						{user && user.role === 'admin' && (<Link to={`/authorized/adopter/${adopter._id}/edit`} className="btn btn-warning"><span className="bi bi-pen"></span></Link>)}
						{(adopter.status === "active") ? (
							<button className="btn btn-outline-danger"
								onClick={()=>deactivateAdopterHandler(adopter._id)}><span className="bi bi-lock-fill"></span></button>) : (
							<button className="btn btn-outline-success"
								onClick={()=>activateAdopterHandler(adopter._id)}
							><span className="bi bi-unlock-fill"></span></button>)}
						
							<button className="btn btn-danger"
								onClick={()=>removeUserHandler(adopter._id)}>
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
		<MetaData title="ADOPTERS"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
				<Fragment>
				<div className="container-fluid">
					<h1 className="float-end fw-bold">ADOPTERS</h1><hr/>
						{user && user.role === 'admin' ? (<div className="position-sticky top-0 start-0">
							<Link to={`/authorized/adopter/new`} className="btn btn-outline-light btn-secondary mx-4 mt-1 rounded"
							><span className="fs-2">ADD</span>
							</Link>
						</div>):<br/>}
						<MDBDataTable
							data={setAdopters()}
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