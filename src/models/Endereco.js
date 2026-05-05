export class Endereco {
    #id;
    #cep;
    #logradouro;
    #numero;
    #bairro;
    #cidade;
    #uf;
    #complemento;

    constructor(pCep, pLogradouro, pNumero, pBairro, pCidade, pUf, pComplemnto, pId) {
        this.cep = pCep;
        this.logradouro = pLogradouro;
        this.numero = pNumero;
        this.bairro = pBairro;
        this.cidade = pCidade;
        this.uf = pUf;
        this.complemento = pComplemnto;
        this.id = pId;
    }

    get id() {
        return this.#id;
    }

    set id(value) {
        this.#id = value;
    }

    set cep(value) {
        this.#cep = value;
    }

    get cep() {
        return this.#cep;
    }

    set logradouro(value) {
        if (!value) throw new Error("Logradouro obrigatório");
        this.#logradouro = value;
    }

    get logradouro() {
        return this.#logradouro;
    }

    set numero(value) {
        if (!value) throw new Error("Número obrigatório");
        this.#numero = value;
    }

    get numero() {
        return this.#numero;
    }

    set bairro(value) {
        if (!value) throw new Error("Bairro obrigatório");
        this.#bairro = value;
    }

    get bairro() {
        return this.#bairro;
    }

    set cidade(value) {
        if (!value) throw new Error("Cidade obrigatória");
        this.#cidade = value;
    }

    get cidade() {
        return this.#cidade;
    }

    set uf(value) {
        if (!value || value.length !== 2) {
            throw new Error("UF inválida");
        }
        this.#uf = value;
    }

    get uf() {
        return this.#uf;
    }

    set complemento(value) {
        this.#complemento = value || null;
    }

    get complemento() {
        return this.#complemento;
    }

    static criar(dados) {
        return new Endereco(
            dados.cep, 
            dados.logradouro,
            dados.numero,
            dados.bairro,
            dados.cidade,
            dados.uf,
            dados.complemento,
            null
        );
    }
}