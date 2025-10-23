import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json()); // Usa o formato JSON

mongoose.connect(process.env.MONGODB_URI, { dbName: 'aulafabricio' })
    .then(() => console.log('MongoDB conectado'))
    .catch(err => console.error('Erro na conexão:', err.message));



