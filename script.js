const buttonList = document.querySelector('#button');
const toDoList = document.querySelector('#todo_list');

buttonList.addEventListener('click', () => {
    const paragraph = document.createElement('p');
    const deleteButton = document.createElement('button');
    const editButton = document.createElement('button');
    const inputValue = document.querySelector('.input').value;

    paragraph.textContent = inputValue;
    deleteButton.textContent = 'Delete';
    editButton.textContent = 'Edit';

    deleteButton.addEventListener('click', () => {
        toDoList.removeChild(paragraph);
    });

    editButton.addEventListener('click', () => {
        const currentText = paragraph.firstChild.textContent;
        const newText = document.createElement('input');
        newText.type = 'text';
        newText.value = currentText;
        paragraph.replaceChild(newText, paragraph.firstChild);

        newText.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                const updatedText = newText.value;
                paragraph.replaceChild(document.createTextNode(updatedText), newText);
            }
        });
    })

    paragraph.appendChild(deleteButton);
    paragraph.appendChild(editButton);
    toDoList.appendChild(paragraph);
});