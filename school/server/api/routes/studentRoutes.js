const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");

router.get("/", studentController.getStudents);

router.post("/", studentController.createStudent);

router.param("studentID", (req, res, next, studentID) => 
{
    req.studentID = studentID;

    next();
});

router.patch("/:studentID", studentController.updateStudent);

module.exports = router;