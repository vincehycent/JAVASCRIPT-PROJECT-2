const addButton = document.getElementById('add-task');
const listItem = document.getElementById('list-item');

addButton.addEventListener('click', ()=>{
    const inputValue = document.getElementById('item-value');
    let input = inputValue.value;

    if(input == ""){
        alert("Please enter input");
        return;
    }

    const li = document.createElement('li');
    li.textContent = input;

    const deletebtn = document.createElement('button');
    deletebtn.textContent = "Remove";

    li.appendChild(deletebtn);

    deletebtn.addEventListener('click', ()=>{
        li.remove();
    });

    listItem.appendChild(li);

    inputValue.value = "";
})