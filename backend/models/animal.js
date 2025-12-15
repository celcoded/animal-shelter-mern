const mongoose = require('mongoose')

const animalSchema = new mongoose.Schema({
	name: {
		type: String,
		required: [true, 'ENTER NAME'],
		trim: true,
		maxLength: [30, 'MAXIMUM LENGTH FOR NAME IS 30 CHARACTERS'],
		minLength: [2, 'MINIMUM FOR NAME LENGTH IS 2 CHARACTERS']
	},
	category: {
		type: String,
		required: [true, 'SELECT A CATEGORY'],
		trim: true,
		enum: {
			values: ['dog', 'cat'],
			message: 'SELECT A CATEGORY'
		}
	},
	breed: {
		type: String,
		required: [true, 'ENTER BREED'],
		trim: true,
		maxLength: [30, 'MAXIMUM LENGTH FOR BREED IS 30 CHARACTERS'],
		minLength: [2, 'MINIMUM LENGTH FOR BREED IS 2 CHARACTERS']
	},
	gender: {
		type: String,
		required: [true, 'ENTER GENDER'],
		trim: true,
		enum: {
			values: ['female', 'male'],
			message: 'SELECT A GENDER'
		},
	},
	approx_age: {
		type: Number,
		required: [true, 'ENTER AGE'],
		default: 1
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
	date_added: {
		type: Date,
		default: Date.now
	},
	adoption: {
		adopter_id: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User'
		},
		adopter_name: {
			type: String,
		},
		date: {
			type: Date
		},
		status: {
			type: String,
			default: 'waiting',
			enum: ['waiting', 'processing', 'adopted']
		}
	},
	health: {
		vet_id: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User'
		},
		vet_name: {
			type: String,
		},
		date: {
			type: Date
		},
		diseasesInjuries: [
			{
				id: {
					type: mongoose.Schema.Types.ObjectId,
					ref: 'DiseasesInjuries'
				},
				name: {
					type: String
				}
			}
		],
		status: {
			type: String,
			required: [true, 'SELECT A STATUS'],
			default: 'waiting',
			enum: {
				values: ['waiting', 'not cleared', 'cleared'],
				message: 'SELECT A STATUS'
			}
		}
	},
	comments: [
		{
			user_name: {
				type: String,
			},
			user_id: {
				type: mongoose.Schema.Types.ObjectId,
				ref: 'Users'
			},
			comment: {
				type: String,
				trim: true,
				maxLength: [1000, 'MAXIMUM LENGTH FOR COMMENT IS 1000 CHARACTERS'],
				minLength: [2, 'MINIMUM LENGTH FOR COMMENT IS 2 CHARACTERS']
			},
			date: {
				type: Date
			}
		}
	]
})

module.exports = mongoose.model('Animal', animalSchema);