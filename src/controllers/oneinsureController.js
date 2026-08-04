const server = require('../services/oneinsureService.js');
const socket = require('../../index.js');
const fs = require('fs');
const sql = require('mssql');
const puppeteer = require('puppeteer');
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



module.exports = { GetLocations, WaitListEmail, CustomerDetails, SaveJobAppicationDetails, CompanyDetails, LeaderShipDetails, insurerImgs, claimFile, becomePartner ,InvestmentPlanDetails};