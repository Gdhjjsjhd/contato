import readline from 'readline';
import fs from 'fs'; // Corrigido: importação do módulo fs

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

var contado = [
    {nome:'', telefone:'', email:''}
]

function salvarContatos() {
    fs.writeFileSync('contatos.json', JSON.stringify(contado, null, 2), 'utf8');
}

function menu(){
    console.log('1- Adicionar Contato');
    console.log('2- Listar Contatos');
    console.log('3- Excluir Contato');
    console.log('4- Sair');

    rl.question('Escolha uma opcao: ', (opcao) => {
        switch(opcao){
            case '1':  
                adicionarContato();
                break;
            case '2':
                listarContatos();
                break;
            case '3':
                excluirContato();
                break;
            case '4':
                rl.close();
                break;
            default:
                console.log('Opcao invalida');
                menu();
                break;
        }
    })
}

function adicionarContato(){
    rl.question('Nome: ', (nome) => {
        rl.question('Telefone: ', (telefone) => {
            rl.question('Email: ', (email) => {
                contado.push({nome, telefone, email});
                salvarContatos();
                console.log('Contato adicionado com sucesso!');
                menu();
            })
        })
    })
}

function listarContatos(){
    console.log('Lista de Contatos:');
    contado.forEach((contato, index) => {
        if(contato.nome){
            console.log(`${index} - Nome: ${contato.nome}, Telefone: ${contato.telefone}, Email: ${contato.email}`);
        }
    });
}

function excluirContato(){
    rl.question('Digite o indice do contato que deseja excluir: ', (index) => {
        if(contado[index] && contado[index].nome){
            contado.splice(index, 1);
            salvarContatos(); 
            console.log('Contato excluido com sucesso!');
        } else {
            console.log('Indice invalido');
        }
        menu();
    })
}

menu();