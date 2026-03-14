const router = require("express").Router();

const positionController = require("../controllers/positionController");

router.get("/teacher-positions", positionController.getPositions);

router.post("/teacher-positions", positionController.createPosition);

module.exports = router;