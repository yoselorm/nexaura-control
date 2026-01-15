// routes/organizations.js
const express = require('express');
const { getAllOrganisations, getOrganisationByCode, createOrganisation, updateOrganisation, deleteOrganisation, deleteMedia } = require('../controllers/OrganisationController');
const organisationRouter = express.Router();


// Routes
organisationRouter.get('/', getAllOrganisations);
organisationRouter.get('/:orgCode', getOrganisationByCode);
organisationRouter.post('/', createOrganisation);
organisationRouter.put('/:orgCode', updateOrganisation);
organisationRouter.delete('/:orgCode', deleteOrganisation);
organisationRouter.delete('/:orgCode/media/:mediaId', deleteMedia);

module.exports = organisationRouter;