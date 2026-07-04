import express from "express";
import {
  cancelBooking,
  createBooking,
  getAllBooking,
  getMyBookings,
  updateBookingStatus,
  getBookingById,
} from "../controllers/bookingController.js";
import { authMiddleWare } from "../middleware/authMiddleWare.js";
import { adminMiddleWare } from "../middleware/adminMiddleWare.js";
import upload from "../config/multer.js";

const bookingRouter = express.Router();

bookingRouter.post(
  "/createbooking",
  authMiddleWare,
  upload.single("imageUrl"),
  createBooking,
);

bookingRouter.get("/bookings/my", authMiddleWare, getMyBookings);

bookingRouter.get("/bookings", authMiddleWare, adminMiddleWare, getAllBooking);
bookingRouter.patch(
  "/bookings/:id",
  authMiddleWare,
  adminMiddleWare,
  updateBookingStatus,
);
bookingRouter.patch("/bookings/:id/cancel", authMiddleWare, cancelBooking);
bookingRouter.get("/bookings/:id", authMiddleWare, getBookingById);

export default bookingRouter;
