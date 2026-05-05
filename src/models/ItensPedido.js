export class ItensPedido{
    #id;
    #pedidoId;
    #produtoId;
    #quantidade;
    #valorItem;

    //CONSTRUTOR
    constructor(pProdutoId, pQuantidade, pValorItem, pId, pPedidoId){
        this.#produtoId = pProdutoId;
        this.#quantidade = pQuantidade;
        this.#valorItem = pValorItem;
        this.#id = pId;
        this.#pedidoId = pPedidoId;
    }

    //GETTERS
    get id(){
        return this.#id;
    }
    get clienteId(){
        return this.#pedidoId;
    }
    get produtoId(){
        return this.#produtoId;
    }
    get quantidade(){
        return this.#quantidade;
    }
    get valorItem(){
        return this.#valorItem;
    }

    //SETTERS
    set id(value){
        this.#validarId(value);
        this.#id=value;
    }
    set clienteId(value){
        this.#validarPedidoId(value);
        this.#pedidoId=value;
    }
    set subTotal(value){
        this.#validarProdutoId(value);
        this.#produtoId=value;
    }
    set status(value){
        this.#validarQuantidade(value);
        this.#quantidade=value;
    }
    set status(value){
        this.#validarValorItem(value);
        this.#valorItem=value;
    }

    //MÉTODOS AUXILIARES
    #validarId(value){
        if(value && value <= 0){
            throw new Error("Verifique o ID informado");
        }
    }
    #validarPedidoId(value){
        if(value && value <= 0){
            throw new Error("Verifique o ID do Pedido informado");
        }
    }
    #validarProdutoId(value){
        if(value && value <= 0){
            throw new Error("Verifique o ID do Produto informado");
        }
    }
    #validarQuantidade(value){
        if(!value || value <= 0){
            throw new Error("Não foi possível obter a Quantidade");
        }
    }
    #validarValorItem(value){
        if(!value || value <= 0){
            throw new Error("Informe um Valor para o Item");
        }
    }
    static calcularSubTotalItens(itens) {
        return (itens.reduce(
            (total, item) => total+(item.valorItem * item.quantidade), 0
        ));
    }

    //DESIGN PATTERN
    static criar(dados){
        return new ItensPedido(dados.produtoId, dados.quantidade, dados.valorItem, null, null);
    }
    static editar(dados, id){
        return new ItensPedido(dados.produtoId, dados.quantidade, dados.valorItem, id. dados.pedidoId);
    }
}