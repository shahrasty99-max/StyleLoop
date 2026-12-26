import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { fileURLToPath } from "url";

// Get the current file's directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Always save images inside backend/uploads/profiles
const uploadDir = path.resolve(
  __dirname,
  "../../uploads/profiles"
);

// Create folder if it doesn't exist
fs.mkdirSync(uploadDir, { recursive: true });

// Configure image storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const uniqueName = `${crypto.randomUUID()}${extension}`;

    cb(null, uniqueName);
  },
});

// Configure Multer
const uploadProfile = multer({
  storage,

  // Maximum image size: 2 MB
  limits: {
    fileSize: 2 * 1024 * 1024,
  },

  // Allow only images
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return cb(
        new Error("Only JPG, PNG and WEBP images are allowed")
      );
    }

    cb(null, true);
  },
});

export default uploadProfile;