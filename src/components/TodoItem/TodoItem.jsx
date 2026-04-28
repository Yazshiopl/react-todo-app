import React from "react"
import styled, {css} from "styled-components"
import {TodoItemContainer} from "./TodoItemContainer";
import {TodoItemCheckbox} from "./TodoItemCheckbox";
import {useUpdateTodoItem, useDeleteTodoItem} from "../../data/hooks/useData";
import {TodoItemPriority} from "./TodoItemPriority";

const checkedCss = css`
    color: #B5B5BA;
    text-decoration: line-through;
`;

const Title = styled.span(props => {
    return `
        font-size: 15px;
        word-break: break-all;
        ${props.checked ? checkedCss : '' }
    `;
});

const Delete = styled.span`
    flex-shrink: 0;
    display: inline-block;
    width: 14px;
    height: 14px;
    background-image: url(/assets/images/SVG/delete.svg);
    background-repeat: no-repeat;
    background-position: center;
    background-size: 15px;
    cursor: pointer;
`;

// на иконку пудаления поващать обработчик, который будет вызывать confirm 
// Если confirm = true - вызываем удаление по айдишнику

export const TodoItem = ({id, title, checked, priority}) => {
    const {mutate: deleteMutation} = useDeleteTodoItem();
    const {mutate: updateMutation} = useUpdateTodoItem();

    const onDeleteClick = () => {
        if (!window.confirm('Вы действительно хотите удалить этот элемент?')) {
            return;
        }
        deleteMutation({todoItemId: id});
    };

    const onCheckboxClick = () => {
        const newChecked = !checked;
        updateMutation({todoItemId: id, title: title, checked: newChecked, priority: priority});
    };

    const onPriorityClick = () => {
        const newPriority = (priority + 1) % 3;
        updateMutation({todoItemId: id, title: title, checked: checked, priority: newPriority});
    };

    return (
        <TodoItemContainer>
            <TodoItemCheckbox onCheckboxClick={onCheckboxClick} checked={checked} />
            <Title checked={checked}>
                {title}
            </Title>
            <TodoItemPriority onPriorityClick={onPriorityClick} priority={priority} />
            <Delete onClick={onDeleteClick}/>
        </TodoItemContainer>
    )
}

// 1 - Удаление элемента через подтверждение через confirm
// 2 - Перенос строки при длинном названии элемента
// 3 - Сделать возможность установки галочки (отметить элемент сделанным)
// 4 - Сделать компонент внутри элемента для установки приоритета. Выбранный приоритет должен визуально отличаться
// 5 - Дописать функцию фильтрации элементов
// 6 - Кнопка сортировки элементов по приоритету