
const express = require('express');
const router = express.Router();

router.get('/:userId',(req,res)=>{
    const userId=req.params.userId;
     res.send(`Fetching a cart with id  ${userId}`);   
})

router.post('/:userId',(req,res)=>{
    const userId=req.params.userId;
     res.send(`Creating a cart with id  ${userId}`)
})

module.exports = router;