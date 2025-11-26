const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const mapController = require('../controllers/Map.Controller');
const {authUser} = authMiddleware;
const {getCoordinates, getDistanceTime, getAutoCompleteSuggestions} = mapController;
const {query} = require('express-validator');

router.get('/get-coordinates',
    query('address').isString().isLength({ min: 3 }),
    authUser,
    getCoordinates
);

router.get('/get-distance-time',
    query('origin').isString().isLength({ min: 3 }),
    query('destination').isString().isLength({ min: 3 }),
    authUser,
    getDistanceTime
)

router.get('/get-suggestions',
    query('input').isString().isLength({ min: 3 }),
    authUser,
    getAutoCompleteSuggestions
)



module.exports = router;