const express = require('express');
const router = express.Router();
const BorrowedBook = require('../models/Books'); // Import the model
const { protect } = require('../middleware/authMiddleware');

// 1. POST - Create a new record
const borrowBook = async (req, res) => {
    try {
        const { bookTitle, isbn, dueDate } = req.body;
        const newBorrow = await BorrowedBook.create({
            user: req.user._id,
            bookTitle,
            isbn,
            dueDate
        });
        res.status(201).json(newBorrow);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 2. GET - Retrieve records
const getMyBorrowedBooks = async (req, res) => {
    try {
        const books = await BorrowedBook.find({ user: req.user._id });
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. PUT - Update an existing record
const returnBook = async (req, res) => {
    try {
        const book = await BorrowedBook.findById(req.params.id);
        if (book) {
            if (book.user.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'User not authorized' });
            }
            book.status = 'returned';
            book.returnDate = Date.now();
            const updatedBook = await book.save();
            res.json(updatedBook);
        } else {
            res.status(404).json({ message: 'Record not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Define Routes
router.route('/')
    .post(protect, borrowBook)
    .get(protect, getMyBorrowedBooks);

router.put('/:id/return', protect, returnBook);

module.exports = router;
