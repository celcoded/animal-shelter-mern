import axios from 'axios';

import{
	ALL_CHECKUP_REQUEST,
	ALL_CHECKUP_SUCCESS,
	ALL_CHECKUP_FAIL,

	VIEW_CHECKUP_REQUEST,
	VIEW_CHECKUP_SUCCESS,
	VIEW_CHECKUP_FAIL,

	NEW_CHECKUP_REQUEST,
	NEW_CHECKUP_SUCCESS,
	NEW_CHECKUP_FAIL,

	UPDATE_CHECKUP_REQUEST,
	UPDATE_CHECKUP_SUCCESS,
	UPDATE_CHECKUP_FAIL,

	CLEAR_ERRORS
} from '../constants/checkupConstants';

export const getCheckupList = () => async(dispatch) => {
	try{
		dispatch({
			type: ALL_CHECKUP_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/checkup-list`)

		dispatch({
			type: ALL_CHECKUP_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: ALL_CHECKUP_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getCheckupData = (id) => async(dispatch) => {
	try{
		dispatch({
			type: VIEW_CHECKUP_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/checkup/${id}`)

		dispatch({
			type: VIEW_CHECKUP_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: VIEW_CHECKUP_FAIL,
			payload: error.response.data.message
		})
	}
}

export const newCheckupData = (id, status, diseasesInjuries, otherDiseaseInjury) => async(dispatch) => {
	try{
		dispatch({
			type: NEW_CHECKUP_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'application/json'
			}
		}

		const {data} = await axios.put(`/api/v1/authorized/checkup/new/${id}`, {status, diseasesInjuries, otherDiseaseInjury}, config)

		dispatch({
			type: NEW_CHECKUP_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: NEW_CHECKUP_FAIL,
			payload: error.response.data.message
		})
	}
}

export const updateCheckup = (id) => async(dispatch) => {
	try{
		dispatch({
			type: UPDATE_CHECKUP_REQUEST
		})

		const {data} = await axios.put(`/api/v1/authorized/checkup/${id}`)

		dispatch({
			type: UPDATE_CHECKUP_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: UPDATE_CHECKUP_FAIL,
			payload: error.response.data.message
		})
	}
}

export const clearErrors = () => async(dispatch) => {
	dispatch({
		type: CLEAR_ERRORS,
	})
}