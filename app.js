var input = document.getElementById('todo-input')
var addbtn = document.getElementById('add-btn')
var list = document.getElementById('todo-list')

var saved = localStorage.getItem('todos');
var todos = saved? JSON.parse(saved) : [];

function saveTodos(){
    // saved current todos
    localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoNode(todo,index){
    var li = document.createElement('li');
    // check box
    var checkbox = document.createElement('input');
    checkbox.type='checkbox';
    checkbox.cheaked = !!todo.completed;
    checkbox.addEventListener("change",()=>{
        todo.completed =checkbox.checked;
        // visual
        textSpan.style.textDecoration = todo.completed? 'line-through':"";
        saveTodos();
    })
    // text
    var textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin='0 8px';
    if(todo.completed){
        textSpan.style.textDecoration = 'line-through';
    }

        // double click
        textSpan.addEventListener("dblclick", ()=>{
            var newText = prompt("Edit Todo",todo.text);
            if (newText !== null){
                todo.text = newText.trim()
                textSpan.textContent = todo.text;
                saveTodos();
            }
        })
        // delete
        var delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.addEventListener('click',()=>{
            todos.splice(index, 1);
            render();
            saveTodos();
        })
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(delBtn);
        return li
    
}

function render(){
    list.innerHTML='';

    // recreate
    todos.forEach((todo,index) => {
        var node = createTodoNode(todo,index);
        
        list.appendChild(node)
    });
}

function addtodo(){
    var text = input.value.trim();
    if(!text){
        return
    }
    // push
    todos.push({text,completed: false});
    input.value ='';
    render()
    saveTodos()
}

addbtn.addEventListener("click", addtodo);
input.addEventListener('keydown', (e)=>{
    if(e.key == 'Enter'){
        addtodo();
    }
})
render();