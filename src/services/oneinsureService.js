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

async function SaveJobAppicationDetails(calldto) {
    try {
        let result = await poolmotor.request()
            .input('Id', sql.Int, calldto.Id)
            .input('Name', sql.VarChar, calldto.Name)
            .input('MobileNo', sql.VarChar, calldto.MobileNo)
            .input('EmailId', sql.VarChar, calldto.EmailId)
            .input('Qualification', sql.VarChar, calldto.Qualification)
            .input('TotalExperience', sql.VarChar, calldto.TotalExperience)
            .input('NoticePeriod', sql.VarChar, calldto.NoticePeriod)
            .input('CurrentCTC', sql.VarChar, calldto.CurrentCTC)
            .input('ExpectedCTC', sql.VarChar, calldto.ExpectedCTC)
            .input('CurrentDesignation', sql.VarChar, calldto.CurrentDesignation)
            .input('CurrentEmployer', sql.VarChar, calldto.CurrentEmployer)
            .input('DocumentUrl', sql.VarChar, calldto.DocumentUrl)
            .input('Document', sql.Image, calldto.Document)
            .input('CreatedDate', sql.DateTime, calldto.CreatedDate)
            .input('ModifiedDate', sql.DateTime, calldto.ModifiedDate)
            .input('CreatedBy', sql.VarChar, calldto.CreatedBy)
            .input('ModifiedBy', sql.VarChar, calldto.ModifiedBy)
            .execute('App_SaveAndUpdateJobApplication');
        return result.recordsets;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}
async function CompanyDetails() {
    try {
        let result = await poolmotor.request()
            .execute('sp_CompanyOverview');
        return result.recordsets;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}
async function LeaderShipDetails() {
    try {
        let result = await poolmotor.request()
            .execute('sp_Leadership');
        return result.recordsets;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}
async function insurerImgs() {
    try {
        let result = await poolmotor.request()
            .execute('sp_InsurerImgs');
        return result.recordsets;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

async function claimFile() {
    try {
        let result = await poolmotor.request()
            .input('IssueId', sql.BigInt, calldto.IssueId)
            .input('FullName', sql.varchar, calldto.FullName)
            .input('PolicyNumber', sql.varchar, calldto.PolicyNumber)
            .input('MobileNumber', sql.varchar, calldto.MobileNumber)
            .input('EmailId', sql.varchar, calldto.EmailId)
            .input('PolicyBuy', sql.varchar, calldto.PolicyBuy)
            .input('insuranceType', sql.varchar, calldto.insuranceType)
            .input('Insurer', sql.varchar, calldto.Insurer)
            .input('ClaimType', sql.varchar, calldto.ClaimType)
            .input('Description', sql.varchar, calldto.Description)
            .execute('sp_ClaimFile');
        return result.recordsets;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

async function becomePartner() {
    try {
        let result = await poolmotor.request()
            .input('FullName', sql.VarChar, calldto.FullName)
            .input('MobileNumber', sql.VarChar, calldto.MobileNumber)
            .input('Email', sql.VarChar, calldto.Email)
            .input('CompanyName', sql.VarChar, calldto.CompanyName)
            .input('City', sql.VarChar, calldto.City)
            .input('InsuranceExperince', sql.VarChar, calldto.InsuranceExperince)
            .input('PosCode', sql.VarChar, calldto.PosCode)
            .input('InsuranceType', sql.VarChar, calldto.InsuranceType)
            .input('PortfolioInr', sql.VarChar, calldto.PortfolioInr)
            .execute('sp_BecomePartner');
        return result.recordsets;

    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}


module.exports = {
    GetLocations,
    WaitListEmail,
    CustomerDetails,
    SaveJobAppicationDetails,
    CompanyDetails,
    LeaderShipDetails,
    insurerImgs,
    claimFile,
    becomePartner
};
