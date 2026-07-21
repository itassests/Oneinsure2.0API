
const config_Oneinsure_dev = {
    user: process.env.DB_MOTOR_POINTS_USER,
    password: process.env.DB_MOTOR_POINTS_PASSWORD,
    server: process.env.DB_MOTOR_POINTS_SERVER,
    database: process.env.DB_MOTOR_POINTS_NAME,
    port: parseInt(process.env.DB_MOTOR_POINTS_PORT),
    requestTimeout: 300000,
    options: {
        encrypt: false,
        trustServerCertificate: true,
    }
};



module.exports = {
    config_Oneinsure: config_Oneinsure_dev,

};