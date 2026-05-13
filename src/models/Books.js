const mongoose = require('mongoose');

const borrowedBookSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User' // Links to your existing User model
    },
    bookTitle: {
        type: String,
        required: [true, 'Please add the book title']
    },
    isbn: {
        type: String,
        required: [true, 'Please add the ISBN']
    },
    borrowDate: {
        type: Date,
        default: Date.now
    },
    dueDate: {
        type: Date,
        required: [true, 'Please add a due date']
    },
    returnDate: {
        type: Date
    },
    status: {
        type: String,
        enum: ['borrowed', 'returned', 'overdue'],
        default: 'borrowed'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('BorrowedBook', borrowedBookSchema);
