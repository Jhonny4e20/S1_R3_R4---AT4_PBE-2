export class Cliente {
    #id;
    #nome;
    #cpf;
    #dataCad;

    constructor(pNome, pCpf, pId) {
        this.nome = pNome;
        this.cpf = pCpf;
        this.id = pId;
        this.#dataCad = new Date();
    }

    get id() { return this.#id; }
    set id(value) { this.#id = value; }

    get nome() { return this.#nome; }
    set nome(value) {
        if (!value || value.trim().length < 3 || value.trim().length > 45) {
            throw new Error("Nome inválido");
        }
        this.#nome = value;
    }

    get cpf() { return this.#cpf; }
    set cpf(value) {
        this.#validarCpf(value);
    }

    #validarCpf(value) {
        if (!value) {
            this.#cpf = null;
            return;
        }

        const cpf = value.replace(/\D/g, '');

        if (cpf.length !== 11) {
            throw new Error("CPF deve conter 11 dígitos");
        }

        if (/^(\d)\1+$/.test(cpf)) {
            throw new Error("CPF inválido");
        }

        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += Number(cpf[i]) * (10 - i);
        }

        let resto = soma % 11;
        let digito1 = resto < 2 ? 0 : 11 - resto;

        if (digito1 !== Number(cpf[9])) {
            throw new Error("CPF inválido");
        }

        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += Number(cpf[i]) * (11 - i);
        }

        resto = soma % 11;
        let digito2 = resto < 2 ? 0 : 11 - resto;

        if (digito2 !== Number(cpf[10])) {
            throw new Error("CPF inválido");
        }

        this.#cpf = cpf;
    } 

    static criar(dados) {
        return new Cliente(
            dados.nome,
            dados.cpf,
            null
        );
    }

    static alterar(dados, id) {
        return new Cliente(
            dados.nome,
            dados.cpf,
            id
        );
    }
}