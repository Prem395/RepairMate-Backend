import servicesModel from "../models/serviceModel.js";
import mongoose from "mongoose";

const generateSlug = (title) =>
  title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const createService = async (req, res) => {
  try {
    const { title, icon, description, price, serviceTime, included, issues } =
      req.body || {};

    const slug = generateSlug(title);
    if (!slug) {
      return res.status(400).json({
        message: "Service title must contain alphanumeric characters",
      });
    }

    const existingService = await servicesModel.findOne({ slug });
    if (existingService) {
      return res.status(409).json({
        message: "Service with this title already exists",
      });
    }

    const service = await servicesModel.create({
      title: title.trim(),
      slug,
      icon: icon.trim(),
      description: description.trim(),
      price: Number(price),
      serviceTime: serviceTime.trim(),
      included: Array.isArray(included) ? included : [],
      issues: Array.isArray(issues) ? issues : [],
    });

    res.status(201).json({
      message: "Services Create Sucessfully",
      service,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Service with this title already exists",
      });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllServices = async (req, res) => {
  try {
    const services = await servicesModel.find();
    res.status(200).json({
      message: "services loaded sucessfully",
      services,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const serviceId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        message: "Invalid Service ID",
      });
    }
    const service = await servicesModel.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        message: "services not found",
      });
    }

    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateService = async (req, res) => {
  try {
    const serviceId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        message: "Invalid Service ID",
      });
    }

    const { title, icon, description, price, serviceTime, included, issues } =
      req.body || {};

    const updates = {};
    if (title !== undefined) {
      const slug = generateSlug(title);
      if (!slug) {
        return res.status(400).json({
          message: "Service title must contain alphanumeric characters",
        });
      }
      const duplicate = await servicesModel.findOne({
        slug,
        _id: { $ne: serviceId },
      });
      if (duplicate) {
        return res.status(409).json({
          message: "Service with this title already exists",
        });
      }
      updates.title = title.trim();
      updates.slug = slug;
    }
    if (icon !== undefined) updates.icon = icon.trim();
    if (description !== undefined) updates.description = description.trim();
    if (price !== undefined) updates.price = Number(price);
    if (serviceTime !== undefined) updates.serviceTime = serviceTime.trim();
    if (included !== undefined) updates.included = included;
    if (issues !== undefined) updates.issues = issues;

    const service = await servicesModel.findByIdAndUpdate(serviceId, updates, {
      new: true,
      runValidators: true,
    });

    if (!service) {
      return res.status(404).json({
        message: "service not found for update",
      });
    }

    res.status(200).json(service);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Service with this title already exists",
      });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteService = async (req, res) => {
  try {
    const serviceId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        message: "Invalid Service ID",
      });
    }
    const service = await servicesModel.findByIdAndDelete(serviceId);
    if (!service) {
      return res.status(404).json({
        message: "service not found for deleting",
      });
    }
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
