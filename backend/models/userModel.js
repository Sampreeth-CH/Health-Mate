import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default:
      'https://cdn.vectorstock.com/i/500p/53/42/user-profile-icon-circle-avatar-vector-22965342.jpg',
  },
  address: {
    type: Object,
    default: { line1: '', line2: '' },
  },
  gender: {
    type: String,
    default: 'not selected',
  },
  dob: {
    type: String,
    default: 'not selected',
  },
  phone: {
    type: String,
    default: '0000000000',
  },
})

const userModel = mongoose.models.user || mongoose.model('user', userSchema)
export default userModel
