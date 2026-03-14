const Position = require("../models/TeacherPosition");

exports.getPositions = async (req, res) => {

  const positions = await Position.find({
    isDeleted: false
  });

  res.json(positions);
};

exports.createPosition = async (req, res) => {

  const { name, code, des } = req.body;

  const exist = await Position.findOne({ code });

  if (exist) {
    return res.status(400).json({
      message: "Code already exists"
    });
  }

  const position = await Position.create({
    name,
    code,
    des
  });

  res.json(position);
};