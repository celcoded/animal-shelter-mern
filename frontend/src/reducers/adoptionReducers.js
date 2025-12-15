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

export const getAdoptionListReducer = (state = {adoptionList: []}, action) => {
	switch(action.type){
		case ALL_ADOPTION_REQUEST:
			return{
				loading: true,
				adoptionList: []
			}
		case ALL_ADOPTION_SUCCESS:
			return{
				loading: false,
				adoptionList: action.payload.adoptionList
			}
		case ALL_ADOPTION_FAIL:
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

export const getAdoptionDataReducer = (state = {adoptionData: {}}, action) => {
	switch(action.type){
		case VIEW_ADOPTION_REQUEST:
			return{
				...state,
				loading: true
			}
		case VIEW_ADOPTION_SUCCESS:
			return{
				loading: false,
				adoptionData: action.payload.adoptionData
			}
		case VIEW_ADOPTION_FAIL:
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

export const newAdoptionReducer = (state = {adoption: {}}, action) => {
	switch(action.type){
		case NEW_ADOPTION_REQUEST:
			return{
				...state,
				loading: true
			}
		case NEW_ADOPTION_SUCCESS:
			return{
				loading: false,
				success: action.payload.success,
				adoption: action.payload.newAdoption
			}
		case NEW_ADOPTION_FAIL:
			return{
				...state,
				loading: false,
				error: action.error
			}
		case NEW_ADOPTION_RESET:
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

export const updateAdoptionReducer = (state = {}, action) => {
	switch(action.type){
		case UPDATE_ADOPTION_REQUEST:
			return{
				...state,
				loading: true
			}
		case UPDATE_ADOPTION_SUCCESS:
			return{
				...state,
				loading: false,
				isUpdated: action.payload
			}
		case UPDATE_ADOPTION_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case UPDATE_ADOPTION_RESET:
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