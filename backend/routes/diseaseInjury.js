const express = require('express');
const router = express.Router();

const{
	getDiseasesInjuries,
	getDiseaseInjury,
	newDiseaseInjury,
	updateDiseaseInjury,
	removeDiseaseInjury
} = require('../controllers/diseaseInjuryController');

const {isAuthenticatedUser, authorizedRoles} = require('../middlewares/auth');

router.route(`/authorized/diseases-injuries`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getDiseasesInjuries);
router.route(`/authorized/disease-injury/:id`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getDiseaseInjury);
router.route(`/authorized/disease-injury/new`).post(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), newDiseaseInjury);
router.route(`/authorized/disease-injury/:id`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), updateDiseaseInjury);
router.route(`/authorized/disease-injury/:id`).delete(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), removeDiseaseInjury);

module.exports = router;