const express=require("express");
const cors=require('cors');
const movies=require('./movies_metadata.json');
const app=express();
app.use(cors());
app.use(express.json());
app.get('/api')