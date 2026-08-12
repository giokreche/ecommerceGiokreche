// ===============================
// PRODUTOS
// ===============================

const produtos = [

{
    id:1,
    nome:"Caneca Wisteria Lane",
    preco:49.90,
    categoria:"acessorios",
    imagem:"caneca.jpg",
    descricao:"Para tomar café enquanto assiste Desperate Housewives."
},

{
    id:2,
    nome:"Avental da Bree",
    preco:69.90,
    categoria:"roupas",
    imagem:"avental.jpg",
    descricao:"Inspirado na rainha da cozinha."
},

{
    id:3,
    nome:"Livro de Receitas",
    preco:99.90,
    categoria:"livros",
    imagem:"livro.png",
    descricao:"Receitas dignas da Bree Van de Kamp."
},

{
    id:4,
    nome:"Ecobag Susan",
    preco:39.90,
    categoria:"acessorios",
    imagem:"ecobag.jpg",
    descricao:"Para levar seus livros com estilo."
},

{
    id:5,
    nome:"Camiseta Secrets",
    preco:79.90,
    categoria:"roupas",
    imagem:"camiseta.jpg",
    descricao:"Everyone has secrets."
},

{
    id:6,
    nome:"Vela Cherry Pie",
    preco:44.90,
    categoria:"decoracao",
    imagem:"vela.jpg",
    descricao:"Cheiro de torta recém assada."
},

{
    id:7,
    nome:"Quadro Wisteria Lane",
    preco:119.90,
    categoria:"decoracao",
    imagem:"quadro.png",
    descricao:"Para decorar sua casa."
},

{
    id:8,
    nome:"Moletom DH",
    preco:149.90,
    categoria:"roupas",
    imagem:"moletom.png",
    descricao:"Confortável e lindo."
},

{
    id:9,
    nome:"Chaveiro",
    preco:24.90,
    categoria:"acessorios",
    imagem:"chaveiro.jpg",
    descricao:"Pequeno detalhe para fãs."
},

{
    id:10,
    nome:"Caderno Lynette",
    preco:54.90,
    categoria:"livros",
    imagem:"caderno.png",
    descricao:"Ideal para estudos."
},

{
    id:11,
    nome:"Copo Gabrielle",
    preco:89.90,
    categoria:"acessorios",
    imagem:"copo.png",
    descricao:"Muito glamour."
},

{
    id:12,
    nome:"Kit Fã Premium",
    preco:199.90,
    categoria:"decoracao",
    imagem:"kit.jpg",
    descricao:"O presente perfeito."
}

];

// ===============================

const container = document.querySelector(".containerProdutos");
const pesquisa = document.querySelector("#pesquisa");

const listaCarrinho = document.querySelector("#listaCarrinho");
const total = document.querySelector("#total");
const contador = document.querySelector("#contadorCarrinho");

let carrinho = [];

// ===============================
// MOSTRAR PRODUTOS
// ===============================

function mostrarProdutos(lista){

    container.innerHTML="";

    lista.forEach(produto=>{

        container.innerHTML +=`

        <div class="card">

            <img src="${produto.imagem}">

            <div class="cardInfo">

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <h2 class="preco">
                R$ ${produto.preco.toFixed(2)}
                </h2>

                <button
                class="btnComprar"
                onclick="adicionarCarrinho(${produto.id})">

                Adicionar

                </button>

            </div>

        </div>

        `;

    });

}

mostrarProdutos(produtos);

// ===============================
// PESQUISA
// ===============================

pesquisa.addEventListener("keyup",()=>{

    const texto = pesquisa.value.toLowerCase();

    const resultado = produtos.filter(produto=>

        produto.nome.toLowerCase().includes(texto)

    );

    mostrarProdutos(resultado);

});

// ===============================
// FILTROS
// ===============================

const botoes = document.querySelectorAll(".filtro");

botoes.forEach(botao=>{

    botao.addEventListener("click",()=>{

        document
        .querySelector(".ativo")
        .classList
        .remove("ativo");

        botao.classList.add("ativo");

        const categoria = botao.dataset.categoria;

        if(categoria=="todos"){

            mostrarProdutos(produtos);

        }else{

            const lista = produtos.filter(produto=>produto.categoria==categoria);

            mostrarProdutos(lista);

        }

    });

});

// ===============================
// CARRINHO
// ===============================

function adicionarCarrinho(id){

    const produto = produtos.find(p=>p.id==id);

    carrinho.push(produto);

    atualizarCarrinho();

    mostrarToast();

}

// ===============================

function atualizarCarrinho(){

    listaCarrinho.innerHTML="";

    let soma =0;

    carrinho.forEach((produto,index)=>{

        soma += produto.preco;

        listaCarrinho.innerHTML +=`

        <div class="itemCarrinho">

            <div>

                <strong>${produto.nome}</strong>

                <p>R$ ${produto.preco.toFixed(2)}</p>

            </div>

            <button onclick="removerItem(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

    });

    total.innerHTML="R$ "+soma.toFixed(2);

    contador.innerHTML=carrinho.length;

}

// ===============================

function removerItem(indice){

    carrinho.splice(indice,1);

    atualizarCarrinho();

}

// ===============================
// ABRIR CARRINHO
// ===============================

const abrir = document.querySelector("#abrirCarrinho");

const fechar = document.querySelector("#fecharCarrinho");

const carrinhoDiv = document.querySelector("#carrinho");

abrir.onclick=()=>{

    carrinhoDiv.classList.add("ativo");

}

fechar.onclick=()=>{

    carrinhoDiv.classList.remove("ativo");

}

// ===============================
// TOAST
// ===============================

function mostrarToast(){

    const toast=document.querySelector("#toast");

    toast.classList.add("mostrar");

    setTimeout(()=>{

        toast.classList.remove("mostrar");

    },2000);

}