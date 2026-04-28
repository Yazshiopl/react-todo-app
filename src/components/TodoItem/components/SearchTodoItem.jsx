import styled from "styled-components";
import {TodoItemContainer} from "../TodoItemContainer";
import {SearchInput} from "./SearchInput";
import { SortButton } from "./SortButton";


const Search = styled.span`
    display: inline-block;
    width: 20px;
    height: 20px;
    padding: 10px;
    background-image: url(../assets/images/SVG/search.svg);
    background-position: center;
    background-repeat: no-repeat;
    background-size: 20px;
`;
export const SearchTodoItem = ({searchValue, setSearchValue, sortValue, setSortValue}) => {

    return (
        <TodoItemContainer>
            <Search/>
            <SearchInput value={searchValue} setValue={setSearchValue}/>
            <SortButton value={sortValue} setValue={setSortValue}/>
        </TodoItemContainer>
    )
}