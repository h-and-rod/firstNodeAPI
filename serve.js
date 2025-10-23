import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json()); // Usa o formato JSON

mongoose.connect(process.env.MONGODB_URI, { dbName: 'aulafabricio' })
    .then(() => console.log('MongoDB conectado'))
    .catch(err => console.error('Erro na conexão:', err.message));


// Modelo Aluno
const alunoSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true, minlength: 2 },
  idade: { type: Number, required: true, min: 0, max: 120 },
  curso: { type: String, required: true, trim: true },
  notas: { type: [Number], default: [], validate: v => v.every(n => n >= 0 && n <= 10) }
}, { collection: 'Alunos', timestamps: true });

const Aluno = mongoose.model('Aluno', alunoSchema, 'Alunos');
