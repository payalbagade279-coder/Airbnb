const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const{listingSchema , reviewSchema} = require("../schema.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const {validateReview, isLoggedIn , isReviewAuthor} = require("../middleware.js");

const reviewcontroller = require("../controllers/review.js");



//post 
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewcontroller.createReview));



//delete comment from mongodb also
router.delete(
    "/:reviewId", isLoggedIn , isReviewAuthor,
    wrapAsync(reviewcontroller.deletereview)
);

module.exports = router;