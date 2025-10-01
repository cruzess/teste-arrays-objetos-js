const parseInput = id => document.getElementById(id).value.split(",").map(v => v.trim());

function ex1() {
    const numeros = parseInput("in1").map(Number);
    document.getElementById("res1").innerText = "Iterando: " + numeros.join(" | ");
}

function ex2() {
    let frutas = parseInput("in2");
    frutas.push("laranja");
    frutas.shift();
    document.getElementById("res2").innerText = "Resultado: " + frutas.join(", ");
}

function ex3() {
    const nums = parseInput("in3").map(Number);
    const pares = nums.filter(n => n % 2 === 0);
    document.getElementById("res3").innerText = "Números pares: " + pares.join(", ");
}

function ex4() {
    const arr = parseInput("in4").map(Number);
    const maior = Math.max(...arr);
    document.getElementById("res4").innerText = "Maior número: " + maior;
}

function ex5() {
    const arr = parseInput("in5").map(Number);
    const soma = arr.reduce((acc, v) => acc + v, 0);
    document.getElementById("res5").innerText = "Soma: " + soma;
}

function ex6() {
    const pessoa = {
        nome: document.getElementById("nome6").value,
        idade: document.getElementById("idade6").value,
        profissao: document.getElementById("prof6").value
    };
    document.getElementById("res6").innerText =
        `Nome: ${pessoa.nome}\nIdade: ${pessoa.idade}\nProfissão: ${pessoa.profissao}`;
}

function ex7() {
    const carro = {
        marca: document.getElementById("marca7").value,
        modelo: document.getElementById("modelo7").value,
        ano: Number(document.getElementById("ano7").value)
    };
    carro.ano = new Date().getFullYear();
    document.getElementById("res7").innerText = JSON.stringify(carro, null, 2);
}

function ex8() {
    const livro = {
        titulo: document.getElementById("titulo8").value,
        autor: document.getElementById("autor8").value
    };
    livro.anoDePublicacao = document.getElementById("ano8").value;
    document.getElementById("res8").innerText = JSON.stringify(livro, null, 2);
}

function ex9() {
    const entrada = document.getElementById("in9").value.split(",");
    const produto = {};
    entrada.forEach(item => {
        const [k, v] = item.split("=").map(s => s.trim());
        produto[k] = isNaN(v) ? v : Number(v);
    });
    let resultado = "";
    for (let prop in produto) {
        resultado += `${prop}: ${produto[prop]}\n`;
    }
    document.getElementById("res9").innerText = resultado;
}

function ex10() {
    const estudante = {
        nome: document.getElementById("nome10").value,
        idade: document.getElementById("idade10").value,
        curso: document.getElementById("curso10").value
    };
    document.getElementById("res10").innerText =
        `O estudante ${estudante.nome} tem ${estudante.idade} anos e está cursando ${estudante.curso}.`;
}

function ex11() {
    const entrada = document.getElementById("in11").value.split("|");
    const livros = entrada.map(item => {
        const [titulo, autor, ano] = item.split(",").map(s => s.trim());
        return { titulo, autor, anoDePublicacao: Number(ano) };
    });
    const titulos = livros.map(l => l.titulo).join(", ");
    document.getElementById("res11").innerText = "Títulos: " + titulos;
}

function ex12() {
    const entrada = document.getElementById("in12").value.split("|");
    const carros = entrada.map(item => {
        const [marca, modelo, ano] = item.split(",").map(s => s.trim());
        return { marca, modelo, ano: Number(ano) };
    });
    const anoAtual = new Date().getFullYear();
    carros.forEach(c => c.ano = anoAtual);
    document.getElementById("res12").innerText = JSON.stringify(carros, null, 2);
}

function ex13() {
    const entrada = document.getElementById("in13").value.split("|");
    const pessoas = entrada.map(item => {
        const [nome, idade, cidade] = item.split(",").map(s => s.trim());
        return { nome, idade: Number(idade), cidade };
    });
    const pessoa = pessoas.find(p => p.idade > 30);
    document.getElementById("res13").innerText =
        pessoa ? "Pessoa encontrada: " + pessoa.nome : "Nenhuma pessoa com mais de 30 anos.";
}