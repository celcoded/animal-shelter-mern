import React, {Fragment, useState, useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useAlert} from 'react-alert'
import MetaData from '../layouts/metadata'
import DashboardHeader from '../../components/layouts/dashboardHeader';

import {BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer} from 'recharts'
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css"

import {getAdoptedAnimalsChart, getRescuedAnimalsChart, clearErrors} from '../../actions/animalActions'
import {GET_AA_CHART_RESET, GET_RA_CHART_RESET} from '../../constants/animalConstants'

const Dashboard = () => {

	const alert = useAlert();
	const dispatch = useDispatch();

	const [adoptionStartDate, setAdoptionStartDate] = useState(new Date());
	const [adoptionEndDate, setAdoptionEndDate] = useState(new Date());
	const [rescueStartDate, setRescueStartDate] = useState(new Date());
	const [rescueEndDate, setRescueEndDate] = useState(new Date());

	const [AAyearly, setAAyearly] = useState(false);
	const [RAyearly, setRAyearly] = useState(false);

	const {error: AAerror, animalsChart: AAChart} = useSelector(state => state.AAChart);
	const {error: RAerror, animalsChart: RAChart} = useSelector(state => state.RAChart);

	useEffect(() => {
		if(AAerror){
			alert.error(AAerror)
			dispatch(clearErrors());
			dispatch({type: GET_AA_CHART_RESET});
		}
		if(RAerror){
			alert.error(RAerror)
			dispatch(clearErrors());
			dispatch({type: GET_RA_CHART_RESET});
		}
	},[AAerror, RAerror, alert, dispatch])

	const AAdateChanged = (ASdate, AEdate) => {
		let year = new Date(AEdate).getFullYear();

		setAdoptionStartDate(ASdate);
		setAdoptionEndDate(AEdate);
		console.log(AAyearly);

		if(AAyearly === true){
			dispatch(getAdoptedAnimalsChart(new Date(ASdate).setHours(0,0,0,0), new Date(year,11,31).setHours(23,59,59,9999999), AAyearly));
		}
		else{	
			dispatch(getAdoptedAnimalsChart(new Date(ASdate).setHours(0,0,0,0), new Date(AEdate).setHours(23,59,59,9999999), AAyearly));
		}
	}
	const RAdateChanged = (RSdate, REdate) => {
		let year = new Date(REdate).getFullYear();

		setRescueStartDate(RSdate);
		setRescueEndDate(REdate);
		console.log(RAyearly);

		if(RAyearly === true){
			dispatch(getRescuedAnimalsChart(new Date(RSdate).setHours(0,0,0,0), new Date(year,11,31).setHours(23,59,59,9999999), RAyearly));
		}
		else{	
			dispatch(getRescuedAnimalsChart(new Date(RSdate).setHours(0,0,0,0), new Date(REdate).setHours(23,59,59,9999999), RAyearly));
		}
	}

	const AAyearlyBtnHandler = e => {
		let StartYear = new Date(adoptionStartDate).getFullYear();
		let EndYear = new Date(adoptionEndDate).getFullYear();
		if(e.target.checked){
			setAAyearly(true);
			dispatch(getAdoptedAnimalsChart(new Date(StartYear,1,1).setHours(0,0,0,0), new Date(EndYear,11,31).setHours(23,59,59,9999999), true));
		}
		else{
			setAAyearly(false);
			dispatch(getAdoptedAnimalsChart(new Date(adoptionStartDate).setHours(0,0,0,0), new Date(adoptionEndDate).setHours(23,59,59,9999999), false));
		}
	}
	const RAyearlyBtnHandler = e => {
		let StartYear = new Date(rescueStartDate).getFullYear();
		let EndYear = new Date(rescueEndDate).getFullYear();

		console.log(StartYear)
		if(e.target.checked){
			setRAyearly(true);
			dispatch(getRescuedAnimalsChart(new Date(StartYear,1,1).setHours(0,0,0,0), new Date(EndYear,11,31).setHours(23,59,59,9999999), true));
		}
		else{
			setRAyearly(false);
			dispatch(getRescuedAnimalsChart(new Date(rescueStartDate).setHours(0,0,0,0), new Date(rescueEndDate).setHours(23,59,59,9999999), false));
		}
	}

	const dateString = (date) => {
		const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
		return (months[date._id.month-1]) + " " + date._id.year;
	}
	
	const adoptedAnimalsChart = (
		<ResponsiveContainer width={"100%"} height={400}>
			<BarChart data={AAChart} style={{color: "grey"}}>
				<CartesianGrid stroke="white" strokeDasharray="1"/>
				<XAxis dataKey={AAyearly?"_id.year":dateString} stroke="lightgrey"/>
				<YAxis stroke="lightgrey"/>
				<Tooltip/>
				<Bar type="monotone" dataKey="total" fill="cadetblue"/>
			</BarChart>
		</ResponsiveContainer>
	);
	const rescuedAnimalsChart = (
		<ResponsiveContainer width={"100%"} height={400}>
			<BarChart data={RAChart} style={{color: "grey"}}>
				<CartesianGrid stroke="white" strokeDasharray="1"/>
				<XAxis dataKey={RAyearly?"_id.year":dateString} stroke="lightgrey"/>
				<YAxis stroke="lightgrey"/>
				<Tooltip/>
				<Bar type="monotone" dataKey="total" fill="darkkhaki"/>
			</BarChart>
		</ResponsiveContainer>
	);

	return(
		<Fragment>
		<MetaData title="DASHBOARD"/>
		<DashboardHeader/>
			<div className="container-fluid bg-dark bg-opacity-25">
				<div className="row">
					<div className="col-lg-6 col-xl-6 bg-light bg-opacity-25">
						<div className="py-5">
							<h1 className="text-center fw-light">ADOPTED ANIMALS</h1>
							<div>
							
							<div className="form-check form-switch">
								<input
									className="form-check-input"
									type="checkbox"
									role="switch"
									id="AAyearlyBtn"
									onChange={AAyearlyBtnHandler}/>
								<label className="form-check-label" htmlFor="AAyearlyBtn">BY YEAR</label>
							</div>

							<p className="float-start">FROM:</p>
							<div className="float-start" hidden={AAyearly}>
								<DatePicker selected={adoptionStartDate} onChange={(date:Date) => AAdateChanged(date, adoptionEndDate)}/>
							</div>
							<div className="float-end" hidden={AAyearly}>
								<DatePicker selected={adoptionEndDate} onChange={(date:Date) => AAdateChanged(adoptionStartDate, date)}/>
							</div>

							{/*YEARLY*/}
							<div className="float-start" hidden={!AAyearly}>
								<DatePicker dateFormat="yyyy" showYearPicker selected={adoptionStartDate} onChange={(date:Date) => AAdateChanged(date, adoptionEndDate)}/>
							</div>
							<div className="float-end" hidden={!AAyearly}>
								<DatePicker dateFormat="yyyy" showYearPicker selected={adoptionEndDate} onChange={(date:Date) => AAdateChanged(adoptionStartDate, date)}/>
							</div>
							<p className="float-end">TO:</p>
							<br/>
							{adoptedAnimalsChart}
							</div>
						</div>
					</div>
					<div className="col-lg-6 col-xl-6 bg-secondary bg-opacity-25">
						<div className="py-5">
							<h1 className="text-center fw-light">RESCUED ANIMALS</h1>
							<div>

							<div className="form-check form-switch">
								<input
									className="form-check-input"
									type="checkbox"
									role="switch"
									id="RAyearlyBtn"
									onChange={RAyearlyBtnHandler}/>
								<label className="form-check-label" htmlFor="RAyearlyBtn">BY YEAR</label>
							</div>

							<p className="float-start">FROM:</p>
							<div className="float-start" hidden={RAyearly}>
								<DatePicker selected={rescueStartDate} onChange={(date:Date) => RAdateChanged(date, rescueEndDate)}/>
							</div>
							<div className="float-end" hidden={RAyearly}>
								<DatePicker selected={rescueEndDate} onChange={(date:Date) => RAdateChanged( rescueStartDate, date)}/>
							</div>

							{/*YEARLY*/}
							<div className="float-start" hidden={!RAyearly}>
								<DatePicker dateFormat="yyyy" showYearPicker selected={rescueStartDate} onChange={(date:Date) => RAdateChanged(date, rescueEndDate)}/>
							</div>
							<div className="float-end" hidden={!RAyearly}>
								<DatePicker dateFormat="yyyy" showYearPicker selected={rescueEndDate} onChange={(date:Date) => RAdateChanged( rescueStartDate, date)}/>
							</div>

							<p className="float-end">TO:</p>
							<br/>
							{rescuedAnimalsChart}
							</div>
						</div>
					</div>
				</div>
			</div>
		</Fragment>
		)
}

export default Dashboard;