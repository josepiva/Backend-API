import Service from "../models/service.js";

export const createService = async (data, userId) => {
  return await Service.create({
    ...data,
    owner: userId,
  });
};

export const getMyServices = async (userId) => {
  return await Service.find({ owner: userId });
};

export const updateService = async (id, userId, data) => {
  const service = await Service.findOne({ _id: id, owner: userId });
  if (!service) {
    const error = new Error("Service not found");
    error.statusCode = 404;
    throw error;
  }

  Object.assign(service, data);
  return await service.save();
};

export const deleteService = async (id, userId) => {
  const service = await Service.findOneAndDelete({
    _id: id,
    owner: userId,
  });

  if (!service) {
    const error = new Error("Service not found");
    error.statusCode = 404;
    throw error;
  }

  return service;
};
