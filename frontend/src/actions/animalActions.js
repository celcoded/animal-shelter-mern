import axios from 'axios'
import {
	ALL_ANIMALS_REQUEST,
	ALL_ANIMALS_SUCCESS,
	ALL_ANIMALS_FAIL,

	VIEW_ANIMAL_REQUEST,
	VIEW_ANIMAL_SUCCESS,
	VIEW_ANIMAL_FAIL,

	GET_AA_CHART_REQUEST,
	GET_AA_CHART_SUCCESS,
	GET_AA_CHART_FAIL,

	GET_RA_CHART_REQUEST,
	GET_RA_CHART_SUCCESS,
	GET_RA_CHART_FAIL,

	NEW_COMMENT_REQUEST,
	NEW_COMMENT_SUCCESS,
	NEW_COMMENT_FAIL,

	ALL_ADOPTABLE_ANIMALS_REQUEST,
	ALL_ADOPTABLE_ANIMALS_SUCCESS,
	ALL_ADOPTABLE_ANIMALS_FAIL,

	NEW_ANIMAL_REQUEST,
	NEW_ANIMAL_SUCCESS,
	NEW_ANIMAL_FAIL,

	REMOVE_ANIMAL_REQUEST,
	REMOVE_ANIMAL_SUCCESS,
	REMOVE_ANIMAL_FAIL,

	UPDATE_ANIMAL_REQUEST,
	UPDATE_ANIMAL_SUCCESS,
	UPDATE_ANIMAL_FAIL,

	CLEAR_ERRORS
} from '../constants/animalConstants'

export const getAdoptedAnimalsChart = (as,ae,AAyearly) => async(dispatch) => {
	try{
		dispatch({
			type: GET_AA_CHART_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'application/json'
			}
		}

		const {data} = await axios.put(`/api/v1/authorized/adopted-animals-chart`,{as,ae,AAyearly},config);

		dispatch({
			type: GET_AA_CHART_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: GET_AA_CHART_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getRescuedAnimalsChart = (rs,re,RAyearly) => async(dispatch) => {
	try{
		dispatch({
			type: GET_RA_CHART_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'application/json'
			}
		}

		const {data} = await axios.put(`/api/v1/authorized/rescued-animals-chart`,{rs,re,RAyearly},config);

		dispatch({
			type: GET_RA_CHART_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: GET_RA_CHART_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getAnimals = () => async(dispatch) => {
	try{
		dispatch({
			type: ALL_ANIMALS_REQUEST
		})
		
		let link = `/api/v1/authorized/animals`;
		const {data} = await axios.get(link);

		dispatch({
			type: ALL_ANIMALS_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: ALL_ANIMALS_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getAdoptableAnimals = (keyword='', category, breed, approxage, gender) => async(dispatch) => {
	try{
		dispatch({
			type: ALL_ADOPTABLE_ANIMALS_REQUEST
		})
		
		let link = '/api/v1/adoptable-animals?keyword=' + keyword;
		let categoryLink='';
		let breedLink='';
		let approxAgeLink='';
		let genderLink='';
		if(category){
			categoryLink = '&category=' + category;
		}
		if(breed){
			breedLink = '&breed=' + breed;
		}
		if(approxage){
			approxAgeLink = '&approxage[$lte]=' + approxage[1] + '&approxage[$gte]=' + approxage[0];
		}
		if(gender){
			genderLink = '&gender=' + gender;
		}

		link = link + categoryLink + breedLink + approxAgeLink + genderLink;

		const {data} = await axios.get(link);

		dispatch({
			type: ALL_ADOPTABLE_ANIMALS_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: ALL_ADOPTABLE_ANIMALS_FAIL,
			payload: error.response.data.message
		})
	}
}

export const viewAnimal = (id) => async (dispatch) => {
	try{
		dispatch({
			type: VIEW_ANIMAL_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/animal/${id}`);

		dispatch({
			type: VIEW_ANIMAL_SUCCESS,
			payload: data.animal
		})
	}
	catch(error){
		dispatch({
			type: VIEW_ANIMAL_FAIL,
			error: error.response.data.message,
			payload: error
		})
	}
}

export const viewAnimalProfile = (id) => async (dispatch) => {
	try{
		dispatch({
			type: VIEW_ANIMAL_REQUEST
		})

		const {data} = await axios.get(`/api/v1/animal/${id}`);

		dispatch({
			type: VIEW_ANIMAL_SUCCESS,
			payload: data.animal
		})
	}
	catch(error){
		dispatch({
			type: VIEW_ANIMAL_FAIL,
			error: error.response.data.message,
			payload: error
		})
	}
}

export const newComment = (id, comment) => async (dispatch) => {
	try{
		dispatch({
			type: NEW_COMMENT_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'application/json'
			}
		}

		const {data} = await axios.put(`/api/v1/animal/${id}/comment`, comment, config);

		dispatch({
			type: NEW_COMMENT_SUCCESS,
			payload: data
		})
	}
	catch (error) {
		dispatch({
			type: NEW_COMMENT_FAIL,
			payload: error.response.data.message
		})
	}
}

export const newAnimal = (animalData) => async (dispatch) => {
	try{
		dispatch({
			type: NEW_ANIMAL_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		}

		const {data} = await axios.post(`/api/v1/authorized/animal/new`, animalData, config);

		dispatch({
			type: NEW_ANIMAL_SUCCESS,
			payload: data
		})
	}
	catch (error) {
		dispatch({
			type: NEW_ANIMAL_FAIL,
			payload: error.response.data.message
		})
	}
}

export const removeAnimal = (id) => async (dispatch) => {
	try{
		dispatch({
			type: REMOVE_ANIMAL_REQUEST
		})
		
		const {data} = await axios.delete(`/api/v1/authorized/animal/${id}`);
		
		dispatch({
			type: REMOVE_ANIMAL_SUCCESS,
			payload: data.success
		})
	}
	catch (error){
		dispatch({
			type: REMOVE_ANIMAL_FAIL,
			payload: error.response.data.message
		})
	}
}

export const updateAnimal = (id, animalData) => async (dispatch) => {
	try{
		dispatch({
			type: UPDATE_ANIMAL_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		}

		const {data} = await axios.put(`/api/v1/authorized/animal/${id}`, animalData, config);

		dispatch({
			type: UPDATE_ANIMAL_SUCCESS,
			payload: data.success
		})
	}
	catch (error){
		dispatch({
			type: UPDATE_ANIMAL_FAIL,
			payload: error.response.data.message
		})
	}
}

export const clearErrors = () => async(dispatch) => {
	dispatch({
		type: CLEAR_ERRORS
	})
}