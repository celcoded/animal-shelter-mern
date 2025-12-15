import React, {Fragment, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {MDBDataTable} from 'mdbreact';

import MetaData from '../layouts/metadata';
import Loader from '../layouts/loader';
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {useAlert} from 'react-alert';
import {useDispatch, useSelector} from 'react-redux';
import {getDiseasesInjuries, removeDiseaseInjury, clearErrors} from '../../actions/diseaseInjuryActions';
import {REMOVE_RECORD_RESET} from '../../constants/diseaseInjuryConstants';

const DiseasesInjuriesDT = () => {
	const alert = useAlert();
	const dispatch = useDispatch();
	let navigate = useNavigate();

	const {loading, error, records} = useSelector(state => state.records);
	const {error: removeError, isRemoved} = useSelector(state => state.record);

	useEffect(() => {
		dispatch(getDiseasesInjuries());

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
			navigate(`/authorized/diseases-injuries`);
			dispatch({type: REMOVE_RECORD_RESET})
		}
	}, [dispatch, alert, error, removeError, isRemoved, navigate])

	const removeDiseaseInjuryHandler = (id) => {
		dispatch(removeDiseaseInjury(id));
	}

	const setDiseasesInjuries = () => {
		const data = {
			columns: [
				{
					label: 'ID',
					field: 'id'
				},
				{
					label: 'NAME',
					field: 'name'
				},
				{
					label: 'DESCRIPTION',
					field: 'description'
				},
				{
					label: 'ACTIONS',
					field: 'actions'
				},
			],
			rows: []
		}
		records.forEach(record=>{
			data.rows.push({
				id: record._id,
				name: record.name,
				description: 
				<Fragment>
					<p className=" d-inline-block text-truncate" style={{maxWidth: '30em'}}>{record.description}</p>
				</Fragment>,
				actions:
				<Fragment>
					<div className="d-flex justify-content-center m-auto">
						<Link to={`/authorized/disease-injury/${record._id}`} className="btn btn-info"><span className="bi bi-eye"></span></Link>
						<Link to={`/authorized/disease-injury/${record._id}/edit`} className="btn btn-warning"><span className="bi bi-pen"></span></Link>
						<button className="btn btn-danger"
							onClick={()=>removeDiseaseInjuryHandler(record._id)}>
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
		<MetaData title="DISEASES AND INJURIES"/>
		<DashboardHeader/>
			{loading ? <Loader/> : (
				<div className="container-fluid">
					<h1 className="float-end fw-bold">DISEASES AND INJURIES</h1><hr/>
						<div className="position-sticky top-0 start-0">
							<Link to={`/authorized/disease-injury/new`} className="btn btn-outline-light btn-secondary mx-4 mt-1 rounded"
							><span className="fs-2">ADD</span>
							</Link>
						</div>
						<MDBDataTable
							data={setDiseasesInjuries()}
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
			)}
		</Fragment>
		)
}

export default DiseasesInjuriesDT;