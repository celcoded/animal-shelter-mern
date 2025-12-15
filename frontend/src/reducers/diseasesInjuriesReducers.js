import{
	ALL_RECORDS_REQUEST,
	ALL_RECORDS_SUCCESS,
	ALL_RECORDS_FAIL,

	VIEW_RECORD_REQUEST,
	VIEW_RECORD_SUCCESS,
	VIEW_RECORD_FAIL,
	VIEW_RECORD_RESET,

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

export const getDiseasesInjuriesReducer = (state = {records: []}, action) => {
	switch(action.type){
		case ALL_RECORDS_REQUEST:
			return{
				loading: true,
				records: []
			}
		case ALL_RECORDS_SUCCESS:
			return{
				loading: false,
				records: action.payload.records
			}
		case ALL_RECORDS_FAIL:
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

export const getDiseaseInjuryReducer = (state = {record: {}}, action) => {
	switch(action.type){
		case VIEW_RECORD_REQUEST:
			return{
				...state,
				loading: true
			}
		case VIEW_RECORD_SUCCESS:
			return{
				laoding: false,
				record: action.payload.record
			}
		case VIEW_RECORD_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case VIEW_RECORD_RESET:
			return{
				record: {}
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

export const newDiseaseInjuryReducer = (state = {record: {}}, action) => {
	switch(action.type){
		case NEW_RECORD_REQUEST:
			return{
				...state,
				loading: true
			}
		case NEW_RECORD_SUCCESS:
			return{
				loading: false,
				success: action.payload.success,
				record: action.payload.record
			}
		case NEW_RECORD_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case NEW_RECORD_RESET:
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

export const diseaseInjuryReducer = (state = {record: {}}, action) => {
	switch(action.type){
		case REMOVE_RECORD_REQUEST:
		case UPDATE_RECORD_REQUEST:
			return{
				...state,
				loading: true
			}
		case REMOVE_RECORD_SUCCESS:
			return{
				...state,
				loading: false,
				isRemoved: action.payload
			}
		case UPDATE_RECORD_SUCCESS:
			return{
				...state,
				loading: false,
				isUpdated: action.payload
			}
		case REMOVE_RECORD_FAIL:
		case UPDATE_RECORD_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case REMOVE_RECORD_RESET:
			return{
				...state,
				isRemoved: false
			}
		case UPDATE_RECORD_RESET:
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