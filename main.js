let listaDeItens = []
let itemAEditar = -1

const form = document.getElementById("form-itens")

const itensInput = document.getElementById("receber-item")

const ulItens = document.getElementById("lista-de-itens")

const ulItensComprados = document.getElementById("itens-comprados")

const listaRecuperada = localStorage.getItem('listaDeItens')

function atualizaLocalStorage(){
    localStorage.setItem('listaDeItens', JSON.stringify(listaDeItens))
}


if(listaRecuperada){
    listaDeItens = JSON.parse(listaRecuperada)
    mostrarItem()
} else{
    listaDeItens = []
}

form.addEventListener("submit", function (evento) {

    evento.preventDefault()
    salvarItem()
    mostrarItem()
    itensInput.focus()

})


function salvarItem() {
    const comprasItem = itensInput.value
    const checarDuplicado = listaDeItens.some((elemento) => elemento.value.toUpperCase() === comprasItem.toUpperCase())

    if(checarDuplicado){
        alert("Item já existe")
    } else{
    
    listaDeItens.push({
        value:comprasItem,
        checar: false
    })
 }
    
    itensInput.value = ('')

}

function itemEdicao() {
    const itemEditado = document.querySelector(`[data-value ="${itemAEditar}"] input[type ="text"]`)
    listaDeItens[itemAEditar].value = itemEditado.value 
    console.log(listaDeItens)
    itemAEditar = -1
    mostrarItem()
}

function mostrarItem(){
    ulItens.innerHTML = ('')
    ulItensComprados.innerHTML = ('')
    
    listaDeItens.forEach((elemento,index) =>{
      if(elemento.checar){
     ulItensComprados.innerHTML +=`
    <li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
        <div>
            <input type="checkbox" checked class="is-clickable" />  
            <span class="itens-comprados is-size-5">${elemento.value}</span>
        </div>
        <div>
            <i class="fa-solid fa-trash is-clickable deletar"></i>
        </div>
    </li>`
        
      }else {
      ulItens.innerHTML += `
    
    <li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
        <div>
            <input type="checkbox" class="is-clickable" />
            <input type="text" class="is-size-5" value="${elemento.value}" ${index !== Number(itemAEditar) ? 'disabled' : ''}></input>
        </div>

        <div>
           ${ index === Number(itemAEditar)
    ? `<button onclick="itemEdicao()"><i class="fa-regular fa-floppy-disk is-clickable"></i></button>`
    : `<i class="fa-regular is-clickable fa-pen-to-square editar"></i>` }
            <i class="fa-solid fa-trash is-clickable deletar"></i>
        </div>
    </li>
        `
        }

    })

    const inputsCheck = document.querySelectorAll('input[type = "checkbox"]')

    inputsCheck.forEach(i =>{
        i.addEventListener('click',(evento) =>{
            const valordoInput = evento.target.parentElement.parentElement.getAttribute('data-value')
            listaDeItens[valordoInput].checar = evento.target.checked 

            mostrarItem()

            console.log(listaDeItens[valordoInput].checar)

        })
    })

    const deletarObjetos = document.querySelectorAll(".deletar")

    deletarObjetos.forEach( i => {
        i.addEventListener('click', (evento) =>{
            const valordoInput = evento.target.parentElement.parentElement.getAttribute('data-value')
            listaDeItens.splice(valordoInput,1)
            mostrarItem()

         })
    });

    const editarItens = document.querySelectorAll(".editar")

    editarItens.forEach(i => {
        i.addEventListener('click', (evento) =>{
            itemAEditar = evento.target.parentElement.parentElement.getAttribute('data-value')
            mostrarItem()
            console.log(itemAEditar)
         })
    })

atualizaLocalStorage()
}