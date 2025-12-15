import React, {Fragment, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {MDBDataTable} from 'mdbreact';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {getPersonnels, removeUser, clearErrors} from '../../actions/userActions';
import {REMOVE_USER_RESET} from '../../constants/userConstants';

const PersonnelsDT = () => {
	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const {loading, error, personnels} = useSelector(state => state.personnels);
	const {error: removeError, isRemoved} = useSelector(state => state.removedUser);
	const {user} = useSelector(state=>state.user);

	
	useEffect(() => {
		dispatch(getPersonnels());

		if(error){
			alert.error(error);
			dispatch(clearErrors);
		}
		if(removeError){
			alert.error(removeError);
			dispatch(clearErrors())
		}
		if(isRemoved){
			dispatch({type: REMOVE_USER_RESET})
			alert.success('RECORD DELETED');
			navigate(`/authorized/personnels`);
		}
	}, [dispatch, alert, error, removeError, isRemoved, navigate])

	const removeUserHandler = (id) => {
		dispatch(removeUser(id));
	}

	const setPersonnels = () => {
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
					label: 'TYPE',
					field: 'type'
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
					label: 'ACTIONS',
					field: 'actions'
				},
			],
			rows: []
		}
		personnels.forEach(personnel=>{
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
						alt="Personnel"
						src={personnel.image.url}/></div>,
				id: personnel._id,
				type: <p className="text-uppercase">{personnel.role}</p>,
				name: personnel.name,
				contact_number: personnel.contact_number,
				email: personnel.email,
				actions:
				<Fragment>
					<div className="d-flex justify-content-center m-auto">
						<Link to={`/authorized/personnel/${personnel._id}`} className="btn btn-info"><span className="bi bi-eye"></span></Link>
						<Link to={`/authorized/personnel/${personnel._id}/edit`} className="btn btn-warning"><span className="bi bi-pen"></span></Link>
						{user && user._id !== personnel._id && (
						<button className="btn btn-danger"
							onClick={()=>removeUserHandler(personnel._id)}>
							<span className="bi bi-trash"></span>
						</button>)}
					</div>
				</Fragment>
			})
		})

		return data;
	}

	return(
		<Fragment>
		<MetaData title="PERSONNELS"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
				<Fragment>
				<div className="container-fluid">
					<h1 className="float-end fw-bold">PERSONNELS</h1><hr/>
						<div className="position-sticky top-0 start-0">
							<Link to={`/authorized/personnel/new`} className="btn btn-outline-light btn-secondary mx-4 mt-1 rounded"
							><span className="fs-2">ADD</span>
							</Link>
						</div>
						<MDBDataTable
							data={setPersonnels()}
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

export default PersonnelsDT;