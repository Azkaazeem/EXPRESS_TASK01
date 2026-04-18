const mongoose = require('mongoose');

const dbURI = 'mongodb+srv://azkaazeem804_db_user:KIaRT4FYTWLnZGTn@cluster0.zyi1wcf.mongodb.net/ScureBankDB?retryWrites=true&w=majority';

mongoose.connect(dbURI)
    .then(() => console.log('Zabardast! MongoDB se connection successful ho gaya!'))
    .catch((err) => console.log('Connection failed:', err));

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    accountBalance: {
        type: Number,
        default: 0
    },
    accountType: {
        type: String,
        enum: ['Saving', 'Current'],
        default: 'Saving'
    }
});

const User = mongoose.model('User', userSchema);