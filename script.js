//DOM elements
const input=document.getElementById('todo-input')
const addbtn=document.getElementById('add-btn')
const list=document.getElementById('tasks')
//if a todo is saved in local storage. local stroage only accpts string- we use json parse
const saved=localStorage.getItem('todos');
const todos=saved? JSON.parse(saved):[];
//
function savetodos(){
    localStorage.setItem('todos', JSON.stringify(todos));
}
function createTodonode(todo,index){
    const li=document.createElement('li');
    //checkbox to toggle completion
    const checkbox=document.createElement('input');
    checkbox.type='checkbox';
    checkbox.checked=!!todo.completed;
    checkbox.addEventListener("change", ()=>{
        todo.completed=checkbox.checked;
        textSpan.style.textDecoration=todo.completed? 'line-through':"";
        savetodos();
    })
    //text of todo- strike through after completed
    const textSpan=document.createElement("span");
    textSpan.textContent=todo.text;
    textSpan.style.margin='0 8px';
    if(todo.completed){
        textSpan.style.textDecoration='line-through';
    }
        //add double click to edit todo
        textSpan.addEventListener("dblclick",()=>{
            const newText=prompt("Edit task",todo.text);
            if(newText!=null){
                todo.text=newText.trim();
                textSpan.textContent=todo.text;
                savetodos();
            }
        })
        //delete todo button. which one? the one created in createTodonode()
        const dltbtn=document.createElement('button');
        dltbtn.textContent="Delete"
        dltbtn.addEventListener('click',()=>{
            todos.splice(index,1);
            render();
            savetodos();
        })
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(dltbtn);
        return li;

    }

function render(){//called whenever todo changes
    list.innerHTML='';
    //recreate each item
    todos.forEach((todo,index) => {
        const node=createTodonode(todo,index);
        list.appendChild(node)
        
    });
}
function addTodo(){
    const text=input.value.trim();
    if(!text){
        return;
    }
    //push new todo object
    todos.push({text, completed:false});
    input.value='';
    render();
    savetodos();
}
addbtn.addEventListener('click', addTodo);