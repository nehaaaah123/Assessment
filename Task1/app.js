const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');

function addItem(e) {
    e.preventDefault();
    const newItemText = itemInput.value.trim();

    const li = document.createElement('li');
    li.className = 'item';
    const itemText = document.createElement('span');
    itemText.textContent = newItemText;
    li.appendChild(itemText);
    const deleteBtn = document.createElement('button');
    
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';

    li.appendChild(deleteBtn);
    itemList.appendChild(li);
    
}
function deleteItem(e) {
    if (e.target.className === 'delete-btn') {
        const li = e.target.parentElement;
        li.remove();
    }
}
itemForm.addEventListener('submit', addItem);
itemList.addEventListener('click', deleteItem);