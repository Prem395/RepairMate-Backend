import express from "express";
import {
  cancelBooking,
  createBooking,
  getAllBooking,
  getMyBookings,
  updateBookingStatus,
  getBookingById,
  deleteBooking,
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
bookingRouter.get("/bookings/:id", authMiddleWare, getBookingById);
bookingRouter.delete("/bookings/:id", authMiddleWare, cancelBooking);

bookingRouter.get(
  "/admin/bookings",
  authMiddleWare,
  adminMiddleWare,
  getAllBooking,
);
bookingRouter.patch(
  "/admin/bookings/:id",
  authMiddleWare,
  adminMiddleWare,
  updateBookingStatus,
);
bookingRouter.patch(
  "/admin/bookings/:id/cancel",
  authMiddleWare,
  adminMiddleWare,
  cancelBooking,
);

bookingRouter.delete(
  "/admin/bookings/:id",
  authMiddleWare,
  adminMiddleWare,
  deleteBooking,
);

export default bookingRouter;
