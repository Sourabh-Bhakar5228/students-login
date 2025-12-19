const express = require("express");
const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.get("/all", async (req, res) => {
  res.send("auth route working");
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  // if (!user) {
  //   return res.status(401).json({ message: "invalid credentials" });
  // }

  // const isMatch = await bcrypt.compare(password, user.password);
  // if (!isMatch) return res.status(401).json({ message: "invalid credentials" });

  // const token = jwt.sign(
  //   { Id: user._id },
  //   process.env.sourabh_bhakar_5228_secret_key,
  //   { expiressIn: "2h" }
  // );
  // res.json({ token });
});
module.exports = router;
