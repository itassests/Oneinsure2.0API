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

module.exports = { GetLocations, WaitListEmail, CustomerDetails }   