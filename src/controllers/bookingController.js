import mongoose from "mongoose";
import { uploadToCloudinary } from "../config/cloudinary.js";
import bookingModel from "../models/bookingModel.js";

export const createBooking = async (req, res) => {
  try {
    const {
      customerName,
      serviceType,
      deviceType,
      phoneNumber,
      issueDescription,
    } = req.body;

    let imageUrl = "";
    console.log("file is aagyi", req.file);
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
    }

    if (!customerName || !deviceType || !phoneNumber || !issueDescription) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const booking = await bookingModel.create({
      user: req.user._id,
      customerName,
      serviceType,
      deviceType,
      phoneNumber,
      issueDescription,
      imageUrl,
    });
    console.log(booking);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create booking",
    });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const booking = await bookingModel.find({ user: req.user._id });

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllBooking = async (req, res) => {
  try {
    const bookings = await bookingModel
      .find()
      .populate("user", "firstName lastName email");

    res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Booking ID",
      });
    }

    const validStatuses = ["Pending", "Confirmed", "In Progress", "Completed"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status value",
      });
    }

    const booking = await bookingModel.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true },
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking status updated successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await bookingModel.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this booking",
      });
    }

    if (booking.status === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled",
      });
    }

    if (booking.status !== "Pending" && booking.status !== "Confirmed") {
      return res.status(400).json({
        success: false,
        message: "Only Pending or Confirmed bookings can be cancelled",
      });
    }
    const updatedBooking = await bookingModel.findByIdAndUpdate(
      id,
      { status: "Cancelled" },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking: updatedBooking,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const id = req.params.id;
    const booking = await bookingModel
      .findById(id)
      .populate("user", "firstName lastName email");

    console.log(booking);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await bookingModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
