const Organisation = require('../models/Organisation');

// Get all organisations
exports.getAllOrganisations = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    
    const organisations = await Organisation.find(filter)
      .sort({ createdAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      count: organisations.length,
      data: organisations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching organisations',
      error: error.message
    });
  }
};

// Get single organisation by orgCode
exports.getOrganisationByCode = async (req, res) => {
  try {
    const { orgCode } = req.params;
    
    const organisation = await Organisation.findOne({ 
      orgCode: orgCode.toUpperCase() 
    }).select('-__v');

    if (!organisation) {
      return res.status(404).json({
        success: false,
        message: 'Organisation not found'
      });
    }

    res.status(200).json({
      success: true,
      data: organisation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching organisation',
      error: error.message
    });
  }
};

// Create new organisation
exports.createOrganisation = async (req, res) => {
  try {
    const organisation = await Organisation.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Organisation created successfully',
      data: organisation
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating organisation',
      error: error.message
    });
  }
};

// Update organisation
exports.updateOrganisation = async (req, res) => {
  try {
    const { orgCode } = req.params;

    const organisation = await Organisation.findOneAndUpdate(
      { orgCode: orgCode.toUpperCase() },
      req.body,
      { new: true, runValidators: true }
    );

    if (!organisation) {
      return res.status(404).json({
        success: false,
        message: 'Organisation not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Organisation updated successfully',
      data: organisation
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating organisation',
      error: error.message
    });
  }
};

// Delete organisation
exports.deleteOrganisation = async (req, res) => {
  try {
    const { orgCode } = req.params;

    const organisation = await Organisation.findOneAndDelete({ 
      orgCode: orgCode.toUpperCase() 
    });

    if (!organisation) {
      return res.status(404).json({
        success: false,
        message: 'Organisation not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Organisation deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting organisation',
      error: error.message
    });
  }
};

// Delete specific media from organisation
exports.deleteMedia = async (req, res) => {
  try {
    const { orgCode, mediaId } = req.params;

    const organisation = await Organisation.findOne({ 
      orgCode: orgCode.toUpperCase() 
    });

    if (!organisation) {
      return res.status(404).json({
        success: false,
        message: 'Organisation not found'
      });
    }

    // Remove media by _id
    organisation.media = organisation.media.filter(
      m => m._id.toString() !== mediaId
    );

    await organisation.save();

    res.status(200).json({
      success: true,
      message: 'Media deleted successfully',
      data: organisation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting media',
      error: error.message
    });
  }
};