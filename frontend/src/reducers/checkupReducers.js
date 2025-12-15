import{
	ALL_CHECKUP_REQUEST,
	ALL_CHECKUP_SUCCESS,
	ALL_CHECKUP_FAIL,
	ALL_CHECKUP_RESET,

	VIEW_CHECKUP_REQUEST,
	VIEW_CHECKUP_SUCCESS,
	VIEW_CHECKUP_FAIL,
	VIEW_CHECKUP_RESET,

	NEW_CHECKUP_REQUEST,
	NEW_CHECKUP_SUCCESS,
	NEW_CHECKUP_FAIL,
	NEW_CHECKUP_RESET,

	UPDATE_CHECKUP_REQUEST,
	UPDATE_CHECKUP_SUCCESS,
	UPDATE_CHECKUP_FAIL,
	UPDATE_CHECKUP_RESET,

	CLEAR_ERRORS
} from '../constants/checkupConstants';

export const getCheckupListReducer = (state = {checkupList: []}, action) => {
	switch(action.type){
		case ALL_CHECKUP_REQUEST:
			return{
				loading: true,
				checkupList: []
			}
		case ALL_CHECKUP_SUCCESS:
			return{
				loading: false,
				checkupList: action.payload.checkupList
			}
		case ALL_CHECKUP_FAIL:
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

export const getCheckupDataReducer = (state = {checkupData: []}, action) => {
	switch(action.type){
		case VIEW_CHECKUP_REQUEST:
			return{
				...state,
				loading: true,
				checkupData: [],
			}
		case VIEW_CHECKUP_SUCCESS:
			return{
				loading: false,
				checkupData: action.payload
			}
		case VIEW_CHECKUP_FAIL:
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

export const newCheckupReducer = (state = {checkup: {}}, action) => {
	switch(action.type){
		case NEW_CHECKUP_REQUEST:
			return{
				...state,
				loading: true
			}
		case NEW_CHECKUP_SUCCESS:
			return{
				loading: false,
				success: action.payload.success
			}
		case NEW_CHECKUP_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case NEW_CHECKUP_RESET:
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

export const updateCheckupReducer = (state = {}, action) => {
	switch(action.type){
		case UPDATE_CHECKUP_REQUEST:
			return{
				...state,
				loading: true
			}
		case UPDATE_CHECKUP_SUCCESS:
			return{
				...state,
				loading: false,
				isUpdated: action.payload.success
			}
		case UPDATE_CHECKUP_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case UPDATE_CHECKUP_RESET:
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