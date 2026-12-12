const isNonEmptyString = (val) =>
  typeof val === "string" && val.trim().length > 0;

const isValidStringArray = (val) =>
  Array.isArray(val) && val.every((item) => typeof item === "string");

export const validateCreateService = (req, res, next) => {
  const { title, icon, description, price, serviceTime, included, issues } =
    req.body || {};

  if (
    !isNonEmptyString(title) ||
    !isNonEmptyString(icon) ||
    !isNonEmptyString(description) ||
    !isNonEmptyString(serviceTime) ||
    price === undefined ||
    price === null ||
    price === ""
  ) {
    return res.status(400).json({
      message: "title, icon, description, price, and serviceTime are required",
    });
  }

  const parsedPrice = Number(price);
  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    return res.status(400).json({
      message: "Price must be a valid non-negative number",
    });
  }

  if (included !== undefined && !isValidStringArray(included)) {
    return res.status(400).json({
      message: "included must be an array of strings",
    });
  }

  if (issues !== undefined && !isValidStringArray(issues)) {
    return res.status(400).json({
      message: "issues must be an array of strings",
    });
  }

  next();
};

export const validateUpdateService = (req, res, next) => {
  const body = req.body || {};
  const { title, icon, description, price, serviceTime, included, issues } =
    body;

  if (title !== undefined && !isNonEmptyString(title)) {
    return res.status(400).json({
      message: "title must be a non-empty string",
    });
  }

  if (icon !== undefined && !isNonEmptyString(icon)) {
    return res.status(400).json({
      message: "icon must be a non-empty string",
    });
  }

  if (description !== undefined && !isNonEmptyString(description)) {
    return res.status(400).json({
      message: "description must be a non-empty string",
    });
  }

  if (serviceTime !== undefined && !isNonEmptyString(serviceTime)) {
    return res.status(400).json({
      message: "serviceTime must be a non-empty string",
    });
  }

  if (price !== undefined) {
    const parsedPrice = Number(price);
    if (price === "" || price === null || !Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({
        message: "Price must be a valid non-negative number",
      });
    }
  }

  if (included !== undefined && !isValidStringArray(included)) {
    return res.status(400).json({
      message: "included must be an array of strings",
    });
  }

  if (issues !== undefined && !isValidStringArray(issues)) {
    return res.status(400).json({
      message: "issues must be an array of strings",
    });
  }

  next();
};
