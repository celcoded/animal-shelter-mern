const Animal = require('../models/animal');
const Adopter = require('../models/user');

const ErrorHandler = require(`../utils/errorHandler`);
const catchAsyncErrors = require('../middlewares/catchAsyncErrors')

exports.getAdoptionList = async (req, res, next) =>{
	const adoptionList = await Animal.find({'adoption.adopter_id': {$ne: null}});

	if(!adoptionList){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	res.status(200).json({
		success: true,
		adoptionList
	})
}

exports.getAdoptionData = async (req, res, next) =>{
	const adoptionData = await Animal.find({_id: req.params.id, 'adoption.adopter_id': {$ne: null}});

	if(!adoptionData){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	res.status(200).json({
		success: true,
		adoptionData
	})
}

exports.newAdoption = catchAsyncErrors(async (req, res, next) =>{
	const animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	const adopter = await Adopter.findById(req.user.id);

	const newAdoption = await Animal.findByIdAndUpdate(req.params.id, 
		{
			'adoption.adopter_id': req.user.id,
			'adoption.adopter_name': req.user.name,
			'adoption.status': 'processing',
			'adoption.date': Date.now()
		}, 
		{
			new: true,
			runValidators: true,
			useFindandModify: false
		}
	);

	res.status(200).json({
		success: true,
		newAdoption
	})
})

exports.updateAdoption = catchAsyncErrors(async (req, res, next) =>{
	let animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	let message = '';
	let updateAdoption = '';

	if(req.body.status === "adopted"){	
		updateAdoption = await Animal.findByIdAndUpdate(req.params.id, {
			'adoption.status': req.body.status,
			'adoption.date': Date.now()
		}, {
			new: true,
			runValidators: true,
			useFindandModify: false
		});

		message = "ADOPTION APPROVED";
	}
	else{
		updateAdoption = await Animal.findByIdAndUpdate(req.params.id,
			{
				'adoption.adopter_id': null,
				'adoption.adopter_name': null,
				'adoption.date': null,
				'adoption.status': 'waiting'
			}, 
			{
			new: true,
			runValidators: true,
			useFindandModify: false
		});
	}


	if(updateAdoption.adoption.status === "adopted"){
	}
	else{
		message = "ADOPTION REJECTED";
	}

	res.status(200).json({
		success: true,
		message: message
	})
})