const router = require("express").Router();

const teacherController = require("../controllers/teacherController");

router.get("/teachers", teacherController.getTeachers);

router.post("/teachers", teacherController.createTeacher);

module.exports = router;