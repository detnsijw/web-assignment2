const ProfileModel = require('../models/profileModel');

const getAllProfiles = (req, res, next) => {
  try {
    const profiles = ProfileModel.getAll();
    res.status(200).json({
      status: 'success',
      count: profiles.length,
      data: profiles
    });
  } catch (err) {
    next(err);
  }
};

const getProfileById = (req, res, next) => {
  try {
    const profile = ProfileModel.getById(req.params.id);
    if (!profile) {
      return res.status(404).json({
        status: 'error',
        message: `Profile with ID ${req.params.id} not found`
      });
    }
    res.status(200).json({
      status: 'success',
      data: profile
    });
  } catch (err) {
    next(err);
  }
};

const createProfile = (req, res, next) => {
  try {
    const created = ProfileModel.create(req.body);
    res.status(201).json({
      status: 'success',
      data: created
    });
  } catch (err) {
    next(err);
  }
};

const updateProfile = (req, res, next) => {
  try {
    const updated = ProfileModel.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({
        status: 'error',
        message: `Profile with ID ${req.params.id} not found`
      });
    }
    res.status(200).json({
      status: 'success',
      data: updated
    });
  } catch (err) {
    next(err);
  }
};

const deleteProfile = (req, res, next) => {
  try {
    const deleted = ProfileModel.remove(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        status: 'error',
        message: `Profile with ID ${req.params.id} not found`
      });
    }
    res.status(200).json({
      status: 'success',
      message: `Profile with ID ${req.params.id} deleted successfully`
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};