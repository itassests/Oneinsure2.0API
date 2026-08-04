const express = require('express');
const router = express.Router();

const {GetLocations, WaitListEmail,CustomerDetails,SaveJobAppicationDetails,CompanyDetails,
    LeaderShipDetails,insurerImgs,claimFile,becomePartner,InvestmentPlanDetails} = require("../../src/controllers/oneinsureController.js");

router.post('/getLocations', GetLocations, (req, res) => {

});
router.post('/waitListEmail', WaitListEmail, (req, res) => {

});

router.post('/customerDetails', CustomerDetails, (req, res) => {
});

router.post('/saveJobApplicationDetails', SaveJobAppicationDetails, (req, res) => {

});

router.post('/companyDetails', CompanyDetails, (req, res) => {

});

router.post('/leadershipDetails', LeaderShipDetails, (req, res) => {

});

router.post('/insurerImgs', insurerImgs, (req, res) => {

});

router.post('/claimFile', claimFile, (req, res) => {

});
router.post('/becomePartner', becomePartner, (req, res) => {

});

router.post('/becomePartner', becomePartner, (req, res) => {

});

router.post('/investmentPlanDetails', InvestmentPlanDetails, (req, res) => {

});

router.post('/test', (req, res) => {
    res.send('oneinsure route working');
});


module.exports = router;