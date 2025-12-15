import {
	ALL_ANIMALS_REQUEST,
	ALL_ANIMALS_SUCCESS,
	ALL_ANIMALS_FAIL,
	
	VIEW_ANIMAL_REQUEST,
	VIEW_ANIMAL_SUCCESS,
	VIEW_ANIMAL_FAIL,
	VIEW_ANIMAL_RESET,

	GET_AA_CHART_REQUEST,
	GET_AA_CHART_SUCCESS,
	GET_AA_CHART_FAIL,
	GET_AA_CHART_RESET,

	GET_RA_CHART_REQUEST,
	GET_RA_CHART_SUCCESS,
	GET_RA_CHART_FAIL,
	GET_RA_CHART_RESET,

	NEW_COMMENT_REQUEST,
	NEW_COMMENT_SUCCESS,
	NEW_COMMENT_FAIL,
	NEW_COMMENT_RESET,

	ALL_ADOPTABLE_ANIMALS_REQUEST,
	ALL_ADOPTABLE_ANIMALS_SUCCESS,
	ALL_ADOPTABLE_ANIMALS_FAIL,
	ALL_ADOPTABLE_ANIMALS_RESET,
	
	VIEW_ADOPTABLE_ANIMAL_REQUEST,
	VIEW_ADOPTABLE_ANIMAL_SUCCESS,
	VIEW_ADOPTABLE_ANIMAL_FAIL,

	NEW_ANIMAL_REQUEST,
	NEW_ANIMAL_SUCCESS,
	NEW_ANIMAL_FAIL,
	NEW_ANIMAL_RESET,

	REMOVE_ANIMAL_REQUEST,
	REMOVE_ANIMAL_SUCCESS,
	REMOVE_ANIMAL_FAIL,
	REMOVE_ANIMAL_RESET,

	UPDATE_ANIMAL_REQUEST,
	UPDATE_ANIMAL_SUCCESS,
	UPDATE_ANIMAL_FAIL,
	UPDATE_ANIMAL_RESET,

	CLEAR_ERRORS
} from '../constants/animalConstants'

export const getAAChartReducer = (state = {animalsChart: []}, action) => {
	switch (action.type){
		case GET_AA_CHART_REQUEST:
			return{
				loading: true,
				animalsChart: []
			}
		case GET_AA_CHART_SUCCESS:
			return{
				loading: false,
				animalsChart: action.payload.adoptedAnimals
			}
		case GET_AA_CHART_FAIL:
			return{
				loading: false,
				error: action.payload
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
			return state;
	}
}
export const getRAChartReducer = (state = {animalsChart: []}, action) => {
	switch (action.type){
		case GET_RA_CHART_REQUEST:
			return{
				loading: true,
				animalsChart: []
			}
		case GET_RA_CHART_SUCCESS:
			return{
				loading: false,
				animalsChart: action.payload.rescuedAnimals
			}
		case GET_RA_CHART_FAIL:
			return{
				loading: false,
				error: action.payload
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
			return state;
	}
}

export const animalsReducer = (state = {animals:[]}, action) => {
	switch(action.type){
		case ALL_ANIMALS_REQUEST:
			return{
				loading: true,
				animals: []
			}
		case ALL_ANIMALS_SUCCESS:
			return{
				loading: false,
				animals: action.payload.animals
			}
		case ALL_ANIMALS_FAIL:
			return{
				loading: false,
				error: action.payload
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
		return state;
	}
}

export const adoptableAnimalsReducer = (state = {animals:[]}, action) => {
	switch(action.type){
		case ALL_ADOPTABLE_ANIMALS_REQUEST:
			return{
				loading: true,
				animals: []
			}
		case ALL_ADOPTABLE_ANIMALS_SUCCESS:
			return{
				loading: false,
				animals: action.payload.adoptableAnimals,
				searchAnimals: action.payload.searchAnimals,
				breeds: action.payload.breeds
			}
		case ALL_ADOPTABLE_ANIMALS_FAIL:
			return{
				loading: false,
				error: action.payload
			}
		case ALL_ADOPTABLE_ANIMALS_RESET:
			return{
				animals: [],
				searchAnimals: []
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
		return state;
	}
}

export const viewAnimalReducer = (state = {animal: {}}, action) => {
	switch (action.type){
		case VIEW_ANIMAL_REQUEST:
			return{
				...state,
				loading: true
			}
		case VIEW_ANIMAL_SUCCESS:
			return{
				loading: false,
				animal: action.payload
			}
		case VIEW_ANIMAL_FAIL:
			return{
				...state,
				error: action.payload
			}
		case VIEW_ANIMAL_RESET:
			return{
				animal: {}
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
		return state;
	}
}

export const newCommentReducer = (state = {}, action) => {
	switch(action.type) {
		case NEW_COMMENT_REQUEST:
			return{
				...state,
				loading: true
			}
		case NEW_COMMENT_SUCCESS:
			return{
				loading: false,
				success: action.payload.success,
			}
		case NEW_COMMENT_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case NEW_COMMENT_RESET:
			return{
				...state,
				success: false
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
		return state;
	}
}

export const newAnimalReducer = (state = {animal:{}}, action) => {
	switch(action.type) {
		case NEW_ANIMAL_REQUEST:
			return{
				...state,
				loading: true
			}
		case NEW_ANIMAL_SUCCESS:
			return{
				loading: false,
				success: action.payload.success,
				animal: action.payload.animal
			}
		case NEW_ANIMAL_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case NEW_ANIMAL_RESET:
			return{
				...state,
				success: false
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
		return state;
	}
}

export const animalReducer = (state = {}, action) => {
	switch(action.type) {
		case REMOVE_ANIMAL_REQUEST:
		case UPDATE_ANIMAL_REQUEST:
			return{
				...state,
				loading: true
			}
		case REMOVE_ANIMAL_SUCCESS:
			return{
				...state,
				loading: false,
				isRemoved: action.payload
			}
		case UPDATE_ANIMAL_SUCCESS:
			return{
				...state,
				loading: false,
				isUpdated: action.payload
			}
		case REMOVE_ANIMAL_FAIL:
		case UPDATE_ANIMAL_FAIL:
			return{
				...state,
				error: action.payload
			}
		case REMOVE_ANIMAL_RESET:
			return{
				...state,
				isRemoved: false
			}
		case UPDATE_ANIMAL_RESET:
			return{
				...state,
				isUpdated: false
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
		return state;
	}
}