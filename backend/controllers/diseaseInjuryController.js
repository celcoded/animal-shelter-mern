const DiseasesInjuries = require('../models/diseaseInjury');

const ErrorHandler = require('../utils/errorHandler')
const catchAsyncErrors = require('../middlewares/catchAsyncErrors')

exports.getDiseasesInjuries = async(req, res, next) => {
	const records = await DiseasesInjuries.find().sort({name:1});

	if(!records){
		return next(new ErrorHandler("NO RESULT", 404));
	}

	res.status(200).json({
		success: true,
		records
	})
}

exports.getDiseaseInjury = async(req, res, next) => {
	const record = await DiseasesInjuries.findById(req.params.id);

	if(!record){
		return next(new ErrorHandler("NO RESULT", 404));
	}

	res.status(200).json({
		success: true,
		record
	})
}

exports.newDiseaseInjury = catchAsyncErrors(async(req, res, next) => {
	const record = await DiseasesInjuries.create(req.body);

	res.status(200).json({
		success: true,
		record
	})
})

exports.updateDiseaseInjury = catchAsyncErrors(async(req, res, next) => {
	let record = await DiseasesInjuries.findById(req.params.id);

	if(!record){
		return next(new ErrorHandler("NO RESULT", 404));
	}

	record = await DiseasesInjuries.findByIdAndUpdate(req.params.id, req.body, {
		new: true,
		runValidators: true,
		useFindandModify: false
	})

	res.status(200).json({
		success: true,
		record
	})
})

exports.removeDiseaseInjury = async(req, res, next) => {
	const record = await DiseasesInjuries.findById(req.params.id);

	if(!record){
		return next(new ErrorHandler("NO RESULT", 404));
	}

	await record.remove();

	res.status(200).json({
		success: true,
		message: "RECORD DELETED"
	})
}
