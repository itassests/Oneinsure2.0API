var config = require('../../config/database');
const sql = require('mssql');
const puppeteer = require('puppeteer');
const fs = require("fs");
const path = require("path");
const poolmotor = new sql.ConnectionPool(config.config_Oneinsure);
const poolmotorConnect = poolmotor.connect();

async function GetLocations(Type) {
    try {
        let result = await poolmotor.request()
            .input('Type', sql.Int, Type)
            .execute('App_GetLocationsv1');
        return result.recordset;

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
        return result.recordset[0];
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
        return result.recordset[0];
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

// async function SaveJobAppicationDetails(calldto) {
//     try {

//         let result = await poolmotor.request()
//             .input('Id', sql.Int, calldto.Id)
//             .input('Name', sql.VarChar, calldto.Name)
//             .input('MobileNo', sql.VarChar, calldto.MobileNo)
//             .input('EmailId', sql.VarChar, calldto.EmailId)
//             .input('Qualification', sql.VarChar, calldto.Qualification)
//             .input('TotalExperience', sql.VarChar, calldto.TotalExperience)
//             .input('NoticePeriod', sql.VarChar, calldto.NoticePeriod)
//             .input('CurrentCTC', sql.VarChar, calldto.CurrentCTC)
//             .input('ExpectedCTC', sql.VarChar, calldto.ExpectedCTC)
//             .input('CurrentDesignation', sql.VarChar, calldto.CurrentDesignation)
//             .input('CurrentEmployer', sql.VarChar, calldto.CurrentEmployer)
//             .input('DocumentUrl', sql.VarChar, calldto.DocumentUrl)
//             .input(
//                 'Document',
//                 sql.Image,
//                 calldto.Document
//                     ? Buffer.from(
//                         calldto.Document.replace(/^0x/i, ''),
//                         'hex'
//                     )
//                     : null
//             )
//             .input('CreatedDate', sql.DateTime, calldto.CreatedDate)
//             .input('ModifiedDate', sql.DateTime, calldto.ModifiedDate)
//             .input('CreatedBy', sql.VarChar, calldto.CreatedBy)
//             .input('ModifiedBy', sql.VarChar, calldto.ModifiedBy)
//             .execute('App_SaveAndUpdateJobApplication');
//         return result.recordset;
//     } catch (err) {
//         console.error("SQL Error:", err);
//         throw err;
//     }
// }




async function SaveJobAppicationDetails(calldto) {
    try {

        let documentPath = calldto.DocumentUrl;

        // Save document in Node.js local folder
        if (calldto.Document) {

            let fileBuffer = Buffer.from(
                calldto.Document.replace(/^0x/i, ''),
                'hex'
            );

            let uploadFolder = path.join(
                __dirname,
                "../../uploads"
            );

            if (!fs.existsSync(uploadFolder)) {
                fs.mkdirSync(uploadFolder, {
                    recursive: true
                });
            } 

            let fileName = Date.now() + "_" + calldto.DocumentUrl; 

            documentPath = path.join(
                "uploads",
                fileName
            ).replace(/\\/g, "/");

            fs.writeFileSync(
                path.join(uploadFolder, fileName),
                fileBuffer
            );

            console.log("File saved:", documentPath);

        }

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


            // Save file path
            .input('DocumentUrl', sql.VarChar, documentPath)


            // Save binary also if required
            .input(
                'Document',
                sql.Image,
                calldto.Document
                    ? Buffer.from(
                        calldto.Document.replace(/^0x/i, ''),
                        'hex'
                    )
                    : null
            )


            .input('CreatedDate', sql.DateTime, calldto.CreatedDate)

            .input('ModifiedDate', sql.DateTime, calldto.ModifiedDate)

            .input('CreatedBy', sql.VarChar, calldto.CreatedBy)

            .input('ModifiedBy', sql.VarChar, calldto.ModifiedBy)

            .execute('App_SaveAndUpdateJobApplication');


        return result.recordset;


    } catch (err) {

        console.error("SQL Error:", err);

        throw err;

    }
}
async function CompanyDetails() {
    try {
        let result = await poolmotor.request()
            .execute('sp_CompanyOverview');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}
async function LeaderShipDetails() {
    try {
        let result = await poolmotor.request()
            .execute('sp_Leadership');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}
async function insurerImgs() {
    try {
        let result = await poolmotor.request()
            .execute('sp_InsurerImgs');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

async function claimFile(calldto) {
    try {
        let result = await poolmotor.request()
            .input('IssueId', sql.BigInt, calldto.IssueId)
            .input('FullName', sql.VarChar, calldto.FullName)
            .input('PolicyNumber', sql.VarChar, calldto.PolicyNumber)
            .input('MobileNumber', sql.VarChar, calldto.MobileNumber)
            .input('EmailId', sql.VarChar, calldto.EmailId)
            .input('PolicyBuy', sql.VarChar, calldto.PolicyBuy)
            .input('insuranceType', sql.VarChar, calldto.insuranceType)
            .input('Insurer', sql.VarChar, calldto.Insurer)
            .input('ClaimType', sql.VarChar, calldto.ClaimType)
            .input('Description', sql.VarChar, calldto.Description)
            .execute('sp_ClaimFile');
        return result.recordset[0];
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

async function becomePartner(calldto) {
    try {
        let result = await poolmotor.request()
            .input('FullName', sql.VarChar, calldto.FullName)
            .input('MobileNumber', sql.VarChar, calldto.MobileNumber)
            .input('Email', sql.VarChar, calldto.Email)
            .input('CompanyName', sql.VarChar, calldto.CompanyName)
            .input('City', sql.VarChar, calldto.City)
            .input('ExperinceInInsurance', sql.VarChar, calldto.ExperinceInInsurance)
            .input('IsExistPosCode', sql.VarChar, calldto.IsExistPosCode)
            .input('SellInsuranceType', sql.VarChar, calldto.SellInsuranceType)
            .input('Portfolio', sql.Decimal, calldto.Portfolio)
            .execute('sp_InsertBecomePartner');
        return result.recordset[0];

    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}
async function InvestmentPlanDetails() {
    try {
        let result = await poolmotor.request()
            .execute('sp_GetInvestmentPlans');
        return result.recordset;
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
    becomePartner,
    InvestmentPlanDetails
};
