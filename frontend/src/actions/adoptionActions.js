import axios from 'axios';

import{
	ALL_ADOPTION_REQUEST,
	ALL_ADOPTION_SUCCESS,
	ALL_ADOPTION_FAIL,

	VIEW_ADOPTION_REQUEST,
	VIEW_ADOPTION_SUCCESS,
	VIEW_ADOPTION_FAIL,

	NEW_ADOPTION_REQUEST,
	NEW_ADOPTION_SUCCESS,
	NEW_ADOPTION_FAIL,
	NEW_ADOPTION_RESET,

	UPDATE_ADOPTION_REQUEST,
	UPDATE_ADOPTION_SUCCESS,
	UPDATE_ADOPTION_FAIL,
	UPDATE_ADOPTION_RESET,
	
	CLEAR_ERRORS
} from '../constants/adoptionConstants';

export const getAdoptionList = () => async(dispatch) => {
	try{
		dispatch({
			type: ALL_ADOPTION_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/adoption-list`)

		dispatch({
			type: ALL_ADOPTION_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: ALL_ADOPTION_FAIL,
			error: error.response.data.message
		})
	}
}

export const getAdoptionData = (id) => async(dispatch) => {
	try{
		dispatch({
			type: VIEW_ADOPTION_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/adoption/${id}`)

		dispatch({
			type: VIEW_ADOPTION_SUCCESS,
			payload: data.adoptionData
		})
	}
	catch(error){
		dispatch({
			type: VIEW_ADOPTION_FAIL,
			error: error.response.data.message
		})
	}
}

export const newAdoptionData = (id) => async(dispatch) => {
	try{
		dispatch({
			type: NEW_ADOPTION_REQUEST
		})

		const {data} = await axios.put(`/api/v1/adopt/${id}`)

		dispatch({
			type: NEW_ADOPTION_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: NEW_ADOPTION_FAIL,
			error: error.response.data.message
		})
	}
}

export const updateAdoption = (id, status) => async(dispatch) => {
	try{
		dispatch({
			type: UPDATE_ADOPTION_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'application/json'
			}
		}

		const {data} = await axios.put(`/api/v1/authorized/adoption/${id}`, status, config);

		dispatch({
			type: UPDATE_ADOPTION_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: UPDATE_ADOPTION_FAIL,
			error: error.response.data.message
		})
	}
}

export const clearErrors = () => async(dispatch) => {
	dispatch({
		type: CLEAR_ERRORS
	})
}