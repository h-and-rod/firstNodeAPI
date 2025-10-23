import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json()); // Usa o formato JSON

mongoose.connect(process.env.MONGODB_URI, { dbName: 'Aulas' })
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

// Configuração dos end-points:
//

// Rota inicial (equivalente ao @RequestMapping do SpringBoot)
app.get('/', (req, res) => res.json({ msg: 'API rodando' }));

// Cria aluno
app.post('/alunos', async (req, res) => {
  const aluno = await Aluno.create(req.body);
  res.status(201).json(aluno);
});

// Lista alunos
app.get('/alunos', async (req, res) => {
  const alunos = await Aluno.find();
  res.json(alunos);
});

// GET por ID — retorna um aluno específico
app.get('/alunos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const aluno = await Aluno.findById(id);
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });

    res.json(aluno);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Atualiza aluno
app.put('/alunos/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }
        
        const aluno = await Aluno.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true, overwrite: true }
        );
        
        if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
        
        res.json(aluno);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Deleta aluno
app.delete('/alunos/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const aluno = await Aluno.findByIdAndDelete(req.params.id);
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// Configura a porta de acesso
app.listen(process.env.PORT, () => 
  console.log(`Servidor rodando em http://localhost:${process.env.PORT}`)
);