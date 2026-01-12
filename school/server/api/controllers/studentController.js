const db = require("../db");

const { studentService } = require("../services")(db);

exports.getStudents = async (req, res, next) =>
{   
    res.status(200).json(await studentService.getStudents());
}

exports.createStudent = async (req, res, next) =>
{
    const { name } = req.body;

    res.status(201).json(await studentService.createStudent({ name }));
}

exports.updateStudent = async (req, res, next) =>
{
    const studentID  = req.studentID;

    const { name } = req.body;

    res.status(200).json(await studentService.updateStudent(studentID, name));
}