const User = require('../models/user');
const Animal = require('../models/animal');
const ErrorHandler = require('../utils/errorHandler');
const sendToken = require('../utils/jwtToken');
// const crypto = require('crypto');
const cloudinary = require('cloudinary');
const {OAuth2Client} = require('google-auth-library');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors')

const client = new OAuth2Client("895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com");

exports.getDashboard = async(req, res, next) => {
	
	const rescuedAnimals = await Animal.aggregate([
		{
		$match: {date_added: {$gte: new Date(req.body.rs), $lte: new Date(req.body.re)}}
		},
		{
		$group:{
			_id: {month: {$month: "$date_added"}, year: {$year: "$date_added"}},
			total: {$sum: 1},
			monthYear: {$first: {$concat: [{$toString: {$month: "$date_added"}}, "/", {$toString: {$year: "$date_added"}}]}}
		}}
	])
	const adoptedAnimals = await Animal.aggregate([
		{
		$match: {"adoption.date": {$gte: new Date(req.body.as), $lte: new Date(req.body.ae)}}
		},
		{
		$group:{
			_id: {month: {$month: "$adoption.date"}, year: {$year: "$adoption.date"}},
			total: {$sum: 1},
			monthYear: {$first: {$concat: [{$toString: {$month: "$adoption.date"}}, "/", {$toString: {$year: "$adoption.date"}}]}}
		}}
	])
	
	res.status(200).json({
		success: true,
		adoptedAnimals,
		rescuedAnimals
	})
}

exports.registerUser = catchAsyncErrors(async (req, res, next) => {

	if(!req.body.image){
		return next(new ErrorHandler('IMAGE IS REQUIRED', 400));
	}

	const {name, contact_number, email, password, role} = req.body;

	if(!name){
		return next(new ErrorHandler('ENTER NAME', 400));
	}
	if(!contact_number){
		return next(new ErrorHandler('ENTER CONTACT NUMBER', 400));
	}
	if(!email){
		return next(new ErrorHandler('ENTER E-MAIL ADDRESS', 400));
	}
	if(!password){
		return next(new ErrorHandler('ENTER PASSWORD', 400));
	}

	const image = await cloudinary.v2.uploader.upload(req.body.image, {
		folder: 'users',
		width: 500,
		height: 600,
		gravity: 'face',
		crop: "fill"
	})

	const user = await User.create({
		name,
		contact_number,
		email,
		password,
		role,
		image: {
			public_id: image.public_id,
			url: image.secure_url
		}
	})

	sendToken(user, 200, res);
})

exports.newUser = catchAsyncErrors(async (req, res, next) => {

	if(!req.body.image){
		return next(new ErrorHandler('IMAGE IS REQUIRED', 400));
	}

	if(!req.body.contact_number){
		return next(new ErrorHandler('ENTER CONTACT NUMBER', 400));
	}

	const image = await cloudinary.v2.uploader.upload(req.body.image, {
		folder: 'users',
		width: 500,
		height: 600,
		gravity: 'face',
		crop: "fill"
	})

	const {name, contact_number, email, password, role} = req.body;

	const user = await User.create({
		name,
		contact_number,
		email,
		password,
		role,
		image: {
			public_id: image.public_id,
			url: image.secure_url
		}
	})

	res.status(200).json({
		success: true,
		user
	})
})

exports.registerAdopter = catchAsyncErrors(async (req, res, next) => {

	if(!req.body.image){
		return next(new ErrorHandler('IMAGE IS REQUIRED', 400));
	}

	const {name, contact_number, email, password} = req.body;

	if(!name){
		return next(new ErrorHandler('ENTER NAME', 400));
	}
	if(!contact_number){
		return next(new ErrorHandler('ENTER CONTACT NUMBER', 400));
	}
	if(!email){
		return next(new ErrorHandler('ENTER E-MAIL ADDRESS', 400));
	}
	if(!password){
		return next(new ErrorHandler('ENTER PASSWORD', 400));
	}

	const image = await cloudinary.v2.uploader.upload(req.body.image, {
		folder: 'users',
		width: 500,
		height: 600,
		gravity: 'face',
		crop: "fill"
	})

	const user = await User.create({
		name,
		contact_number,
		email,
		password,
		image: {
			public_id: image.public_id,
			url: image.secure_url
		}
	})

	sendToken(user, 200, res);
})

exports.loginUser = catchAsyncErrors(async(req, res, next) => {
	const {email, password} = req.body;

	if(!email || !password){
		return next(new ErrorHandler('ENTER E-MAIL ADDRESS AND PASSWORD', 400))
	}

	const user = await User.findOne({email}).select('+password');


	if(!user){
		return next(new ErrorHandler('INVALID E-MAIL ADDRESS OR PASSWORD', 401));
	}

	if(user.status === "deactivated"){
		return next(new ErrorHandler('YOUR ACCOUNT HAS BEEN DEACTIVATED', 401));
	}
	
	const isPasswordMatched = await user.comparePassword(password);

	if(!isPasswordMatched){
		return next(new ErrorHandler('INVALID E-MAIL ADDRESS OR PASSWORD', 401))
	}

	sendToken(user, 200, res);
})

exports.googleLoginUser = async(req, res, next) => {
	const {tokenId} = req.body;

	client.verifyIdToken({idToken: tokenId, audience: "895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com"}
		).then(response => {
			const {email_verified, name, email} = response.payload;

			if(email_verified){
				User.findOne({email}).exec(async(err, user) => {
					if(err){
						res.status(400).json({
							error: "ERROR OCCURRED",
						})
					}
					else{
						if(user){
							if(user.status === "deactivated"){
								return next(new ErrorHandler('YOUR ACCOUNT HAS BEEN DEACTIVATED', 401));
							}
							sendToken(user, 200, res);
						}
						else{
							return next(new ErrorHandler('ACCOUNT IS NOT REGISTERED'));
						}
					}
				})
			}
	})
}

exports.googleRegisterUser = catchAsyncErrors(async(req, res, next) => {
	client.verifyIdToken({idToken: req.body.tokenId, audience: "895822822887-5hq3v2ij7j4hnc2ffqikpkde8vja97a4.apps.googleusercontent.com"}
		).then((async(response) => {
			const {email_verified, name, email} = response.payload;

			if(email_verified){
				const user = await User.findOne({email});
				
				if(user){
					return next(new ErrorHandler('ACCOUNT IS ALREADY REGISTERED', 400));
				}

				let password = email;
				
				const newUser = await User.create({
					name,
					email,
					password,
					role: req.body.role,
					googleId: req.body.googleId,
					image: {
						public_id: "none",
						url: "https://res.cloudinary.com/dluizqkwx/image/upload/v1650299468/as-mern/user-default_jopimk.png"
					}
				});
				sendToken(newUser, 200, res);
			}
		}))
})

exports.logout = async(req, res, next) => {
	res.cookie('token', null, {
		expires: new Date(Date.now()),
		httpOnly: true
	})

	res.status(200).json({
		success: true,
		message: 'LOGGED OUT'
	})
}

exports.updateUser = catchAsyncErrors(async(req, res, next) => {

	if(!req.body.contact_number){
		return next(new ErrorHandler('ENTER CONTACT NUMBER', 400));
	}

	const newUserData = {
		name: req.body.name,
		email: req.body.email,
		contact_number: req.body.contact_number,
		role: req.body.role
	}


	if(req.body.image !== ''){
		const user = await User.findById(req.params.id);

		const image_id = user.image.public_id;
		const res = await cloudinary.uploader.destroy(image_id);
		const result = await cloudinary.v2.uploader.upload(req.body.image, {
			folder: 'users',
			width: 500,
			height: 600,
			gravity: 'face',
			crop: "fill"
		})

		newUserData.image = {
			public_id: result.public_id,
			url: result.secure_url
		}
	}

	const user = await User.findByIdAndUpdate(req.params.id, newUserData, {
		new: true,
		runValidators: true
	})

	res.status(200).json({
		success: true
	})
})

exports.getAdopters = async(req, res, next) => {
	const adopters = await User.find({'role': 'adopter'});
	res.status(200).json({
		success: true,
		adopters
	})
}

exports.getPersonnels = async(req, res, next) => {
	const personnels = await User.find({$or: [{'role': 'volunteer'},{'role': 'employee'},{'role': 'veterinarian'}]});
	res.status(200).json({
		success: true,
		personnels
	})
}

exports.getAdopter = async(req, res, next) => {
	const user = await User.findById(req.params.id);
	const adoptedAnimals = await Animal.find({"adoption.status": "adopted", "adoption.adopter_id": req.params.id});
	res.status(200).json({
		success: true,
		user,
		adoptedAnimals
	})
}

exports.getAdopterProfile = async(req, res, next) => {
	const user = await User.findById(req.user.id);
	const adoptedAnimals = await Animal.find({"adoption.status": "adopted", "adoption.adopter_id": req.user.id});
	res.status(200).json({
		success: true,
		adoptedAnimals
	})
}

exports.updateAdopterProfile = catchAsyncErrors(async(req, res, next) => {

	if(!req.body.contact_number){
		return next(new ErrorHandler('ENTER CONTACT NUMBER', 400));
	}

	const newAdopterData = {
		name: req.body.name,
		email: req.body.email,
		contact_number: req.body.contact_number
	}

	if(req.body.image !== ''){
		const user = await User.findById(req.user.id);

		const image_id = user.image.public_id;
		const res = await cloudinary.uploader.destroy(image_id);
		const result = await cloudinary.v2.uploader.upload(req.body.image, {
			folder: 'users',
			width: 500,
			height: 600,
			gravity: 'face',
			crop: "fill"
		})

		newAdopterData.image = {
			public_id: result.public_id,
			url: result.secure_url
		}
	}

	const user = await User.findByIdAndUpdate(req.user.id, newAdopterData, {
		new: true,
		runValidators: true
	})

	if(req.body.password){
		user.password = req.body.password;
		await user.save();
	}

	res.status(200).json({
		success: true
	})
})

exports.getPersonnel = async(req, res, next) => {
	const user = await User.findById(req.params.id);
	res.status(200).json({
		success: true,
		user
	})
}

exports.getUser = async(req, res, next) => {
	const user = await User.findById(req.user.id);
	res.status(200).json({
		success: true,
		user
	})
}

exports.removeUser = async(req, res, next) => {
	let user = await User.findById(req.params.id);

	if(!user){
		return next(new ErrorHandler('USER NOT FOUND', 404));
	}

	await cloudinary.uploader.destroy(user.image.public_id);

	await user.remove();

	res.status(200).json({
		success: true,
		message: 'RECORD REMOVED'
	})
}

exports.deactivateAdopter = catchAsyncErrors(async(req, res, next) => {
	let user = await User.findById(req.params.id);

	if(!user){
		return next(new ErrorHandler('USER NOT FOUND', 404));
	}

	user = await User.findByIdAndUpdate(req.params.id, {
			'status': "deactivated"
		},
		{
			new: true,
			runValidators: true,
			useFindandModify: false
		}
	);

	res.status(200).json({
		success: true,
		message: 'ADOPTER DEACTIVATED'
	})
})

exports.activateAdopter = catchAsyncErrors(async(req, res, next) => {
	let user = await User.findById(req.params.id);

	if(!user){
		return next(new ErrorHandler('USER NOT FOUND', 404));
	}

	user = await User.findByIdAndUpdate(req.params.id, {
			'status': "active"
		},
		{
			new: true,
			runValidators: true,
			useFindandModify: false
		}
	);

	res.status(200).json({
		success: true,
		message: 'ADOPTER ACTIVATED'
	})
})