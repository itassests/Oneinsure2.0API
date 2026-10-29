const express = require('express');
const router = express.Router();

const { GetLocations, WaitListEmail, CustomerDetails, SaveJobAppicationDetails, CompanyDetails,
    LeaderShipDetails, insurerImgs, claimFile, becomePartner,
    InvestmentPlanDetails, getOtp, GenerateOTPForMobileApp, verifyOtp, getInfo, getpolicies,
    getPolicyDetails, registerUser, customerClaimsList, getHealthClaims, getMotorClaims, getLifeClaims,getBranchAddress } = require("../../src/controllers/oneinsureController.js");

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

router.post('/investmentPlanDetails', InvestmentPlanDetails, (req, res) => {

});

router.post('/getOtp', getOtp, (req, res) => {

});
router.post('/verifyOtp', verifyOtp, (req, res) => {

});
router.post('/generate-otp', GenerateOTPForMobileApp);

router.post('/verifyOtp', verifyOtp, (req, res) => {

});
router.post('/getInfo', getInfo, (req, res) => {

});
router.post('/getpolicies', getpolicies, (req, res) => {

});

router.post('/getPolicyDetails', getPolicyDetails, (req, res) => {

});
router.post('/registerUser', registerUser, (req, res) => {

});
router.post('/customerClaimsList', customerClaimsList, (req, res) => {

});
router.post('/healthClaims', getHealthClaims, (req, res) => {

});
router.post('/motorClaims', getMotorClaims, (req, res) => {

});
router.post('/lifeClaims', getLifeClaims, (req, res) => {

});
router.get('/branchAddress', getBranchAddress, (req, res) => {

});
router.post('/test', (req, res) => {
    res.send('oneinsure route working');
});


module.exports = router;