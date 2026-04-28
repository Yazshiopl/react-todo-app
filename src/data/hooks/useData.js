import {TodoItem} from "../entity/TodoItem";
import {LocalStorage} from "../services/LocalStorage";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";

export const useData = () => {
    const {data, isLoading} = useQuery({
        queryKey: ['todo'],
        queryFn: LocalStorage.getTodoItemsFromLocalStorage,
    });

    return {
        data,
        isLoading,
    };
}

export const useSaveNewTodoItem = () => {
    const client = useQueryClient();

    const {mutate, isPending, isSuccess} = useMutation({
        mutationFn: ({title}) => {
            const newTodoItem = new TodoItem(new Date().getTime(), title, false, 0);
            return LocalStorage.saveTodoItemToLocalStorage(newTodoItem);
        },
        onSuccess: () => {
            client.invalidateQueries(['todo']);
        },
    });

    return {
        mutate,
        isPending,
        isSuccess
    };
}

export const useDeleteTodoItem = () => {
    const client = useQueryClient();

    const {mutate} = useMutation({
        mutationFn: ({todoItemId}) => {
            return LocalStorage.deleteTodoItemFromLocalStorage(todoItemId);
        },
        onSuccess: () => {
            client.invalidateQueries(['todo']);
        },
    });

    return {mutate};
    // подключить хук мутации, вызвать метод из LS по удалению элемента
    // обновить данные в RQ по ключу
}

export const useUpdateTodoItem = (todoItemId) => {
    const client = useQueryClient();

    const {mutate} = useMutation({
        mutationFn: ({todoItemId, title, checked, priority}) => {
            const newTodoItem = new TodoItem(todoItemId, title, checked, priority);
            return LocalStorage.updateTodoItemFormLocalStorage(newTodoItem);
        },
        onSuccess: () => {
            client.invalidateQueries(['todo']);
        },
    });

    return {mutate};
}
