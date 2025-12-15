import {createStore, combineReducers, applyMiddleware} from 'redux';
import thunk from 'redux-thunk';
import {composeWithDevTools} from 'redux-devtools-extension'

import {
	animalsReducer,
	viewAnimalReducer,
	adoptableAnimalsReducer,
	newCommentReducer,
	newAnimalReducer,
	animalReducer,
	
	getAAChartReducer,
	getRAChartReducer,
} from './reducers/animalReducers';

import {
	userReducer,
	newUserReducer,
	getAdoptersReducer,
	getPersonnelsReducer,
	getAdopterReducer,
	getPersonnelReducer,
	updateAdopterProfileReducer,
	updateUserReducer,
	getUserReducer,
	removeUserReducer,
	statusAdopterReducer
} from './reducers/userReducers';

import {
	getDiseasesInjuriesReducer,
	getDiseaseInjuryReducer,
	newDiseaseInjuryReducer,
	diseaseInjuryReducer,
} from './reducers/diseasesInjuriesReducers'

import {
	getCheckupListReducer,
	getCheckupDataReducer,
	newCheckupReducer,
	updateCheckupReducer
} from './reducers/checkupReducers'

import {
	getAdoptionListReducer,
	getAdoptionDataReducer,
	newAdoptionReducer,
	updateAdoptionReducer
} from './reducers/adoptionReducers'

const reducer = combineReducers({
	animals: animalsReducer,
	viewAnimal: viewAnimalReducer,
	adoptableAnimals: adoptableAnimalsReducer,
	newAnimal: newAnimalReducer,
	animal: animalReducer,

	newComment: newCommentReducer,

	AAChart: getAAChartReducer,
	RAChart: getRAChartReducer,

	user: userReducer,
	newUser: newUserReducer,
	// getUser: getUserReducer,
	removedUser: removeUserReducer,
	updateUser: updateUserReducer,

	adopters: getAdoptersReducer,
	statusAdopter: statusAdopterReducer,
	viewAdopter: getAdopterReducer,
	updateAdopterProfile: updateAdopterProfileReducer,

	personnels: getPersonnelsReducer,
	viewPersonnel: getPersonnelReducer,

	records: getDiseasesInjuriesReducer,
	viewRecord: getDiseaseInjuryReducer,
	newRecord: newDiseaseInjuryReducer,
	record: diseaseInjuryReducer,

	checkupList: getCheckupListReducer,
	checkupData: getCheckupDataReducer,
	newCheckup: newCheckupReducer,
	updateCheckup: updateCheckupReducer,

	adoptionList: getAdoptionListReducer,
	adoptionData: getAdoptionDataReducer,
	newAdoption: newAdoptionReducer,
	updateAdoption: updateAdoptionReducer
})

let initialState = {
}


const middleware = [thunk];
const store = createStore(reducer, initialState, composeWithDevTools(applyMiddleware(...middleware)));

export default store;