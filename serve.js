

    const express = require('express');


    const app = express();


    app.use(express.json());

//SIMULANDO UM BANCO DE DADOS
    
    let users = []
    
    let id = 1
    
    //CRIANDO UMA ROTA PARA CADASTRAR USUÁRIOS
    app.post ('/users', (req, res) => {
    

        const { name, email } = req.body;
      
        

    if(!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
        
    }
    const newUser ={
        id: id++,
        name,
        email
    };
    users.push(newUser);
        return res.status(201).json({
        message: 'Usuario criado com sucesso',
        user: newUser
    })
   
    
    });
    
    //CRIANDO UMA ROTA PARA LISTAR USUÁRIOS
   
    app.get('/users', (req, res) => {
       return res.json({
        message: 'Lista de usuários',
        users
        });
    

    
    
    });
    
    //CRIANDO UMA ROTA PARA ATUALIZAR USUÁRIOS
     app.put('/users/:id', (req, res) => {
        

        const id = parseInt(req.params.id);
        

        const { name, email } = req.body;
       

        const user = users.find(u => u.id === id);

        if (!user) {
            return res.status(404).json({ error: 'Usuario não encontrado' });
        }
        
        if (name !== undefined) user.name = name;


        if (email !== undefined) user.email = email;
        

        res.json({
            Alert: ('Usuario atualizado com sucesso'),
            user
        });

    });
    //CRIANDO UMA ROTA PARA DELETAR USUÁRIOS
    app.delete('/users/:id', (req, res) => {
       

        const id = parseInt (req.params.id);


        const user = users.find(user => user.id === Number(id));
        

        if(!user){
            return res.status(404).json({ error: 'Usuario não encontrado' });
        };
        const index = users.indexOf(user);

         if (index !== -1) {
         users.splice(index, 1);
        }

         res.json({
            Alert: ('Usuario deletado com sucesso'),
            user
         });
    })
    //INICIANDO O SERVIDOR
    

    const PORT = 3000;
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });

    

    


