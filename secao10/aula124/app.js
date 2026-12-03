const mod1 = require('./modi1');
// console.log(mod1);
console.log(mod1.falaNome());

//

// const falaNome = require('./modi1').falaNome;
// console.log(falaNome());

//

const {nome, sobrenome, falaNome} = require('./modi1');
console.log(falaNome());

const {Pessoa} = require('./modi1');
const p1 = new Pessoa('Maria');
console.log(p1);