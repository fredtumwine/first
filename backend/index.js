const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const cors = require('cors');

dotenv.config();

// connection

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log('database connected'));

// SCHEMA

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String
    },
    role:{
        enum:['admin','user'],
        type:String
    },
    confirm:{
        type:String
    }
});

const User = mongoose.model('users',userSchema)

// initialize app

const app = express();
app.use(cors());
app.use(express.json());

// registration

app.post('/reg',async(req,res)=>{
   
    const {name,email,password,role,confirm} = req.body;

    const verify = await User.findOne({email})
    if(verify){
        return res.json({message:'email already exist'})
    }
    else if(password !== confirm){
        return res.json({message:'password should match'});
    }
    else if(password.length<4){
        return res.json({message:'password must be 4 characters'})
    }
     else{
    const hashed = await bcrypt.hash(password,10)
    
    const newUser = await User.create({
        name,
        email,
        role,
        password:hashed
    })

    res.json({user:newUser,message:'registration successfully'});
}

});


// LOGIN PAGE

app.post('/login',async(req,res)=>{
  
    const {email,password} = req.body;

    const verify = await User.findOne({email})
    if(!verify){
        return res.json({message:'email doesnot exist'});
    }

    const hashed = await bcrypt.compare(password,verify.password);
    if(!hashed){
        res.json({message:'incorrect password'})
    }

    res.json({
        name:verify.name,
        role:verify.role,
        
        message:'login succesfully'});
})

// RETRIVE

app.get('/all',async(req,res)=>{
   
    const all = await User.find()
    res.json({users:all,message:'all usres'})

})

app.get('/all/:id',async(req,res)=>{

    const same = await User.findById(req.params.id)
    res.json({user:same,message:'only one user found'})
})


// delete

app.delete('/del/:id',async(req,res)=>{

    const del = await User.findByIdAndDelete(req.params.id)
    res.json({user:del,message:'user deleted succesfully'});
})

// update

app.put('/put/:id',async(req,res)=>{

    const {name,email,role} = req.body

    const verify = await User.findOne({email})
    if(verify && verify._id.toString() !==req.params.id){
        res.json({message:'use another email this exists'});
    }
    
   

  
    
    const update = await User.findByIdAndUpdate(req.params.id,{

        name,
        email,
        
        role,
    
    })

    res.json({newUser:update,message:'user updated'});

})

app.listen(process.env.PORT)