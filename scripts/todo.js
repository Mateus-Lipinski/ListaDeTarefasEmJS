
document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    addButton.addEventListener('click', addTodo)

    function addTodo() {
        // Pegar o que ta escrito no input
        const texto = todoInput.value.trim() //'trim()' remove os espaços no começo e fim ex:"  batata  " => "batata"
        // Verificar se tem algo
        if (texto !== "") {
            // Criar uma tag <li>
            const li = document.createElement('li');
            li.textContent = texto;

            const deleteButton = document.createElement('button');
            deleteButton.textContent = "Deletar";
            deleteButton.className = "delete-button";
            deleteButton.addEventListener('click', () => {
                // Remover o li do todoList
                todoList.removeChild(li);
            });

            li.appendChild(deleteButton);
            todoList.appendChild(li);
            todoInput.value = '';
            todoInput.focus();
        }
    }

}) //Faz com que o script rode ao abrir o hmtl (o dom)