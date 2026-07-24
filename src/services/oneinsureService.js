var config = require('../../config/database');
const sql = require('mssql');
const puppeteer = require('puppeteer');

const poolmotor = new sql.ConnectionPool(config.config_Oneinsure);
const poolmotorConnect = poolmotor.connect();

async function GetLocations(Type) {
    try {
        let result = await poolmotor.request()
            .input('Type', sql.Int, Type)
            .execute('App_GetLocationsv1');
        return result.recordsets;

    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

async function WaitListEmail(mail) {
    try {
        let result = await poolmotor.request()
            .input('mail', sql.VarChar, mail)
            .execute('SP_InsertWaitListSahay');
        return result.recordsets;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

async function CustomerDetails(calldto) {
    try {
        let result = await poolmotor.request()
            .input('Id', sql.Int, calldto.Id)
            .input('PageName', sql.VarChar, calldto.PageName)
            .input('PageUrl', sql.VarChar, calldto.PageUrl)
            .input('PageData', sql.VarChar, calldto.PageData)
            .execute('App_SaveAndUpdateCustomerDetails');
        return result.recordsets;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}


module.exports = {
    GetLocations,
    WaitListEmail,
    CustomerDetails
};
