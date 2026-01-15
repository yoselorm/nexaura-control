require('dotenv').config();
const express = require('express');
const cors = require('cors')
const database = require('./config/db');
const organisationRouter = require('./routes/OrganisationRoute');

const app = express()
app.use(cors({
    origin: '*', // or specific domain (recommended below)
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));
  


// app.use(express.json())
// app.use(express.urlencoded({extended:true}))
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ limit: '25mb', extended: true }));

database()

app.use('/api/organisations',organisationRouter);

const PORT = process.env.PORT ||  4000

app.listen(PORT,()=>{
    console.log(`App is running on port ${PORT}`)
})