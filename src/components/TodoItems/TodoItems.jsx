import React, {useState} from "react";
import {TodoItemsContainer} from "./TodoItemsContainer";
import {NewTodoItem} from "../TodoItem/NewTodoItem";
import {TodoItem} from "../TodoItem/TodoItem"
import {useData} from "../../data/hooks/useData";
import { SearchTodoItem } from "../TodoItem/components/SearchTodoItem";

export const TodoItems = () => {
    const [searchValue, setSearchValue] = useState('');
    const [sortValue, setSortValue] = useState('asc')

    const {data: todoItems, isLoading} = useData();

    if (!todoItems || isLoading) {
        return (
            <TodoItemsContainer>
                Загрузка данных...
            </TodoItemsContainer>
        );
    }

    let sortedTodoItems;
    if (sortValue === 'asc'){
        sortedTodoItems = todoItems.sort((a, b) => {
            return a.priority - b.priority;
        });        
    } else {
        sortedTodoItems = todoItems.sort((a, b) => {
            return b.priority - a.priority;
        });
    }

    const filteredBySearchItems = sortedTodoItems.filter((todoItem) => {
        const clearedTodoItemTitle = todoItem.title.replaceAll(' ', '').toLowerCase();
        const clearedSearchValue = searchValue.replaceAll(' ', '').toLowerCase();
        const isSearched = clearedTodoItemTitle.startsWith(clearedSearchValue);
        return isSearched;
    })


    const todoItemsElements  = filteredBySearchItems.map((item, index) => {
        return <TodoItem key={item.id} id={item.id} title={item.title} checked={item.isDone} priority={item.priority} />;
    });

    return (
        <TodoItemsContainer>
            <SearchTodoItem 
                searchValue={searchValue} 
                setSearchValue={setSearchValue} 
                sortValue={sortValue} 
                setSortValue={setSortValue} 
            />
            {todoItemsElements}
            <NewTodoItem />
        </TodoItemsContainer>
    );
};