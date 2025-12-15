import axios from 'axios';
import{
	REGISTER_PERSONNEL_REQUEST,
	REGISTER_PERSONNEL_SUCCESS,
	REGISTER_PERSONNEL_FAIL,

	REGISTER_ADOPTER_REQUEST,
	REGISTER_ADOPTER_SUCCESS,
	REGISTER_ADOPTER_FAIL,

	NEW_USER_REQUEST,
	NEW_USER_SUCCESS,
	NEW_USER_FAIL,

	LOGIN_USER_REQUEST,
	LOGIN_USER_SUCCESS,
	LOGIN_USER_FAIL,

	LOGOUT_USER_SUCCESS,
	LOGOUT_USER_FAIL,

	GET_ADOPTERS_REQUEST,
	GET_ADOPTERS_SUCCESS,
	GET_ADOPTERS_FAIL,

	GET_PERSONNELS_REQUEST,
	GET_PERSONNELS_SUCCESS,
	GET_PERSONNELS_FAIL,

	GET_ADOPTER_REQUEST,
	GET_ADOPTER_SUCCESS,
	GET_ADOPTER_FAIL,

	GET_ADOPTER_PROFILE_REQUEST,
	GET_ADOPTER_PROFILE_SUCCESS,
	GET_ADOPTER_PROFILE_FAIL,

	UPDATE_ADOPTER_PROFILE_REQUEST,
	UPDATE_ADOPTER_PROFILE_SUCCESS,
	UPDATE_ADOPTER_PROFILE_FAIL,

	GET_PERSONNEL_REQUEST,
	GET_PERSONNEL_SUCCESS,
	GET_PERSONNEL_FAIL,

	UPDATE_USER_REQUEST,
	UPDATE_USER_SUCCESS,
	UPDATE_USER_FAIL,

	GET_USER_REQUEST,
	GET_USER_SUCCESS,
	GET_USER_FAIL,

	REMOVE_USER_REQUEST,
	REMOVE_USER_SUCCESS,
	REMOVE_USER_FAIL,

	DEACTIVATE_ADOPTER_REQUEST,
	DEACTIVATE_ADOPTER_SUCCESS,
	DEACTIVATE_ADOPTER_FAIL,

	ACTIVATE_ADOPTER_REQUEST,
	ACTIVATE_ADOPTER_SUCCESS,
	ACTIVATE_ADOPTER_FAIL,

	CLEAR_ERRORS
} from '../constants/userConstants';

export const login = (email, password) => async (dispatch) => {
	try{
		dispatch({
			type: LOGIN_USER_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'application/json'
			}
		}

		const { data } = await axios.post(`/api/v1/login`, {email, password}, config);

		dispatch({
			type: LOGIN_USER_SUCCESS,
			payload: data.user
		})
	} catch (error){
		dispatch({
			type: LOGIN_USER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const googleLogin = (tokenID) => async (dispatch) => {
	try{
		dispatch({
			type: LOGIN_USER_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'application/json'
			}
		}
		const { data } = await axios.post(`/api/v1/GoogleLogin`, tokenID, config);

		dispatch({
			type: LOGIN_USER_SUCCESS,
			payload: data.user
		})
	} catch (error){
		dispatch({
			type: LOGIN_USER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const adopterGoogleRegister = (tokenID) => async (dispatch) => {
	try{
		dispatch({
			type: REGISTER_ADOPTER_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'application/json'
			}
		}
		const { data } = await axios.post(`/api/v1/GoogleRegister`, tokenID, config);

		dispatch({
			type: REGISTER_ADOPTER_SUCCESS,
			payload: data.user
		})
	} catch (error){
		dispatch({
			type: REGISTER_ADOPTER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const personnelGoogleRegister = (tokenID) => async (dispatch) => {
	try{
		dispatch({
			type: REGISTER_PERSONNEL_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'application/json'
			}
		}
		const { data } = await axios.post(`/api/v1/GoogleRegister`, tokenID, config);

		dispatch({
			type: REGISTER_PERSONNEL_SUCCESS,
			payload: data.user
		})
	} catch (error){
		dispatch({
			type: REGISTER_PERSONNEL_FAIL,
			payload: error.response.data.message
		})
	}
}

export const registerPersonnel = (userData) => async (dispatch) => {
	try{
		dispatch({
			type: REGISTER_PERSONNEL_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'multipart/form-data'
			}
		}

		const {data} = await axios.post('/api/v1/personnel/register', userData, config)

		dispatch({
			type: REGISTER_PERSONNEL_SUCCESS,
			payload: data.user
		})
	} catch (error){
		dispatch({
			type: REGISTER_PERSONNEL_FAIL,
			payload: error.response.data.message
		})
	}
}

export const register = (userData) => async (dispatch) => {
	try{
		dispatch({
			type: REGISTER_ADOPTER_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'multipart/form-data'
			}
		}

		const {data} = await axios.post('/api/v1/adopter/register', userData, config)

		dispatch({
			type: REGISTER_ADOPTER_SUCCESS,
			payload: data.user
		})
	} catch (error){
		dispatch({
			type: REGISTER_ADOPTER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const newUser = (userData) => async (dispatch) => {
	try{
		dispatch({
			type: NEW_USER_REQUEST
		})

		const config = {
			headers:{
				'Content-Type': 'multipart/form-data'
			}
		}

		const {data} = await axios.post(`/api/v1/authorized/user/new`, userData, config)

		dispatch({
			type: NEW_USER_SUCCESS,
			payload: data
		})
	} catch (error){
		dispatch({
			type: NEW_USER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const logout = () => async (dispatch) => {
	try{
		await axios.get('/api/v1/logout')

		dispatch({
			type: LOGOUT_USER_SUCCESS
		})
	} catch (error){
		dispatch({
			type: LOGOUT_USER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getAdopters = () => async (dispatch) => {
	try{
		dispatch({
			type: GET_ADOPTERS_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/adopters`)

		dispatch({
			type: GET_ADOPTERS_SUCCESS,
			payload: data
		})
	}
	catch (error){
		dispatch({
			type: GET_ADOPTERS_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getPersonnels = () => async (dispatch) => {
	try{
		dispatch({
			type: GET_PERSONNELS_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/personnels`)

		dispatch({
			type: GET_PERSONNELS_SUCCESS,
			payload: data
		})
	}
	catch (error){
		dispatch({
			type: GET_PERSONNELS_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getPersonnel = (id) => async (dispatch) => {
	try{
		dispatch({
			type: GET_PERSONNEL_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/personnel/${id}`);

		dispatch({
			type: GET_PERSONNEL_SUCCESS,
			payload: data.user
		})
	}
	catch(error){
		dispatch({
			type: GET_PERSONNEL_FAIL,
			payload: error.response.data.message
		})
	}
}

export const updateUser = (id, userData) => async (dispatch) => {
	try{
		dispatch({
			type: UPDATE_USER_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		}
		const {data} = await axios.put(`/api/v1/authorized/user/${id}`, userData, config);

		dispatch({
			type: UPDATE_USER_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: UPDATE_USER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getAdopter = (id) => async (dispatch) => {
	try{
		dispatch({
			type: GET_ADOPTER_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/adopter/${id}`);

		dispatch({
			type: GET_ADOPTER_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: GET_ADOPTER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getAdopterProfile = () => async (dispatch) => {
	try{
		dispatch({
			type: GET_ADOPTER_PROFILE_REQUEST
		})

		const {data} = await axios.get(`/api/v1/adopter/profile`);

		dispatch({
			type: GET_ADOPTER_PROFILE_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: GET_ADOPTER_PROFILE_FAIL,
			payload: error.response.data.message
		})
	}
}
export const updateAdopterProfile = (adopterData) => async (dispatch) => {
	try{
		dispatch({
			type: UPDATE_ADOPTER_PROFILE_REQUEST
		})

		const config = {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		}

		const {data} = await axios.put(`/api/v1/adopter/profile/update`, adopterData, config);

		dispatch({
			type: UPDATE_ADOPTER_PROFILE_SUCCESS,
			payload: data
		})
	}
	catch(error){
		dispatch({
			type: UPDATE_ADOPTER_PROFILE_FAIL,
			payload: error.response.data.message
		})
	}
}

export const getUser = () => async (dispatch) => {
	try{
		dispatch({
			type: GET_USER_REQUEST
		})

		const {data} = await axios.get(`/api/v1/authorized/user`);

		dispatch({
			type: GET_USER_SUCCESS,
			payload: data.user
		})
	}
	catch(error){
		dispatch({
			type: GET_USER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const removeUser = (id) => async (dispatch) => {
	try{
		dispatch({
			type: REMOVE_USER_REQUEST
		})

		const {data} = await axios.delete(`/api/v1/authorized/user/${id}`);

		dispatch({
			type: REMOVE_USER_SUCCESS,
			payload: data.success
		})
	}
	catch (error){
		dispatch({
			type: REMOVE_USER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const deactivateAdopter = (id) => async (dispatch) => {
	try{
		dispatch({
			type:  DEACTIVATE_ADOPTER_REQUEST
		})

		const {data} = await axios.put(`/api/v1/authorized/adopter/deactivate/${id}`);

		dispatch({
			type: DEACTIVATE_ADOPTER_SUCCESS,
			payload: data.success
		})
	}
	catch(error){
		dispatch({
			type: DEACTIVATE_ADOPTER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const activateAdopter = (id) => async (dispatch) => {
	try{
		dispatch({
			type:  ACTIVATE_ADOPTER_REQUEST
		})

		const {data} = await axios.put(`/api/v1/authorized/adopter/activate/${id}`);

		dispatch({
			type: ACTIVATE_ADOPTER_SUCCESS,
			payload: data.success
		})
	}
	catch(error){
		dispatch({
			type: ACTIVATE_ADOPTER_FAIL,
			payload: error.response.data.message
		})
	}
}

export const clearErrors = () => async (dispatch) => {
	dispatch({
		type: CLEAR_ERRORS
	})
}