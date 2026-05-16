const express = require('express');
const router = express.Router();
const listings = require('../controllers/listings');
const catchAsync = require('../utils/catchAsync');
const { isLoggedIn, isOwner, validateListing } = require('../middleware');
const multer = require('multer');
const { storage } = require('../cloudConfig');
const upload = multer({ storage });

router.route('/')
    .get(catchAsync(listings.index))
    .post(isLoggedIn, upload.single('listing[image]'), validateListing, catchAsync(listings.createListing));

router.get('/new', isLoggedIn, listings.renderNewForm);

router.route('/:id')
    .get(catchAsync(listings.showListing))
    .put(isLoggedIn, isOwner, upload.single('listing[image]'), validateListing, catchAsync(listings.updateListing))
    .delete(isLoggedIn, isOwner, catchAsync(listings.deleteListing));

router.get('/:id/edit', isLoggedIn, isOwner, catchAsync(listings.renderEditForm));

module.exports = router;
