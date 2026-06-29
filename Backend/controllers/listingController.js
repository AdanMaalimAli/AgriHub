import Listing from '../models/Listing.js';

// @desc    Retrieve all marketplace floor listings
// @route   GET /api/listings
export const getAllListings = async (req, res) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });
    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Index new livestock or product inventory asset with local image mapping
// @route   POST /api/listings
export const createListing = async (req, res) => {
  try {
    const { title, category, weight, price, location, age, sellerId, sellerName, sellerPhone } = req.body;

    // Build the dynamic URL link if a file was successfully captured
    let imageUrl = "";
    if (req.file) {
      imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const newListing = new Listing({
      title,
      category,
      weight,
      price: parseFloat(price),
      location,
      age,
      imageUrl,
      sellerId,
      sellerName,
      sellerPhone
    });

    await newListing.save();
    res.status(201).json({ message: "Asset successfully listed on exchange.", listing: newListing });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// @desc    De-list/Purge livestock asset from public domain
// @route   DELETE /api/listings/:id
export const deleteListing = async (req, res) => {
  try {
    const targetListing = await Listing.findById(req.params.id);
    if (!targetListing) {
      return res.status(404).json({ message: "Asset listing not found." });
    }

    await targetListing.deleteOne();
    res.status(200).json({ message: "Asset cleanly de-listed from live indices." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};