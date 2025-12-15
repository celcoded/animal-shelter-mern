import axios from 'axios';
import{
	ALL_RECORDS_REQUEST,
	ALL_RECORDS_SUCCESS,
	ALL_RECORDS_FAIL,

	VIEW_RECORD_REQUEST,
	VIEW_RECORD_SUCCESS,
	VIEW_RECORD_FAIL,

	NEW_RECORD_REQUEST,
	NEW_RECORD_SUCCESS,
	NEW_RECORD_FAIL,
	NEW_RECORD_RESET,

	REMOVE_RECORD_REQUEST,
	REMOVE_RECORD_SUCCESS,
	REMOVE_RECORD_FAIL,
	REMOVE_RECORD_RESET,

	UPDATE_RECORD_REQUEST,
	UPDATE_RECORD_SUCCESS,
	UPDATE_RECORD_FAIL,
	UPDATE_RECORD_RESET,

	CLEAR_ERRORS
} from '../constants/diseaseInjuryConstants';

export const getDiseasesInjuries = () => async (dispatch) => {
	try{
		dispatch({
			type: ALL_RECORDS_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/diseases-injuries`);

		dispatch({
			type: ALL_RECORDS_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: ALL_RECORDS_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getDiseaseInjury = (id) => async (dispatch) => {
	try{
		dispatch({
			type: VIEW_RECORD_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/disease-injury/${id}`);

		dispatch({
			type: VIEW_RECORD_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: VIEW_RECORD_FAIL,
			payload: error.response.data.message
		})
	}
}

export const newDiseaseInjury = (record) => async (dispatch) => {
	try{
		dispatch({
			type: NEW_RECORD_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'application/json'
			}
		}

		const {data} = await axios.post(`/api/v1/authorized/disease-injury/new`, record, config);

		dispatch({
			type: NEW_RECORD_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: NEW_RECORD_FAIL,
			payload: error.response.data.message
		})
	}
}

export const updateDiseaseInjury = (id, record) => async (dispatch) => {
	try{
		dispatch({
			type: UPDATE_RECORD_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		}

		const {data} = await axios.put(`/api/v1/authorized/disease-injury/${id}`, record, config);

		dispatch({
			type: UPDATE_RECORD_SUCCESS,
			payload: data.success
		})
	}
	catch(error){
		dispatch({
			type: UPDATE_RECORD_FAIL,
			error: error.response.data.message
		})
	}
}

export const removeDiseaseInjury = (id) => async (dispatch) => {
	try{
		dispatch({
			type: REMOVE_RECORD_REQUEST
		})

		const {data} = await axios.delete(`/api/v1/authorized/disease-injury/${id}`);

		dispatch({
			type: REMOVE_RECORD_SUCCESS,
			payload: data.success
		})
	}
	catch(error){
		dispatch({
			type: REMOVE_RECORD_FAIL,
			error: error.response.data.message
		})
	}
}


export const clearErrors = () => async(dispatch) => {
	dispatch({
		type: CLEAR_ERRORS
	})
}