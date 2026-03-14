const Teacher = require("../models/Teacher");
const User = require("../models/User");
const generateCode = require("../utils/generateCode");

exports.getTeachers = async (req, res) => {

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const teachers = await Teacher.find({ isDeleted: false })

    .populate("userId")

    .populate("teacherPositions")

    .skip(skip)

    .limit(limit);

  const result = teachers.map((t) => ({

    code: t.code,

    name: t.userId.name,

    email: t.userId.email,

    phoneNumber: t.userId.phoneNumber,

    address: t.userId.address,

    isActive: t.isActive,

    positions: t.teacherPositions.map((p) => p.name),

    degrees: t.degrees.map((d) => ({
      type: d.type,
      school: d.school
    }))
  }));

  res.json(result);
};

exports.createTeacher = async (req, res) => {

  const { name, email, phoneNumber, address, identity, dob,
          teacherPositions, degrees } = req.body;

  const existEmail = await User.findOne({ email });

  if (existEmail) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const user = await User.create({
    name,
    email,
    phoneNumber,
    address,
    identity,
    dob,
    role: "TEACHER"
  });

  const code = await generateCode();

  const teacher = await Teacher.create({
    userId: user._id,
    code,
    teacherPositions,
    degrees
  });

  res.json(teacher);
};