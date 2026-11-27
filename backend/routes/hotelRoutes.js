const express = require("express");
const router = express.Router();

const {
    addHotel,
    getHotels,
    updateHotel,
    deleteHotel
} = require("../controllers/hotelController");

const upload = require("../middleware/upload");

router.post("/", upload.single("image"), addHotel);

router.get("/", getHotels);
router.put("/:id", upload.single("image"), updateHotel);
router.delete("/:id", deleteHotel);
module.exports = router;