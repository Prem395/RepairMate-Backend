import express from "express";
import {
  createService,
  deleteService,
  getAllServices,
  getServiceById,
  updateService,
} from "../controllers/serviceController.js";
import { adminMiddleWare } from "../middleware/adminMiddleWare.js";
import { authMiddleWare } from "../middleware/authMiddleWare.js";
import {
  validateCreateService,
  validateUpdateService,
} from "../middleware/validateServices.js";

const serviceRouter = express.Router();

serviceRouter.get("/services", getAllServices);
serviceRouter.post(
  "/create-service",
  authMiddleWare,
  adminMiddleWare,
  validateCreateService,
  createService,
);
serviceRouter.get("/services/:id", getServiceById);
serviceRouter.patch(
  "/services/:id",
  authMiddleWare,
  adminMiddleWare,
  validateUpdateService,
  updateService,
);
serviceRouter.delete(
  "/services/:id",
  authMiddleWare,
  adminMiddleWare,
  deleteService,
);

export default serviceRouter;
