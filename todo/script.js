let counttodo = 0
const todos = []



function addtodo(){
    counttodo = counttodo + 1
    event.preventDefault();
    const inputs = document.getElementsByTagName("input")
    const sno = todos.length
    const title = inputs[0].value
    const desc = inputs[1].value

    const newtodo = {
        sno : sno+1,
        title : title,
        desc : desc
    }

    todos.push(newtodo)
    inputs[0].value = ""
    inputs[1].value = ""
    console.log("New todo added.")
    rendertodos()
}

function rendertodos(){


const todoitem = document.getElementById("todos");
if(todos.length == 0 ){
    const p = document.createElement("p")
    p.innerHTML = "<p>No Todo for Now</p>"
    p.style.fontSize = "larger";
    todoitem.appendChild(p)
    return;
}
todoitem.innerHTML = ""
todos.forEach((todo)=>{
    
    const div = document.createElement("div");
   
    div.innerHTML = 
    `<h2>${todo.title}</h2>
    <p>${todo.desc}</p>`;
    div.style.border = "2px solid black"
    div.style.marginBottom = "5px"
    div.style.padding = "10px"
    div.style.borderRadius = "10px"
    
    const delbutton = document.createElement("button")
    delbutton.textContent = "Delete"
    delbutton.style.height = "30px"
    delbutton.style.width = "60px"
    delbutton.style.borderRadius = " 5px"
    delbutton.style.backgroundColor = "#fa5855"

    delbutton.addEventListener("click",() =>{
        const index = todos.indexOf(todo);
        counttodo = counttodo - 1
        todos.splice(index, 1);
        div.remove()
        console.log("Todo deleted.")
    })

    div.appendChild(delbutton)
    todoitem.appendChild(div)
})}

rendertodos()