


const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const cors = require('cors');

dotenv.config();

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log('database connected succesfully');
})
.catch(()=>{console.log("failed to connect")})

//schemas

const doctorShema = new mongoose.Schema({
    name:{
        type:String,

    },
    email:{
        type:String,
    },
    address:{
        type:String
    }
});
// model for doctor

const Doctor = mongoose.model('doctors',doctorShema);


// schema for patient

const patientSchema = new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    age:{
        type:Number
    },
    disease:{
        type:String
    }
}) ;

// model for patient

const Patient = mongoose.model('patients',patientSchema);


// Appointment schema

const appointmentSchema = new mongoose.Schema({

    doctor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'doctors'
    },
    patient:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'patients'
    },
    date:{
        type:Date
    }

});

// APPOINTMENT MODEL
const Appointment = mongoose.model('appointments',appointmentSchema);

// Admin Schema

const userSchema = new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        unique:true
    },
    password:{
        type:String,
    },

    confirm:{
     
        type:String
    }
});

// userModel

const User = mongoose.model('users',userSchema);

// app initialisation

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));


// adding user

app.post('/reg',async(req,res)=>{

    const {name,email,password,confirm} = req.body;

    const verify = await User.findOne({email});

    if(verify){
        return res.json({message:'email already used use another'});
    }
    if(password.length < 4){
        return res.json({message:'password is too short use another'});
    }
    if(password !== confirm){
      return res.json({message:'please enter same passwords'});
    }

    const hashed = await bcrypt.hash(password,10);

    const user = await User.create({

        name,
        email,
        password:hashed
    });
    res.json({user:user,message:"registration succesfully"});

})

//LOGIN

app.post('/login',async(req,res)=>{

    const{email,password} = req.body;

    const check = await User.findOne({email});

    if(!check){
        return res.json({message:"use the correct credentials"});
    }
    const hashed = await bcrypt.compare(password,check.password);
    if(!hashed){
        return res.json({message:'incorrect credentials'});
    }

     res.json({user:check,message:"login successfully"});
});

app.get('/all',async(req,res)=>{

    const user = await User.find()
    res.json({user:user,message:"all user are available"});
});

app.get('/all/:id',async(req,res)=>{

    const verify = await User.findById(req.params.id);
    res.json({user:verify ,message:'only one user found'});
});


app.delete('/del/:id',async(req,res)=>{

    const deleted = await User.findByIdAndDelete(req.params.id);

    res.json({message:"user deleted succesfully"});
});

app.put('/put/:id',async(req,res)=>{

    const {name,email} = req.body;
    const verify = await User.findOne({email});

    if(verify && verify._id.toString() !== req.params.id){
        res.json({message:"email already used"});
    }

    const Update = await User.findByIdAndUpdate(req.params.id,req.body);

    res.json({user:Update,message:"user upated well"});
})

// adding doctors

app.post('/doctor',async(req,res)=>{

    const {name,email,address} = req.body

    const verify = await Doctor.findOne({email});
    if(verify){
        return res.json({message:'doctor already found in the database'});
    }
    const doctor = await Doctor.create(req.body);
    res.json({doctor:doctor,message:"doctors added succesfully"});

});
// delete

app.delete('/deleteDoctor/:id',async(req,res)=>{
    const deleted = await Doctor.findByIdAndDelete(req.params.id);
    res.json({user:deleted,message:"doctor deleted succesfully"});
});
// update

app.put('/putDoctor/:id',async(req,res)=>{

    const {name,email,address} = req.body;

    const verify = await Doctor.findOne({email});
    if(verify && verify._id.toString() !== req.params.id){
        return res.json({message:'email already taken'});
    }
    const doctor = await Doctor.findByIdAndUpdate(req.params.id,req.body);
    res.json({doctor:verify,message:"information updated succesfully"});
})
// gettting doctors


app.get('/getDoctor',async(req,res)=>{

    const all = await Doctor.find();
    res.json({doctors:all,message:"all doctor in the database"});
});

app.get('/getDoctor/:id',async(req,res)=>{

    const doctor = await Doctor.findById(req.params.id);
    res.json({doctor:doctor,message:'doctor in charge'});
});

// adding patient

app.post('/patient',async(req,res)=>{
 
    const {name,email,age,disease} = req.body;
    const verify = await Patient.findOne({email});
    if(verify){
        return res.json({message:"email already used"});
    }
    const patient = await Patient.create(req.body);
    res.json({patient:patient,message:"patient added succesfully"});
});

// getting patient

app.get('/patients',async(req,res)=>{
    const patient = await Patient.find();
    res.json({patient:patient,message:"all patients are available"});
});

app.get('/patient/:id',async(req,res)=>{

    const patient  = await Patient.findById(req.params.id);
    res.json({patient:patient,message:"patient avalable"})
});
// delete patient

app.delete('/deletePatient/:id',async(req,res)=>{

    const deleted = await Patient.findByIdAndDelete(req.params.id);
    res.json({message:"patient deleted successfully"});
});

app.put('/putPatient/:id',async(req,res)=>{
    const {name,email,age,disease} = req.body;
    const verify = await Patient.findOne({email});
    if(verify && verify._id.toString() !== req.params.id){
        return res.json({message:"email already has been taken"});
    }

    const update = await Patient.findByIdAndUpdate(req.params.id,req.body);
    res.json({message:"user updated well",updatedUser:update })
})
// appointment

app.post('/addition',async(req,res)=>{

    const {patientId,doctorId,date} = req.body;

    const doctor = await Doctor.findById(doctorId);
    if(!doctor){
        return res.json({message:"doctor is not found"});
    }

    const patient = await Patient.findById(patientId)
    if(!patient){
        return res.json({message:"patient is not found"});
    }

    const existing = await Appointment.findOne({
        doctor:doctorId,
        patient:patientId,
        date: new Date(date)
    })
    if(existing){
        return res.json({message:"record already found"});
    }

    const appoint = await Appointment.create({
        doctor:doctorId,
        patient:patientId,
        date: new Date(date)

    });

    const populate = await Appointment.findById(appoint._id)
    .populate('doctor', 'name email')
    .populate('patient', 'name email');
     res.json({Appointment:populate,message:"appointment added"});
})

app.get('/geting',async(req,res)=>{
    const response = await Appointment.find()
    .populate('doctor','name email')
    .populate('patient','name email')
    
    res.json({appointment:response,message:"all appointments"});
});

app.get('/geting/:id',async(req,res)=>{

    const appointId = req.params.id;
    const response = await Appointment.findById(appointId)
    .populate('doctor', 'name email')
    .populate('patient' , 'name  email');

    res.json({appointment:response,message:"one gotten"});
})

app.delete('/deleteApp/:id',async(req,res)=>{

    const appointId = req.params.id;

    const deleted = await Appointment.findByIdAndDelete(appointId)
    if(deleted){
        return res.json({message:"appointment deleted"});
    }
});

app.put('/putApp/:id',async(req,res)=>{

    const {doctorId,patientId,date} = req.body;
    const appointId = req.params.id;

    const doctor = await Doctor.findById(doctorId)
    if(!doctor){
        return res.json({message:"doctor not found"});
    }

    const patient = await Patient.findById(patientId)

    if(!patient){
        return res.json({message:"patient not found"});
    }

    const existing = await Appointment.findOne({
        doctor:doctorId,
        patient:patientId,
        date:new Date(date),
        _id:{$ne: appointId}

    });

    if(existing){
        return res.json({message:"record found in the database"});
    }

    const appointment = await Appointment.findByIdAndUpdate(appointId,{

        doctor:doctorId,
        patient:patientId,
        date:new Date(date)

    },
{returnDocument:'after'})
res.json({appointment:appointment,message:"updated"});
})





app.listen(5000);

