const express = require('express')
const Router = express.Router()
const Contact = require('../models/Contact')

Router.post('/add-contact',(req,res)=>{
    const newContact =new Contact9({
        fullName:req.body.name,
        email:req.body.person_email,
        phone:req.body.person_phone,
        address:req.body.add
    })
    newContact.save()
    .then((result)=>{
        console.log('data saved')
        res.status(200).json({
            msg:'data saved'
        })
    })
    .catch((err)=>{
        console.log(err)
        res.status(500).json({error:'something is wrong'})
    })
})


// get all contact

Router.get('/all-contact',async(req,res)=>{
    try{
        const allContact = await Contact.find().select("_id fullName phone email")
        res.status(200).json({
            contact:allContact
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})


// get contact by id
Router.get('/contactById/:id',async(rea,res)=>{
    try
    {
        const id = req.params.id
        const data =await Contact.findById(id).select("_id fullName email phone gender")
        res.status(200).json({
            contact:data
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})


// get contact by gender
Router.get('/gender/:g',async(req,res)=>{
    try
    {
        const contact = await Contact.find({gender:req.params.g})
        res.status(200).json({
            contact:contact
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})



// delete api
Router.delete('/:id',async(rea,res)=>{
    try
    {
        await Contact.deleteone({_is:req.params.id})
        res.status(200).json({
            msg:'data deleted'
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})


// delete many data
Router.delete('/byGender/:gender',async(req,res)=>{
    try
    {
        await Contact.deleteMany({gender:req.params.gender})
        res.status(200).json({
            msg:'all data deleted of this gender....'
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})

module.exports = Router