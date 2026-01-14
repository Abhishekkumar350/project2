const express = require('express');
const fs = require('fs');
const tourController = require('./../controllers/tourController');

const router = express.Router();
router.param('id', tourController.checkID);

//routes
router
  .route('/')
  .get(tourController.getAllTour)
  .post(tourController.checkBody, tourController.creatTour);
router
  .route('/:id')
  .get(tourController.getTour)
  .delete(tourController.deleteTour);
module.exports = router;
