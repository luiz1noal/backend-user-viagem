const express = require("express");
const router = express.Router();
const viagensController = require("../controllers/viagensController");

router.get("/", viagensController.getViagens);
router.get("/:id", viagensController.getViagemById);
router.post("/", viagensController.createViagem);
router.put("/:id", viagensController.updateViagem);
router.delete("/:id", viagensController.deleteViagem);

module.exports = router;
