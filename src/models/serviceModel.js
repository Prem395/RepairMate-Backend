import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },

    icon: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    serviceTime: {
      type: String,
      required: true,
    },

    included: [String],

    issues: [String],
  },
  {
    timestamps: true,
  },
);

const servicesModel = mongoose.model("services", serviceSchema);

export default servicesModel;
