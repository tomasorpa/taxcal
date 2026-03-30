const { Router } = require("express");
const { calcTaxes } = require("../controllers/calc");

const router = Router()


router.post("/", calcTaxes)
module.exports=router