const Teacher = require("../models/Teacher");

const generateTeacherCode = async () => {

  let code;

  while (true) {

    code = Math.floor(1000000000 + Math.random() * 9000000000).toString();

    const exist = await Teacher.findOne({ code });

    if (!exist) break;
  }

  return code;
};

module.exports = generateTeacherCode;