import {
  createService,
  getMyServices,
  updateService,
  deleteService,
} from "../services/serviceService.js";

export const create = async (req, res, next) => {
  try {
    const service = await createService(req.body, req.user._id);

    res.status(201).json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

export const getMine = async (req, res, next) => {
  try {
    const services = await getMyServices(req.user._id);

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const service = await updateService(
      req.params.id,
      req.user._id,
      req.body
    );

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await deleteService(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Service deleted",
    });
  } catch (error) {
    next(error);
  }
};
