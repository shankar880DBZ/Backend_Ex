import multer from 'multer';

const multerErrorMiddleware = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_UNEXPECTED_FILE"){
      return res.status(404).send(`Error: Too many files uploaded.`);
    }
      // A Multer error occurred when uploading.
      return res.status(404).send(`Multer error: ${err.message} : ${err.code}`);
  } else if (err) {
    // An unknown error occurred when uploading.
    return res.status(500).send(`Something went wrong. ${err.message}`);
  }
  // Everything went fine.
  next();
};

export default multerErrorMiddleware;