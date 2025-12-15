const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
	name: {
		type: String,
		required: [true, 'ENTER NAME'],
		trim: true,
		maxLength: [30, 'MAXIMUM LENGTH FOR NAME IS 30 CHARACTERS'],
		minLength: [2, 'MINIMUM LENGTH FOR NAME IS 2 CHARACTERS']
	},
	status: {
		type: String,
		default: 'active',
		enum: ['active', 'deactivated'],
	},
	contact_number: {
		type: String,
		trim: true,
		maxLength: [11, 'MAXIMUM LENGTH FOR CONTACT NUMBER IS 11 DIGITS'],
		minLength: [3, 'MINIMUM LENGTH FOR CONTACT NUMBER IS 3 DIGITS']
	},
	email: {
		type: String,
		required: [true, 'ENTER E-MAIL ADDRESS'],
		unique: [true, 'E-MAIL ADDRESS ALREADY EXISTS'],
		validate: [validator.isEmail, 'ENTER A VALID E-MAIL ADDRESS']
	},
	password: {
		type: String,
		required: [true, 'ENTER PASSWORD'],
		minLength: [8, 'MINIMUM LENGTH FOR PASSWORD IS 8 CHARACTERS'],
		select: false
	},
	role: {
		type: String,
		default: 'adopter',
		enum: {
			values: ['adopter', 'volunteer', 'veterinarian', 'employee', 'admin'],
			message: 'SELECT A CATEGORY'
		},
	},
	image: {
		public_id: {
			type: String,
			required: true
		},
		url: {
			type: String,
			required: true
		}
	},
	googleId: {
		type: String
	}
})

userSchema.methods.getJwtToken = function(){
	return jwt.sign({id:this._id}, process.env.JWT_SECRET, {
		expiresIn: process.env.JWT_EXPIRES_TIME
	});
}

userSchema.methods.comparePassword = async function (enteredPassword){
	return await bcrypt.compare(enteredPassword, this.password);
}

userSchema.pre('save', async function (next){
	if(!this.isModified('password')){
		next()
	}
	this.password = await bcrypt.hash(this.password, 10);
})

module.exports = mongoose.model('User', userSchema);

