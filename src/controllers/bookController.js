const BorrowedBook = require('../models/Books');

// @desc    Borrow a new book
// @route   POST /api/books
// @access  Private
const borrowBook = async (req, res) => {
  try {
    const { bookTitle, isbn, dueDate } = req.body;
    const newBorrow = await BorrowedBook.create({
      user: req.user._id,
      bookTitle,
      isbn,
      dueDate,
    });
    res.status(201).json(newBorrow);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get logged in user's borrowed books
// @route   GET /api/books
// @access  Private
const getMyBorrowedBooks = async (req, res) => {
  try {
    const books = await BorrowedBook.find({ user: req.user._id });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Return a borrowed book
// @route   PUT /api/books/:id/return
// @access  Private
const returnBook = async (req, res) => {
  try {
    const book = await BorrowedBook.findById(req.params.id);

    if (book) {
      // Check if the book belongs to the user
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

module.exports = {
  borrowBook,
  getMyBorrowedBooks,
  returnBook,
};
