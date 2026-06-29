import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllListings, createListing, deleteListing } from '../controllers/listingController.js';

// Setup __dirname workaround for ES Modules syntax
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// 1. Configure localized disk engine parameters
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Relative path to resolve your uploads folder clean from the routes directory
    cb(null, path.join(__dirname, '/uploads/')); 
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage: storage });

// 2. Map Endpoints and inject Multer directly into the POST pipeline
router.route('/')
  .get(getAllListings)
  .post(upload.single('image'), createListing); // Intercepts 'image' file input right here

router.route('/:id')
  .delete(deleteListing);

export default router;