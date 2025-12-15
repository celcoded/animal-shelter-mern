const Animal = require('../models/animal');

const APIFeatures = require('../utils/apiFeatures');
const ErrorHandler = require('../utils/errorHandler');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors')

const cloudinary = require('cloudinary');

const Filter = require('bad-words');

exports.getAnimals = async(req, res, next) => {

	const animals = await Animal.find();

	if(!animals){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	res.status(200).json({
		success: true,
		animals
	})
}

exports.getAnimal = async(req, res, next) => {
	const animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('ANIMAL NOT FOUND', 404));
	}

	res.status(200).json({
		success: true,
		animal,
		message: "GET ANIMAL"
	})
}

exports.getAdoptedAnimalsChart = async(req, res, next) => {
	let adoptedAnimals = [];
	console.log(req.body)
	if(req.body.AAyearly === true){
		adoptedAnimals = await Animal.aggregate([
			{
			$match: {"adoption.date": {$gte: new Date(req.body.as), $lte: new Date(req.body.ae)}, "adoption.status": "adopted"}
			},
			{
			$group:{
				_id: {year: {$year: "$adoption.date"}},
				total: {$sum: 1}
			}},
			{
			$sort: {"_id.year": 1, "_id.month": 1}
			}
		])
	}
	else{
		adoptedAnimals = await Animal.aggregate([
			{
			$match: {"adoption.date": {$gte: new Date(req.body.as), $lte: new Date(req.body.ae)}, "adoption.status": "adopted"}
			},
			{
			$group:{
				_id: {month: {$month: "$adoption.date"}, year: {$year: "$adoption.date"}},
				total: {$sum: 1}
			}},
			{
			$sort: {"_id.year": 1, "_id.month": 1}
			}
		])
	}
	
	res.status(200).json({
		success: true,
		adoptedAnimals,
	})
}

exports.getRescuedAnimalsChart = async(req, res, next) => {
	let rescuedAnimals = [];

	if(req.body.RAyearly === true){
		rescuedAnimals = await Animal.aggregate([
			{
			$match: {date_added: {$gte: new Date(req.body.rs), $lte: new Date(req.body.re)}}
			},
			{
			$group:{
				_id: {year: {$year: "$date_added"}},
				total: {$sum: 1}
			}},
			{
			$sort: {"_id.year": 1, "_id.month": 1}
			}
		])
	}
	else{
		rescuedAnimals = await Animal.aggregate([
			{
			$match: {date_added: {$gte: new Date(req.body.rs), $lte: new Date(req.body.re)}}
			},
			{
			$group:{
				_id: {month: {$month: "$date_added"}, year: {$year: "$date_added"}},
				total: {$sum: 1}
			}},
			{
			$sort: {"_id.year": 1, "_id.month": 1}
			}
		])
	}
	
	res.status(200).json({
		success: true,
		rescuedAnimals
	})
}

exports.getAdoptableAnimals = async(req, res, next) => {
	
	const apiFeatures = new APIFeatures(Animal.find(), req.query).search().filter();

	let searchAnimals = await apiFeatures.query;

	const breeds = await Animal.aggregate([
		{
		$match: {category: req.query.category}
		},
		{
		$group:{
			_id: "$breed",
			breed: {$first: "$breed"}
		}},
		{
		$sort: {"_id": 1}
		}
	])

	const adoptableAnimals = await Animal.find({'adoption.adopter_id': null, 'health.status': 'cleared'});

	if(!adoptableAnimals){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	res.status(200).json({
		success: true,
		adoptableAnimals,
		searchAnimals,
		breeds
	})
}

exports.newAnimal = catchAsyncErrors(async(req, res, next) => {

	if(!req.body.image){
		return next(new ErrorHandler('IMAGE IS REQUIRED', 400));
	}

	const image = await cloudinary.v2.uploader.upload(req.body.image, {
		folder: 'animals',
		width: 500,
		height: 600,
		gravity: 'center',
		crop: "fill"
	});

	const{name, category, breed, gender, approx_age} = req.body;

	const animal = await Animal.create({
		name,
		category,
		breed,
		gender,
		approx_age,
		image: {
			public_id: image.public_id,
			url: image.secure_url
		}
	});

	res.status(201).json({
		success: true,
		animal
	})
})

exports.updateAnimal = catchAsyncErrors(async(req, res, next) => {
	let animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('ANIMAL NOT FOUND', 404));
	}

	const animalUpdate = {
		category: req.body.category,
		breed: req.body.breed,
		name: req.body.name,
		gender: req.body.gender,
		approx_age: req.body.approx_age
	}

	if(req.body.image !== ''){
		const image_id = animal.image.public_id;
		const remove = await cloudinary.uploader.destroy(image_id);

		const image = await cloudinary.v2.uploader.upload(req.body.image, {
			folder: 'animals',
			width: 500,
			height: 600,
			gravity: 'center',
			crop: "fill"
		})

		animalUpdate.image = {
			public_id: image.public_id,
			url: image.secure_url
		}
	}

	animal = await Animal.findByIdAndUpdate(req.params.id, animalUpdate,{
		new: true,
		runValidators: true,
		useFindandModify: false
	})

	res.status(200).json({
		success: true,
		animal
	})
})

exports.removeAnimal = catchAsyncErrors(async(req, res, next) => {
	let animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('ANIMAL NOT FOUND', 404));
	}

	await cloudinary.uploader.destroy(animal.image.public_id);
	await animal.remove();

	res.status(200).json({
		success: true,
		message: 'RECORD REMOVED'
	})
})

exports.newComment = catchAsyncErrors(async(req, res, next) => {
	const filter = new Filter();
	filter.addWords('badwords');

	const animal = await Animal.findById(req.params.id);

	if(!req.user){
		if(!req.body.user_name){
			return next(new ErrorHandler('ENTER NAME', 400));
		}
	}
	if(!req.body.comment){
		return next(new ErrorHandler('ENTER COMMENT', 400));
	}

	if(req.user){
		req.body.user_id = req.user.id;
		req.body.user_name = req.user.name;
	}

	if(!animal){
		return next(new ErrorHandler('ANIMAL NOT FOUND', 404));
	}
	req.body.date = Date.now()

	if(filter.isProfane(req.body.comment)){
		return next(new ErrorHandler('PROFANITIES ARE NOT ALLOWED', 400));
	}
	if(filter.isProfane(req.body.user_name)){
		return next(new ErrorHandler('PROFANITIES ARE NOT ALLOWED', 400));
	}

	animal.comments.push(req.body);
	await animal.save({validateBeforeSave: true});

	res.status(200).json({
		success: true
	})
})