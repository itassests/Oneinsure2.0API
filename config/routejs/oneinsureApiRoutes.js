const express = require('express');
const router = express.Router();

const {GetLocations, WaitListEmail,CustomerDetails} = require("../../src/controllers/oneinsureController.js");

router.post('/getLocations', GetLocations, (req, res) => {

});
router.post('/waitListEmail', WaitListEmail, (req, res) => {

});

router.post('/customerDetails', CustomerDetails, (req, res) => {
});

router.post('/test', (req, res) => {
    res.send('oneinsure route working');
});


module.exports = router;