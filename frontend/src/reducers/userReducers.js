import{
	REGISTER_PERSONNEL_REQUEST,
	REGISTER_PERSONNEL_SUCCESS,
	REGISTER_PERSONNEL_FAIL,
	REGISTER_PERSONNEL_RESET,

	REGISTER_ADOPTER_REQUEST,
	REGISTER_ADOPTER_SUCCESS,
	REGISTER_ADOPTER_FAIL,
	REGISTER_ADOPTER_RESET,

	NEW_USER_REQUEST,
	NEW_USER_SUCCESS,
	NEW_USER_FAIL,
	NEW_USER_RESET,

	LOGIN_USER_REQUEST,
	LOGIN_USER_SUCCESS,
	LOGIN_USER_FAIL,
	LOGIN_USER_RESET,

	LOGOUT_USER_SUCCESS,
	LOGOUT_USER_FAIL,

	GET_ADOPTERS_REQUEST,
	GET_ADOPTERS_SUCCESS,
	GET_ADOPTERS_FAIL,

	GET_ADOPTER_PROFILE_REQUEST,
	GET_ADOPTER_PROFILE_SUCCESS,
	GET_ADOPTER_PROFILE_FAIL,

	UPDATE_ADOPTER_PROFILE_REQUEST,
	UPDATE_ADOPTER_PROFILE_SUCCESS,
	UPDATE_ADOPTER_PROFILE_FAIL,
	UPDATE_ADOPTER_PROFILE_RESET,

	GET_PERSONNELS_REQUEST,
	GET_PERSONNELS_SUCCESS,
	GET_PERSONNELS_FAIL,

	GET_ADOPTER_REQUEST,
	GET_ADOPTER_SUCCESS,
	GET_ADOPTER_FAIL,

	GET_PERSONNEL_REQUEST,
	GET_PERSONNEL_SUCCESS,
	GET_PERSONNEL_FAIL,
	GET_PERSONNEL_RESET,

	UPDATE_ADOPTER_REQUEST,
	UPDATE_ADOPTER_SUCCESS,
	UPDATE_ADOPTER_FAIL,
	UPDATE_ADOPTER_RESET,

	UPDATE_USER_REQUEST,
	UPDATE_USER_SUCCESS,
	UPDATE_USER_FAIL,
	UPDATE_USER_RESET,

	GET_USER_REQUEST,
	GET_USER_SUCCESS,
	GET_USER_FAIL,
	GET_USER_RESET,

	REMOVE_USER_REQUEST,
	REMOVE_USER_SUCCESS,
	REMOVE_USER_FAIL,
	REMOVE_USER_RESET,

	DEACTIVATE_ADOPTER_REQUEST,
	DEACTIVATE_ADOPTER_SUCCESS,
	DEACTIVATE_ADOPTER_FAIL,
	DEACTIVATE_ADOPTER_RESET,

	ACTIVATE_ADOPTER_REQUEST,
	ACTIVATE_ADOPTER_SUCCESS,
	ACTIVATE_ADOPTER_FAIL,
	ACTIVATE_ADOPTER_RESET,

	CLEAR_ERRORS
} from '../constants/userConstants';

export const userReducer = (state = {user:{}}, action) => {
	switch (action.type){

		case REGISTER_PERSONNEL_REQUEST:
		case REGISTER_ADOPTER_REQUEST:
		case LOGIN_USER_REQUEST:
		case GET_USER_REQUEST:
			return {
				loading: true,
				isAuthenticated: false
			}
		
		case REGISTER_PERSONNEL_SUCCESS:
		case REGISTER_ADOPTER_SUCCESS:
		case LOGIN_USER_SUCCESS:
		case GET_USER_SUCCESS:
			return {
				...state,
				loading: false,
				isAuthenticated: true,
				user: action.payload,
				success: true,
			}

		case GET_USER_FAIL:
			return {
				loading: false,
				isAuthenticated: false,
				user: null,
				error: action.payload
			}

		case REGISTER_PERSONNEL_FAIL:
		case REGISTER_ADOPTER_FAIL:
		case LOGIN_USER_FAIL:
			return {
				...state,
				loading: false,
				isAuthenticated: false,
				user: null,
				error: action.payload
			}

		case LOGOUT_USER_SUCCESS:
			return {
				loading: false,
				isAuthenticated: false,
				user: null
			}
		
		case LOGOUT_USER_FAIL:
			return {
				...state,
				error: action.payload
			}
		case LOGIN_USER_RESET:
		case REGISTER_ADOPTER_RESET:
		case REGISTER_PERSONNEL_RESET:
		case GET_USER_RESET:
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

export const getUserReducer = (state = {user: {}}, action) => {
	switch (action.type){
		case GET_USER_REQUEST:
			return{
				...state,
				loading: true
			}
		case GET_USER_SUCCESS:
			return{
				loading: false,
				user: action.payload
			}
		case GET_USER_FAIL:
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

export const newUserReducer = (state = {user: {}}, action) => {
	switch (action.type){
		case NEW_USER_REQUEST:
			return{
				...state,
				loading: true
			}
		case NEW_USER_SUCCESS:
			return{
				loading: false,
				success: action.payload.success,
				user: action.payload.user
			}
		case NEW_USER_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case NEW_USER_RESET:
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
export const getAdoptersReducer = (state = {adopters: []}, action) => {
	switch (action.type){
		case GET_ADOPTERS_REQUEST:
			return{
				loading: true,
				adopters: []
			}
		case GET_ADOPTERS_SUCCESS:
			return{
				loading: false,
				adopters: action.payload.adopters
			}
		case GET_ADOPTERS_FAIL:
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

export const getPersonnelsReducer = (state = {personnels: []}, action) => {
	switch (action.type){
		case GET_PERSONNELS_REQUEST:
			return{
				loading: true,
				personnels: []
			}
		case GET_PERSONNELS_SUCCESS:
			return{
				loading: false,
				personnels: action.payload.personnels
			}
		case GET_PERSONNELS_FAIL:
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

export const getPersonnelReducer = (state = {user: {}}, action) => {
	switch (action.type){
		case GET_PERSONNEL_REQUEST:
			return{
				...state,
				loading: true
			}
		case GET_PERSONNEL_SUCCESS:
			return{
				loading: false,
				user: action.payload
			}
		case GET_PERSONNEL_FAIL:
			return{
				loading: false,
				error: action.payload
			}
		case GET_PERSONNEL_RESET:
			return{
				user: {}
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
export const updateUserReducer = (state = {}, action) => {
	switch (action.type){
		case UPDATE_USER_REQUEST:
			return{
				...state,
				loading: true,
			}
		case UPDATE_USER_SUCCESS:
			return{
				...state,
				loading: false,
				isUpdated: action.payload
			}
		case UPDATE_USER_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case UPDATE_USER_RESET:
			return{
				...state,
				isUpdated: false,
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
			return state
	}
}


export const getAdopterReducer = (state = {user: []}, action) => {
	switch (action.type){
		case GET_ADOPTER_REQUEST:
		case GET_ADOPTER_PROFILE_REQUEST:
			return{
				...state,
				loading: true,
				user: []
			}
		case GET_ADOPTER_SUCCESS:
		case GET_ADOPTER_PROFILE_SUCCESS:
			return{
				loading: false,
				user: action.payload
			}
		case GET_ADOPTER_FAIL:
		case GET_ADOPTER_PROFILE_FAIL:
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

export const updateAdopterProfileReducer = (state = {}, action) => {
	switch (action.type){
		case UPDATE_ADOPTER_REQUEST:
		case UPDATE_ADOPTER_PROFILE_REQUEST:
			return{
				...state,
				loading: true,
			}
		case UPDATE_ADOPTER_SUCCESS:
		case UPDATE_ADOPTER_PROFILE_SUCCESS:
			return{
				...state,
				loading: false,
				isUpdated: action.payload
			}
		case UPDATE_ADOPTER_FAIL:
		case UPDATE_ADOPTER_PROFILE_FAIL:
			return{
				loading: false,
				error: action.payload
			}
		case UPDATE_ADOPTER_RESET:
		case UPDATE_ADOPTER_PROFILE_RESET:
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
			return state
	}
}


export const removeUserReducer = (state = {}, action) => {
	switch (action.type){
		case REMOVE_USER_REQUEST:
			return{
				...state,
				loading: true,
			}
		case REMOVE_USER_SUCCESS:
			return{
				...state,
				loading: false,
				isRemoved: action.payload
			}
		case REMOVE_USER_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case REMOVE_USER_RESET:
			return{
				...state,
				isRemoved: false
			}
		case CLEAR_ERRORS:
			return{
				...state,
				error: null
			}
		default:
			return state
	}
}

export const statusAdopterReducer = (state = {}, action) => {
	switch(action.type){
		case DEACTIVATE_ADOPTER_REQUEST:
		case ACTIVATE_ADOPTER_REQUEST:
			return{
				...state,
				loading: true
			}
		case DEACTIVATE_ADOPTER_SUCCESS:
			return{
				...state,
				loading: false,
				isDeactivated: action.payload
			}
		case ACTIVATE_ADOPTER_SUCCESS:
			return{
				...state,
				loading: false,
				isActivated: action.payload
			}
		case DEACTIVATE_ADOPTER_FAIL:
		case ACTIVATE_ADOPTER_FAIL:
			return{
				...state,
				loading: false,
				error: action.payload
			}
		case DEACTIVATE_ADOPTER_RESET:
			return{
				...state,
				isDeactivated: false
			}
		case ACTIVATE_ADOPTER_RESET:
			return{
				...state,
				isActivated: false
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