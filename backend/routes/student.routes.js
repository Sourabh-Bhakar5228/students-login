const express = require("express");
const Student = require("../models/Student");

// const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.post("/", async (req, res) => {
  const students = await Student.insertMany(req.body);
  res.json(students);
});

router.put("/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(student);
});

router.delete("/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete({ _id: req.params.id });
  res.json(student);
});

module.exports = router;
