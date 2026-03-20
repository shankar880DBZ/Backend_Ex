import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    const newFileName = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, newFileName + path.extname(file.originalname));
  },
});

/* optional */
const limits = {
  fileSize: 1024 * 1024 * 3,
};

/* optional */
// file.mimetype.startsWith("image/");
const fileFilter = (req, file, cb) => {
  if (file.fieldname === "user_file") {
    if (file.mimetype == "image/jpeg" || file.mimetype == "image/png") {
      cb(null, true);
    } else {
      cb(new Error("Only images are allowed!"), false);
    }
  } else if (file.fieldname === "user_documents") {
    if (file.mimetype == "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only pdf are allowed for documents !"), false);
    }
  } else {
    cb(new Error("Unknown Field."), false);
  }
};

const upload = multer({
  storage: storage,
  
  /* optional */
  limits: limits,
  fileFilter: fileFilter,
});

export default upload;
