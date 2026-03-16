import express from "express";
const app = express();
import session from "express-session";
import MongoStore from "connect-mongo";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
    store: MongoStore.create({
      mongoUrl: "mongodb://localhost:27017/sessionDB",
      collectionName: "mysessions",
      ttl: 1000 * 60 * 60 * 24,
    }),
  }),
);

app.get("/", (req, res) => {
  if (req.session.username) {
    return res.send(
      `<h1>Username from session is ${req.session.username}</h1>`,
    );
  } else {
    return res.send("No username found in session.");
  }
});

app.get("/set-username", (req, res) => {
  req.session.username = "ssk";
  res.send("<h1>Username has been set in session</h1>");
});

app.get("/get-username", (req, res) => {
  if (req.session.username) {
    return res.send(
      `<h1>Username from session is ${req.session.username}</h1>`,
    );
  } else {
    return res.send("No username found in session.");
  }
});

app.get("/destroy", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).send("Failed to destroy session");
    } else {
      res.send("<h1>Session destroy successfully</h1>");
    }
  });
});

app.listen(3000, () => {
  console.log("Server is running on port http://localhost:3000");
});
