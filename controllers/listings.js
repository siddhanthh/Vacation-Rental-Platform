const Listing = require('../models/listing');
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');

let geocoder = null;
if (process.env.MAPBOX_TOKEN) {
    geocoder = mbxGeocoding({ accessToken: process.env.MAPBOX_TOKEN });
}

module.exports.index = async (req, res) => {
    const listings = await Listing.find({});
    res.render('listings/index', { listings });
}

module.exports.renderNewForm = (req, res) => {
    res.render('listings/new');
}

module.exports.createListing = async (req, res, next) => {
    let geoData = { body: { features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] } };
    
    if (geocoder) {
        geoData = await geocoder.forwardGeocode({
            query: req.body.listing.location,
            limit: 1
        }).send();
    } else {
        console.warn("Mapbox token missing. Geocoding disabled.");
    }

    const listing = new Listing(req.body.listing);
    listing.geometry = geoData.body.features[0].geometry;
    
    if (req.file) {
        listing.image = { url: req.file.path, filename: req.file.filename };
    } else {
        listing.image = { url: 'https://images.unsplash.com/photo-1502672260266-1c1f5523a5b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80', filename: 'default' };
    }
    
    listing.owner = req.user._id;
    await listing.save();
    req.flash('success', 'Successfully made a new listing!');
    res.redirect(`/listings/${listing._id}`);
}

module.exports.showListing = async (req, res) => {
    const listing = await Listing.findById(req.params.id).populate({
        path: 'reviews',
        populate: {
            path: 'author'
        }
    }).populate('owner');
    
    if (!listing) {
        req.flash('error', 'Cannot find that listing!');
        return res.redirect('/listings');
    }
    res.render('listings/show', { listing });
}

module.exports.renderEditForm = async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        req.flash('error', 'Cannot find that listing!');
        return res.redirect('/listings');
    }
    res.render('listings/edit', { listing });
}

module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    
    if (req.file) {
        listing.image = { url: req.file.path, filename: req.file.filename };
    }
    
    
    if (geocoder && req.body.listing.location) {
        const geoData = await geocoder.forwardGeocode({
            query: req.body.listing.location,
            limit: 1
        }).send();
        listing.geometry = geoData.body.features[0].geometry;
    }
    
    await listing.save();
    req.flash('success', 'Successfully updated listing!');
    res.redirect(`/listings/${listing._id}`);
}

module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash('success', 'Successfully deleted listing');
    res.redirect('/listings');
}
