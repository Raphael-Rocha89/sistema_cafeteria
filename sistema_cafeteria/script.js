let indice = 0;

const imagens = document.querySelectorAll(".imagens img");

function mudarImagem(direcao) {
    imagens[indice].classList.remove("ativa");

    indice += direcao;

    if (indice >= imagens.length) {
        indice = 0;
    }

    if (indice < 0) {
        indice = imagens.length - 1;
    }

    imagens[indice].classList.add("ativa");
}

const produtos = {
    boloChocolate: {
        nome: "Bolo de chocolate",
        preco: "29,90",
        descricao: "Massa: 3 ovos; 1 e meia xícara de chá de açúcar; Meia xícara de chá de óleo; 1 xícara de chá de chocolate em pó; 2 xícaras de chá de farinha de trigo; 1 xícara de chá de água quente; 1 colher de sopa de fermento em pó. \n Cobertura: 1 e meia xícara de chá de leite; Meia xícara de chá de chocolate em pó; 1 colher de sopa de manteiga; 1 xícara de chá de açúcar; ",
        avaliacao: "Avaliação: 8/10",
        imagem: "https://tse2.explicit.bing.net/th/id/OIP.VwAKYMTbwTAvFteCWvQ0PQHaEK?r=0&pid=Api&h=220&P=0"
    },
    boloMorango: {
        nome: "Bolo de morango",
        preco: "22,50",
        descricao: "Recheio: 1 lata de leite condensado (390 gramas); 3/4 de xícara de chá de leite (180 ml); 2 gemas de ovo; 4 colheres de chá de amido de milho (12 gramas); 1 caixinha de creme de leite (200 gramas); 1 colher de chá de essência de baunilha (5 ml); 1 bandeja de morango (cerca de 250 gramas); Manteiga e farinha de trigo para untar. Massa: 3 ovos médios; 1 e 1/2 xícara de chá de açúcar (280 gramas); 1/2 xícara de chá de leite (60 ml); 1 e 1/2 xícara de chá de farinha de trigo (190 gramas); 2 colheres de chá de fermento químico em pó (fermento para bolo) (10 gramas). Cobertura: 300 gramas de creme de leite fresco gelado (ou nata); 1 e 1/2 colher de sopa de açúcar; Morangos a gosto para decorar.",
        avaliacao: "Avaliação: 10/10",
        imagem: "https://tse2.mm.bing.net/th/id/OIP.c9v3mi7BM_TPIaNu6XE_-wHaFk?r=0&pid=Api&h=220&P=0"
    },
    boloCenoura: {
        nome: "Bolo de cenoura",
        preco: "35,00",
        descricao: "Massa: 3 cenouras médias (cerca de 360 gramas); 4 ovos; 1 xícara de chá de óleo de milho (240 ml); 1 e 1/2 xícara de chá de açúcar (300 gramas); 2 xícaras de chá de farinha de trigo (280 gramas); 1 colher de sopa de fermento químico em pó (fermento para bolo) (14 gramas); 1 pitada de sal (1/4 de colher de chá); Manteiga e farinha de trigo para untar. Calda: 1 caixa de leite condensado (395 gramas); 1 colher de sopa de manteiga sem sal (14 gramas); 4 colheres de sopa de chocolate em pó (ou 7 colheres de sopa de achocolatado); 1/2 caixinha de creme de leite (100 gramas); Chocolate granulado para decorar.",
        avaliacao: "Avaliação: 9/10",
        imagem: "https://tse3.mm.bing.net/th/id/OIP.ykvAWmcHAKz3ytqFziDn-gHaE8?r=0&pid=Api&h=220&P=0"
    },
    boloLimao: {
        nome: "Bolo de limão",
        preco: "29,90",
        descricao: "Massa: 2 ovos (claras e gemas separados); 1 xícara de chá de leite; 3 colheres de sopa de manteiga; 1 e 1/2 xícara de chá de açúcar; Suco de 2 limões; Raspas de 1 limão; 3 e 1/2 xícaras de chá de farinha de trigo; 2 colheres de sopa de fermento químico em pó (fermento para bolos); Manteiga para untar. Cobertura: 1 lata de leite condensado (395 gramas); Suco de 1/2 limão; Raspas de 1 limão",
        avaliacao: "Avaliação: 7.5/10",
        imagem: "https://tse2.mm.bing.net/th/id/OIP.qGUGZC1ipO2wsYygw0CBwgHaE8?r=0&pid=Api&h=220&P=0"
    },
    boloBaunilha: {
        nome: "Bolo de baunilha",
        preco: "22,50",
        descricao: "Ingredientes: 3 ovos (gemas e claras separadas; 1 xícara de chá de leit; 1 colher de sopa de essência de baunilh; 3 colheres de sopa de manteig; 2 xícaras de chá de farinha de trig; 1 e 1/2 xícara de chá de açúcar extra fin; 1 colher de sopa de fermento químico em pó (fermento para bolo; 1 pitadinha de sal.",
        avaliacao: "Avaliação: 9.5/10",
        imagem: "https://tse3.mm.bing.net/th/id/OIP.BFx1LjxIMl5HsHjhc554ugHaE2?r=0&pid=Api&h=220&P=0"
    }
}

function exibirProduto(id) {
    const produto = produtos[id];
    document.getElementById("Pnome").textContent = produto.nome;
    document.getElementById("Ppreco").textContent = produto.preco;
    document.getElementById("Pdescricao").textContent = produto.descricao;
    document.getElementById("Pavaliacao").textContent = produto.avaliacao;
    document.getElementById("Pimagem").src = produto.imagem;
    document.getElementById("p-menu").classList.remove("oculto")
    document.getElementById("btn-fechar").classList.remove("oculto")
    document.getElementById("btn-comprar").classList.remove("oculto")}

 function fecharMenu() {
    document.getElementById("p-menu").classList.add("oculto");
    document.getElementById("btn-fechar").classList.add("oculto")
    document.getElementById("btn-comprar").classList.add("oculto")
    document.getElementById("Pnome").textContent = "";
    document.getElementById("Ppreco").textContent = "";
    document.getElementById("Pdescricao").textContent = "";
    document.getElementById("Pavaliacao").textContent = "";
    const imagem =document.getElementById('Pimagem');
    imagem.removeAttribute("src");
    imagem.setAttribute("alt", "");
}