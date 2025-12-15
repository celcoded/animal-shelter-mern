const express = require('express');
const router = express.Router();

const{
	getCheckupList,
	getCheckupData,
	newCheckup,
	updateCheckup
} = require(`../controllers/checkupController`);

const {isAuthenticatedUser, authorizedRoles} = require('../middlewares/auth');

router.route(`/authorized/checkup-list`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getCheckupList);
router.route(`/authorized/checkup/:id`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getCheckupData);
router.route(`/authorized/checkup/new/:id`).put(isAuthenticatedUser, authorizedRoles('admin','veterinarian'), newCheckup);
router.route(`/authorized/checkup/:id`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), updateCheckup);

module.exports = router;
