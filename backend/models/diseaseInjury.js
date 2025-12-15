const mongoose = require('mongoose');

const diseasesInjuriesSchema = new mongoose.Schema({
	name: {
		type: String,
		required: [true, 'ENTER NAME'],
		unique: [true, 'NAME ALREADY EXISTS'],
		trim: true,
		maxLength: [30, 'MAXIMUM LENGTH  FOR NAME IS 30 CHARACTERS'],
		minLength: [2, 'MINIMUM LENGTH FOR NAME IS 2 CHARACTERS']
	},
	description: {
		type: String,
		required: [true, 'ENTER DESCRIPTION'],
		trim: true,
		maxLength: [1000, 'MAXIMUM LENGTH FOR DESCRIPTION IS 1000 CHARACTERS'],
		minLength: [2, 'MINIMUM LENGTH FOR DESCRIPTION IS 2 CHARACTERS']
	},
})

module.exports = mongoose.model('DiseasesInjuries', diseasesInjuriesSchema);