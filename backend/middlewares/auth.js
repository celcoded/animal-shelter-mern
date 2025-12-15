const User = require('../models/user');
const jwt = require('jsonwebtoken');
const ErrorHandler = require('../utils/errorHandler');

exports.isAuthenticatedUser = async (req, res, next) => {
	const {token} = req.cookies;

	if(!token){
		return next(new ErrorHandler('LOGIN TO CONTINUE', 401));
	}
	const decoded = jwt.verify(token, process.env.JWT_SECRET)
	req.user = await User.findById(decoded.id);

	next();
};

exports.canBeAuthenticatedUser = async (req, res, next) => {
	const {token} = req.cookies;

	if(!token){
		return next(null);
	}
	const decoded = jwt.verify(token, process.env.JWT_SECRET)
	req.user = await User.findById(decoded.id);

	next();
};

exports.authorizedRoles = (...roles) =>{
	return (req, res, next) => {
		if(!roles.includes(req.user.role)){
			return next(new ErrorHandler(`${req.user.role} IS NOT AUTHORIZED`, 403))
		}
		next();
	}
}