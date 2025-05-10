// import express from "express";
// import {sendReservation} from "../controller/reservation.js"


// const router=express.Router();
// router.post('/send',sendReservation);


// export default router;



import express from "express";
import { sendReservation } from "../controller/reservation.js";

const router = express.Router();

// POST route for handling reservation creation
router.post('/send', sendReservation);

export default router;
