<p align="center">
  <img src="assets/codecrab-caranguejo.png" width="96" alt="Caranguejo em pixel art da CodeCrab Community">
</p>

# 🛒 Lista de Compras · CodeCrab Community

### 🔗 [Acesse a plataforma web](https://devcadu7.github.io/lista-de-compras/)

Aplicação web para montar uma lista de compras: adicionar, editar, marcar como comprado e excluir itens, com os dados salvos no navegador. Feita com **JavaScript puro**, sem framework e sem etapa de build.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Bulma](https://img.shields.io/badge/Bulma-0.9.4-00D1B2?logo=bulma&logoColor=white)

> Projeto de estudo, desenvolvido a partir do curso **Objetos no JavaScript**, da Alura, com tema visual inspirado na **CodeCrab Community**, comunidade da qual sou **co-fundador**.

## ✨ Funcionalidades

- Adicionar itens, sem permitir nomes repetidos (ignorando maiúsculas e minúsculas)
- Editar o nome de um item direto na lista
- Marcar como comprado: o item passa de **Falta comprar** para **Comprados** (e pode voltar)
- Excluir itens
- Manter a lista depois de recarregar ou fechar a página

## 🚀 Como executar

Use direto no navegador, sem instalar nada: **https://devcadu7.github.io/lista-de-compras/**

Para rodar na sua máquina:

```bash
git clone https://github.com/devcadu7/lista-de-compras.git
```

Depois, abra o arquivo `index.html` no navegador. É preciso estar online para carregar o Bulma, o Font Awesome e a fonte.

## 🧠 O que eu aprendi (e por que usei)

A ideia central do projeto: **os dados mandam na tela**. A lista vive em um array, e a interface é redesenhada a partir dele.

### 1. Objetos e arrays como fonte da verdade

```js
listaDeItens.push({
    value: comprasItem,
    checar: false
})
```

**Por quê:** um item tem mais de uma informação (o nome e se já foi comprado). Um objeto mantém as duas juntas, e o array guarda a ordem da lista.

### 2. Renderização a partir do estado

`mostrarItem()` limpa as duas listas e as reconstrói com `forEach`, *template literals* e `innerHTML`, decidindo por `elemento.checar` em qual seção cada item aparece.

**Por quê:** em vez de ajustar cada pedaço da tela à mão, eu altero os dados e redesenho. É a mesma ideia que está por trás de bibliotecas como o React.

### 3. Métodos de array

| Método | Onde uso | Por quê |
|---|---|---|
| `some()` | Checar item duplicado | Só preciso saber **se existe**, e ele para no primeiro que encontrar |
| `forEach()` | Desenhar a lista e registrar eventos | Executar uma ação para cada item |
| `splice()` | Excluir um item | Remove pela posição, alterando o próprio array |
| `push()` | Adicionar um item | Insere no fim da lista |

### 4. Eventos e DOM

- `addEventListener` para envio do formulário e cliques
- `preventDefault()` para o formulário não recarregar a página
- `data-value` no HTML para ligar cada `<li>` à sua posição no array
- `focus()` e limpeza do campo, para digitar vários itens em sequência

**Por quê:** os itens são criados dinamicamente, então os eventos precisam ser registrados de novo a cada redesenho.

### 5. Persistência com `localStorage`

```js
localStorage.setItem('listaDeItens', JSON.stringify(listaDeItens))
listaDeItens = JSON.parse(localStorage.getItem('listaDeItens'))
```

**Por quê:** sem isso a lista some ao recarregar. Como o `localStorage` só guarda texto, uso `JSON.stringify` para salvar e `JSON.parse` para recuperar.

### 6. Renderização condicional

Um **operador ternário** decide se o campo fica desabilitado e se o item mostra o ícone de lápis ou de salvar.

**Por quê:** o mesmo trecho de HTML atende ao modo de leitura e ao modo de edição.

## 🐞 Um bug que me ensinou bastante

Ao editar um item e salvar, o novo nome **não ficava guardado**: a alteração ia para uma variável, e não para o objeto dentro do array.

A correção envolveu:

- alterar `listaDeItens[itemAEditar].value`, e não uma propriedade que não existia (`valor`);
- redesenhar a tela depois de salvar;
- inverter o ternário que trocava os ícones;
- iniciar `itemAEditar` com `-1`: o valor anterior, `[]`, vira `0` em `Number([])` e deixava o primeiro item sempre em edição.

**Lição:** se a tela é desenhada a partir dos dados, é nos dados que a mudança precisa acontecer. E a coerção de tipos do JavaScript merece atenção.

A correção foi feita com apoio de IA (Claude) e está registrada no histórico de commits.

## 🌿 Fluxo de trabalho

- Desenvolvimento na branch `functions`, integrada à `master` por **Pull Requests**
- Commits descrevendo cada funcionalidade ou correção
- `.gitignore` para deixar arquivos de rascunho fora do repositório

## 🦀 Inspirado na CodeCrab Community

Como co-fundador, quis que o projeto tivesse a cara da comunidade. Um exercício de curso virou também uma peça da identidade CodeCrab.

| Elemento da identidade | Como aparece no app |
|---|---|
| Caranguejo | Em pixel art no estado vazio, entrando de lado na tela, como um bom caranguejo |
| `< community >` | Os títulos das seções ganham os sinais `< >` |
| Fonte Contrail One | Usada em toda a interface |
| Estética pixel art | Checkbox, ✓ e cantos do painel "pixelados", além de sombras duras no botão |
| Fundo noite com brilho azul | Base de todas as telas |

**Paleta**

| Cor | Hex | Papel |
|---|---|---|
| Noite | `#18073B` | Fundo |
| Amarelo | `#FFCD00` | Destaque, botão principal e edição |
| Caranguejo | `#FD3321` | Detalhes e exclusão |

O tema também cuida de quem usa: layout *mobile-first*, foco visível para navegação por teclado, áreas de toque de 44px e respeito à preferência de redução de movimento.

## 📁 Estrutura

```
├── index.html      # estrutura da página
├── main.js         # estado, renderização, eventos e persistência
└── assets/
    ├── style.css   # tema visual
    └── *.png       # logos e favicon
```

## 🔭 Próximos passos

- [ ] Escapar o texto digitado antes de usar `innerHTML` (hoje, aspas ou HTML no nome quebram o item e abrem espaço para injeção de código)
- [ ] Remover espaços com `trim()` e validar duplicados e nomes vazios também na edição
- [ ] Usar delegação de eventos, em vez de registrar listeners a cada redesenho
- [ ] Trocar o `onclick` inline por `addEventListener`

## 👨‍💻 Autor

**Carlos Santana** · [@devcadu7](https://github.com/devcadu7)\
Co-fundador da **CodeCrab Community** 🦀
