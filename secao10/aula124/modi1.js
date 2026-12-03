const nome = "Breno";
const sobrenome = "Belchior";

const falaNome = () => `${nome} ${sobrenome}`

exports.nome = nome;
exports.sobrenome = sobrenome;
exports.falaNome = falaNome;

// console.log(exports)

class Pessoa {
    constructor(nome){
        this.nome = nome;
    }
}

exports.Pessoa = Pessoa;