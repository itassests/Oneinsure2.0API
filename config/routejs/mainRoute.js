const express = require('express');
const router = express.Router();



const oneinsureApiRoutes = require('./oneinsureApiRoutes.js')
router.use('/OneinsureApi', oneinsureApiRoutes);


// const masterOneinsureRoutes = require('./masteroneinsureRoutes.js')
// router.use('/master', masterOneinsureRoutes);


module.exports = router;