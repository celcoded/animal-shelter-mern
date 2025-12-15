const express = require('express');
const router = express.Router();

const {
	registerUser,
	registerAdopter,
	loginUser,

	googleLoginUser,
	googleRegisterUser,

	logout,

	getAdopters,
	getPersonnels,
	getAdopter,
	getPersonnel,
	getUser,
	newUser,
	removeUser,
	updateUser,

	getAdopterProfile,
	updateAdopterProfile,
	
	deactivateAdopter,
	activateAdopter
} = require('../controllers/userController');

const {isAuthenticatedUser, authorizedRoles} = require('../middlewares/auth');

router.route('/adopter/register').post(registerAdopter);
router.route('/personnel/register').post(registerUser);
router.route('/login').post(loginUser);

router.route('/GoogleLogin').post(googleLoginUser);
router.route('/GoogleRegister').post(googleRegisterUser);

router.route('/logout').get(logout);

router.route('/adopter/profile').get(isAuthenticatedUser, authorizedRoles('adopter'), getAdopterProfile);
router.route('/adopter/profile/update').put(isAuthenticatedUser, authorizedRoles('adopter'), updateAdopterProfile);

router.route(`/authorized/adopters`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getAdopters);
router.route(`/authorized/adopter/:id`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getAdopter);
router.route(`/authorized/adopter/deactivate/:id`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), deactivateAdopter);
router.route(`/authorized/adopter/activate/:id`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), activateAdopter);

router.route(`/authorized/personnels`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getPersonnels);
router.route(`/authorized/personnel/:id`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getPersonnel);

router.route(`/authorized/user/new`).post(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), newUser);
router.route(`/authorized/user/:id`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), updateUser);
router.route(`/authorized/user/:id`).delete(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), removeUser);

router.route(`/authorized/user`).get(isAuthenticatedUser, getUser);

module.exports = router;