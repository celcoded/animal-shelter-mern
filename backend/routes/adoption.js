const express = require('express');
const router = express.Router();

const{
	getAdoptionList,
	getAdoptionData,
	newAdoption,
	updateAdoption
} = require(`../controllers/adoptController`);

const {isAuthenticatedUser, authorizedRoles} = require('../middlewares/auth');

router.route(`/adopt/:id`).put(isAuthenticatedUser, newAdoption);

router.route(`/authorized/adoption-list`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee', 'veterinarian'), getAdoptionList);
router.route(`/authorized/adoption/:id`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getAdoptionData);
router.route(`/authorized/adoption/:id`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), updateAdoption);

module.exports = router;