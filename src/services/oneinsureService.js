var config = require('../../config/database');
const sql = require('mssql');
const puppeteer = require('puppeteer');
const fs = require("fs");
const path = require("path");
const poolmotor = new sql.ConnectionPool(config.config_Oneinsure);
const poolmotorConnect = poolmotor.connect();

const crypto = require('crypto');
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
async function getOtp(mobileno) {
    try {
        let result = await poolmotor.request()
            .input('mobileno', sql.VarChar, mobileno)
            .execute('App_getOTP');
        return result.recordset[0];
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}

async function verifyOtp(calldto) {

    try {
        if (!calldto) {
            throw new Error('calldto is undefined. Check controller parameters.');
        }

        let result = await poolmotor.request()
            .input('mobileno', sql.VarChar, calldto.mobileno)
            .input('otpstr', sql.VarChar, calldto.otpstr)
            .input('OTPidkey', sql.VarChar, calldto.OTPidkey)
            .input('buyid', sql.VarChar, calldto.buyid)
            .input('UrlReferrer', sql.VarChar, calldto.UrlReferrer)
            .execute('App_VerifyOTP');


        return result.recordset?.[0];
    } catch (err) {
        console.error('[verifyOtp SERVICE ERROR]', err);
        throw err;
    }
}

async function GenerateOTPForMobileApp(otpdetails) {
    console.log('[GenerateOTPForMobileApp] Started');

    try {
        await poolmotorConnect;

        const OTPidKey = crypto.randomUUID().replace(/-/g, '').substring(0, 16);
        const otp = crypto.randomInt(100000, 990000).toString();

        let otpdetailsdto = {
            MobileNo: otpdetails.MobileNo,
            Otpidkey: OTPidKey,
            OTP: otp,
            SourceType: 'MobileApp',
            APPSIGNID: otpdetails.APPSIGNID || ''
        };
        otpdetailsdto = await SaveOtp(otpdetailsdto);

        otpdetailsdto.SourceType = 'MobileApp';
        otpdetailsdto.APPSIGNID = otpdetails.APPSIGNID || '';

        await SendSMSwithOTP(otpdetailsdto);

        // return otpdetailsdto
        const otpResult = await getOtp(otpdetails.MobileNo);

        return {
            MobileNo: otpResult.MobileNo,
            Otpidkey: otpResult.Otpidkey
        };
    } catch (error) {
        console.error('[GenerateOTPForMobileApp ERROR]', error);
        throw error;
    }
}

async function SaveOtp(otpdetailsdto) {
    try {
        const result = await poolmotor.request()
            .input('mobileno', sql.VarChar(50), otpdetailsdto.MobileNo)
            .input('otpIdkey', sql.VarChar(50), otpdetailsdto.Otpidkey)
            .input('otpstr', sql.VarChar(10), otpdetailsdto.OTP)
            .execute('App_SaveAndUpdateOtp');

        return {
            ...otpdetailsdto,
            ...(result.recordset?.[0] || {})
        };
    } catch (error) {
        console.error('[SaveOtp ERROR]', error);
        throw error;
    }
}

async function GetFieldMastersSMSOTP() {
    console.log('[GetFieldMastersSMSOTP] Started');

    try {
        const result = await poolmotor.request()
            .input('masterid', sql.Int, 860)
            .execute('Get_FieldMaster');

        return result.recordset || [];
    } catch (error) {
        console.error('[GetFieldMastersSMSOTP ERROR]', error);
        throw error;
    }
}

async function SendSMSwithOTP(otpdetails) {
    console.log('[SendSMSwithOTP] Started');

    try {
        const smstemplate = await GetFieldMastersSMSOTP();

        console.log('[SendSMSwithOTP] Template count:', smstemplate.length);

        if (smstemplate.length > 0) {
            const template = smstemplate[0];

            let smscontent = !otpdetails.APPSIGNID
                ? template.Option1
                : template.Option3;

            if (typeof smscontent !== 'string') {
                throw new Error('SMS template content is missing');
            }

            smscontent = smscontent.replace(/@@OTP@@/g, otpdetails.OTP);
            smscontent = smscontent.replace(
                /@@APPSIGNID@@/g,
                otpdetails.APPSIGNID || ''
            );

            const smsdto = {
                Message: smscontent,
                BuyNowId: otpdetails.Otpid,
                VisitorId: otpdetails.Otpid,
                Purpose: 1,
                SourceType: otpdetails.SourceType,
                MobileNumber: otpdetails.MobileNo
            };

            await SendSMS_withOtp(smsdto);
        } else {
            console.log('[SendSMSwithOTP] No SMS template found for masterid 860');
        }
    } catch (error) {
        console.error('[SendSMSwithOTP ERROR]', error);
        throw error;
    }
}

async function SendSMS_withOtp(smsdto) {
    console.log('[SendSMS_withOtp] Started');

    try {
        await poolmotorConnect;

        const result = await poolmotor.request()
            .input('message', sql.VarChar(sql.MAX), smsdto.Message)
            .input('mobile', sql.VarChar(50), smsdto.MobileNumber)
            .execute('Util_SendSMS');


        return result;
    } catch (error) {
        console.error('[SendSMS_withOtp ERROR]', error);
        throw error;
    }
}


async function getUserInfoByMobile(mobile) {
    try {
        await poolmotorConnect;

        const userResult = await poolmotor.request()
            .input('Mobile', sql.VarChar(20), mobile)
            .query(`
                SELECT UserId
                FROM RH_RegisteredUser
                WHERE Mobile = @Mobile
            `);

        if (!userResult.recordset?.length) {
            return null;
        }

        const userId = userResult.recordset[0].UserId;

        const result = await poolmotor.request()
            .input('UserId', sql.Int, userId)
            .execute('App_GetRegisteredUserInfo');

        return result.recordset?.[0] ?? null;
    } catch (err) {
        console.error('[getUserInfoByMobile ERROR]', err);
        throw err;
    }
}

async function getRegisteredPolicies(userId) {
    try {
        let result = await poolmotor.request()
            .input('userid', sql.Int, userId)
            .execute('APP_GetRegisteredPoliciesCornerV2');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}

async function getRegisteredPolicyDetails(calldto) {
    try {
        const result = await poolmotor.request()
            .input('UserID', sql.Int, calldto.UserID)
            .input('PolicyID', sql.Int, calldto.PolicyID)
            .execute('APP_GetRegisteredPolicyDetails');

        const recordsetNames = [
            'RigisteredPolicy',
            'MemberDetails',
            'PolicyPayoutDetails',
            'PolicyRiderDetails',
            'MotorPolicyAddons',
            'RigisteredProductFeatures',
            'HealthPolicyCoverages',
            'PolicyTypeCount'
        ];

        const response = result.recordsets.reduce((acc, data, index) => {

            if (Array.isArray(data) && data.length > 0) {
                const key = recordsetNames[index] || `Recordset${index + 1}`;

                acc[key] = data;
            }

            return acc;

        }, {});

        return response;

    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }
}

async function registeruser(calldto) {
    try {
        let result = await poolmotor.request()
            .input('UserId', sql.Int, calldto.UserId)
            .input('Name', sql.VarChar, calldto.Name)
            .input('DOB', sql.VarChar, calldto.DOB)
            .input('City', sql.VarChar, calldto.City)
            .input('Mobile', sql.VarChar, calldto.Mobile)
            .input('EmailID', sql.VarChar, calldto.EmailID)
            .input('Password', sql.VarChar, calldto.Password)
            .input('IsRHuser', sql.Bit, calldto.IsRHuser)
            .input('IsActive', sql.Bit, calldto.IsActive)
            .input('DoneBy', sql.VarChar, calldto.DoneBy)
            .input('chkcontact', sql.Bit, calldto.chkcontact)
            .input('VerifiedOTP', sql.VarChar, calldto.VerifiedOTP)
            .input('Flag', sql.VarChar, calldto.Flag)
            .input('Pincode', sql.VarChar, calldto.Pincode)
            .execute('RHADM_RegisteredUser');
        return result.recordset[0];
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}
async function getCustomerClaimsList(calldto) {
    try {
        let result = await poolmotor.request()
            .input('CustomerID', sql.Int, calldto.CustomerID)
            .execute('APP_GetCustomerClaimList');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}
async function getHealthClaims(calldto) {
    try {
        let result = await poolmotor.request()
            .input('issueId', sql.Int, calldto.issueId)
            .execute('App_Sukoon_GetHealthClaim');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}
async function getMotorClaims(calldto) {
    try {
        let result = await poolmotor.request()
            .input('issueId', sql.Int, calldto.issueId)
            .execute('App_Sukoon_GetMotorClaim');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}
async function getLifeClaims(calldto) {
    try {
        let result = await poolmotor.request()
            .input('ID', sql.Int, calldto.ID)
            .execute('APP_GetlifeclaimDetails');
        return result.recordset;
    } catch (err) {
        console.error("SQL Error:", err);
        throw err;
    }

}

async function getBranchAddress(calldto) {
    try {
        let result = await poolmotor.request()
            .execute('sp_GetBranchAddress');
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
    InvestmentPlanDetails,
    getOtp,
    GenerateOTPForMobileApp,
    SaveOtp,
    GetFieldMastersSMSOTP,
    SendSMSwithOTP,
    SendSMS_withOtp,
    verifyOtp,
    getUserInfoByMobile,
    getRegisteredPolicies,
    getRegisteredPolicyDetails,
    registeruser,
    getCustomerClaimsList,
    getHealthClaims,
    getMotorClaims,
    getLifeClaims,
    getBranchAddress
};
