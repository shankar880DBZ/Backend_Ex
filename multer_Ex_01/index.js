import express, { json } from "express";
const app = express();
import upload from "./config/multer.js";
import multerErrorMiddleware from "./middlewares/multerError.middleware.js";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("myform");
});

// upload.single("user_file"); ----------------------> file
// upload.array("user_file", 3); ----------------------> files
// upload.fields([
//   { name: "user_file", maxCount: 1 },
//   { name: "user_documents", maxCount: 3 },
// ]); ------------------------------------------------------> files
app.post(
  "/submit_form",
  upload.fields([
    { name: "user_file", maxCount: 1 },
    { name: "user_documents", maxCount: 3 },
  ]),
  (req, res) => {
    if (!req.files) {
      return res.status(404).send("No file uploaded.");
    }
    res.send(req.files);
  },
);

app.use(multerErrorMiddleware);

app.listen(3000, () => {
  console.log(`Server is running on port : http://localhost:3000`);
});
