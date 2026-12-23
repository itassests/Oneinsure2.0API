const server = require('../services/oneinsureService.js');
const socket = require('../../index.js');
const fs = require('fs');
const crypto = require('crypto');
const sql = require('mssql');
const puppeteer = require('puppeteer');
const otpService = require('../services/oneinsureService.js');
console.log('OTP service loaded:', typeof otpService);
console.log('OTP function:', typeof otpService.GenerateOTPForMobileApp);
const GetLocations = async (req, res) => {
    try {
        const { Type } = req.body;
        const data = await server.GetLocations(Type);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
const WaitListEmail = async (req, res) => {
    try {
        const { mail } = req.body;
        const data = await server.WaitListEmail(mail);
        res.json(data);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
const CustomerDetails = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.CustomerDetails(calldto);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const SaveJobAppicationDetails = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.SaveJobAppicationDetails(calldto);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const CompanyDetails = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.CompanyDetails(calldto);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
const LeaderShipDetails = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.LeaderShipDetails(calldto);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
const insurerImgs = async (req, res) => {
    try {
        const data = await server.insurerImgs();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

const claimFile = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.claimFile(calldto);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

const becomePartner = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.becomePartner(calldto);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

const InvestmentPlanDetails = async (req, res) => {
    try {
        const data = await server.InvestmentPlanDetails();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

const getOtp = async (req, res) => {
    try {
        const { mobileno } = req.body;
        const data = await server.getOtp(mobileno);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

const verifyOtp = async (req, res) => {

    try {
        const calldto = req.body;

        const data = await server.verifyOtp(calldto);
        const response = data ? Object.values(data)[0] : 0;

        // OneEngage identity hash: HMAC-SHA256(userId) with the server-only secret.
        // userId must match the id the frontend passes to OneEngage.identify (the mobile number).
        let userHash = '';
        const identitySecret = process.env.ONEENGAGE_IDENTITY_SECRET;
        if (Number(response) === 1 && identitySecret && calldto.mobileno) {
            userHash = crypto
                .createHmac('sha256', identitySecret)
                .update(String(calldto.mobileno))
                .digest('hex');
        }

        res.json({ response, userHash });
    } catch (err) {
        console.error('[verifyOtp CONTROLLER ERROR]', err);

        res.status(500).json({
            error: err.message
        });
    }
};

async function GenerateOTPForMobileApp(req, res) {

    try {
        const otpdetails = req.body;

        if (!otpdetails.MobileNo) {
            return res.status(400).json({
                success: false,
                message: 'Mobile number is required'
            });
        }

        const result = await otpService.GenerateOTPForMobileApp(otpdetails);

        return res.json(result);
    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Unable to generate or send OTP',
            error: error.message
        });
    }
}

const getInfo = async (req, res) => {
    try {
        const { Mobile } = req.body;

        const data = await server.getUserInfoByMobile(Mobile);

        if (!data) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        return res.json(data);
    } catch (err) {
        console.error('[getInfo ERROR]', err);
        return res.status(500).json({
            error: err.message
        });
    }
};
const getpolicies = async (req, res) => {
    try {

        const userid = req.body?.userid;

        if (userid === undefined || userid === null || userid === '') {
            return res.status(400).json({
                message: 'userid is required'
            });
        }

        const data = await server.getRegisteredPolicies(Number(userid));

        return res.json(data);
    } catch (err) {
        console.error('[getpolicies ERROR]', err);
        return res.status(500).json({ error: err.message });
    }
};
const getPolicyDetails = async (req, res) => {
    try {

        const calldto = req.body;

        if (!calldto.UserID || !calldto.PolicyID) {
            return res.status(400).json({
                message: 'UserID and PolicyID are required'
            });
        }

        const data = await server.getRegisteredPolicyDetails(calldto);

        return res.json(data);
    } catch (err) {
        console.error('[getPolicyDetails ERROR]', err);
        return res.status(500).json({ error: err.message });
    }
};

const registerUser = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.registeruser(calldto);
        res.json({
            response: data ? Object.values(data)[0] : 0
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

const customerClaimsList = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.getCustomerClaimsList(calldto);
        return res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
const getHealthClaims = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.getHealthClaims(calldto);
        return res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
const getMotorClaims = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.getMotorClaims(calldto);
        return res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
const getLifeClaims = async (req, res) => {
    try {
        const calldto = req.body;
        const data = await server.getLifeClaims(calldto);
        return res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
const getBranchAddress = async (req, res) => {
    try {
       
        const data = await server.getBranchAddress();
        return res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
        return res.status(500).json({ error: err.message });
    }
};
module.exports = {
    GetLocations, WaitListEmail, CustomerDetails, SaveJobAppicationDetails,
    CompanyDetails, LeaderShipDetails, insurerImgs, claimFile, becomePartner, InvestmentPlanDetails,
    getOtp, GenerateOTPForMobileApp, verifyOtp, getInfo, getpolicies,
     getPolicyDetails, registerUser, customerClaimsList, getHealthClaims,getMotorClaims, getLifeClaims,getBranchAddress
};