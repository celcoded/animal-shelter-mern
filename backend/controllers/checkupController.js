const DiseasesInjuries = require('../models/diseaseInjury');
const Animal = require('../models/animal');
const User = require('../models/user');

const ErrorHandler = require('../utils/errorHandler');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors')

exports.getCheckupList = async(req, res, next) => {
	const checkupList = await Animal.find().sort({'health.status': -1});

	if(!checkupList){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	res.status(200).json({
		success: true,
		checkupList
	})
}

exports.getCheckupData = async(req, res, next) => {
	const animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	res.status(200).json({
		success: true,
		animal
	})
}

exports.newCheckup = catchAsyncErrors(async(req, res, next) => {
	const animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	if((req.body.diseasesInjuries.length == 0) && (!req.body.otherDiseaseInjury)){
		return next(new ErrorHandler('ENTER AT LEAST ONE DISEASE OR INJURY', 400));
	}

	let diseasesInjuries = [];

	if(req.body.otherDiseaseInjury){
		const record = await DiseasesInjuries.create({name: req.body.otherDiseaseInjury, description: "No description added."});
		diseasesInjuries.push({id: record._id, name: record.name});
	}

	for(const diseaseInjury of req.body.diseasesInjuries){
		let result = await  DiseasesInjuries.findById(diseaseInjury);
		if(result){
			diseasesInjuries.push({id: result._id, name: result.name});
		}
	}

	const newCheckup = await Animal.findByIdAndUpdate(req.params.id, 
		{
			'health.vet_id': req.user.id,
			'health.vet_name': req.user.name,
			'health.status': req.body.status,
			'health.date': Date.now(),
			'health.diseasesInjuries': diseasesInjuries
		}, 
		{
			new: true,
			runValidators: true,
			useFindandModify: false
		}
	);

	res.status(200).json({
		success: true,
		newCheckup
	})
})

exports.updateCheckup = catchAsyncErrors(async(req, res, next) => {
	const animal = await Animal.findById(req.params.id);

	if(!animal){
		return next(new ErrorHandler('NO RESULT', 404));
	}

	const updateCheckup = await Animal.findByIdAndUpdate(req.params.id,
		{
			'health.status': 'cleared',
			'health.date': Date.now(),
		}, 
		{
			new: true,
			runValidators: true,
			useFindandModify: false
		}
	);

	res.status(200).json({
		success: true
	})
})
