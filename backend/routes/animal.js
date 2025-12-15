const express = require('express')
const router = express.Router();

const {
	getAnimals,
	getAnimal,
	newAnimal,
	removeAnimal,
	updateAnimal,

	getAdoptableAnimals,

	newComment,

	getAdoptedAnimalsChart,
	getRescuedAnimalsChart,
} = require(`../controllers/animalController`);

const {isAuthenticatedUser, canBeAuthenticatedUser, authorizedRoles} = require('../middlewares/auth');

// ANIMALS
router.route(`/adoptable-animals`).get(getAdoptableAnimals);
router.route(`/animal/:id`).get(getAnimal);

router.route('/animal/:id/comment').put(canBeAuthenticatedUser, newComment);

router.route(`/authorized/animals`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getAnimals);
router.route(`/authorized/animal/new`).post(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), newAnimal);
router.route(`/authorized/animal/:id`).delete(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), removeAnimal);
router.route(`/authorized/animal/:id`).get(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getAnimal);
router.route(`/authorized/animal/:id`).put(isAuthenticatedUser, updateAnimal);

router.route(`/authorized/adopted-animals-chart`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getAdoptedAnimalsChart)
router.route(`/authorized/rescued-animals-chart`).put(isAuthenticatedUser, authorizedRoles('admin','volunteer','employee','veterinarian'), getRescuedAnimalsChart)




module.exports = router;