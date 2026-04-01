const express = require("express");
const app = express();
const port = 3000;

const nodemailer = require("nodemailer");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "shankarbhadur6113@gmail.com",
    pass: "iqscjuaunpxdcqlb",
  },
});

app.post("/send-email", async (req, res) => {
  const { email, subject, message } = req.body;
  try {
    const info = await transporter.sendMail({
      from: '"Shankar"<shankarbhadur6113@gmail.com>',
      to: email,
      subject: subject,
      text: message,
    });

    res.json({ message: "Email send successfully", info });
  } catch (error) {
    res.status(500).json({ message: "failed to send email", error });
  }
});
app.get("/", (req, res) => {
  res.render("mailPage");
});

app.listen(port, () => {
  console.log(`Server is running on port : http://localhost:${port}`);
});
