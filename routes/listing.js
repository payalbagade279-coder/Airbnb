const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const Review = require("./review.js");
const{isLoggedIn , isOwner , validateListing} = require("../middleware.js");

const listingcontroller = require("../controllers/listing.js");
const multer = require('multer');
const{storage} = require("../cloudinaryconfig.js");
const upload  = multer({storage });


router.route("/")
.get(wrapAsync(listingcontroller.index))
.post(upload.single("image"),validateListing, isLoggedIn, wrapAsync(listingcontroller.createListing))

//new route
router.get("/new" , isLoggedIn,listingcontroller.renderNewForm);


router.route("/:id")
.get( isLoggedIn, wrapAsync(listingcontroller.show))
.put(
    isLoggedIn,
     isOwner,
     upload.single("image"),
    validateListing,
     wrapAsync (listingcontroller.update))
.delete( isLoggedIn, isOwner , wrapAsync (listingcontroller.delete));



//edit 
router.get("/:id/edit" ,isLoggedIn,  isOwner, wrapAsync(listingcontroller.editListing));


module.exports = router;