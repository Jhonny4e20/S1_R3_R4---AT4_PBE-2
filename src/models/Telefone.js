export class Telefone {
    #telefone;

    constructor(pTelefone) {
        this.telefone = pTelefone;
    }

    get telefone() { return this.#telefone; }

    set telefone(value) {
        this.#validarTelefone(value);
        this.#telefone = value;
    }

    #validarTelefone(value) {
        const tel = String(value).replace(/\D/g, '');

        if (!tel || tel.length < 10 || tel.length > 11) {
            throw new Error("Telefone inválido");
        }
    }

    static criar(dados) {
        return new Telefone(dados.telefone);
    }
}