class Pessoa{
    constructor(nome,idade,profissao){
        this.nome = nome;
        this.idade = idade;
        this.profissao = profissao;
    }
    saudar(){
        console.log(`ola! meu nome e ${this.nome}!`)
    }
    fazerAniversario(){
        this.idade += 1;
        console.log(`feliz aniversario, agora o ${this.nome} tem ${this.idade}.`)
    }
}

let pessoa1 = new Pessoa("miranda",17,"estudante");
pessoa1.saudar();
pessoa1.fazerAniversario();