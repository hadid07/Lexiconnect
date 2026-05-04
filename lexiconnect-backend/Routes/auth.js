const express = require('express');
const authController = require('../controller/auth');

const router = express.Router();


router.post('/signup', authController.signup);

router.post('/login', authController.login);

router.get('/',(req,res)=>{
    res.send("backend working on port 8080");
})
module.exports = router;