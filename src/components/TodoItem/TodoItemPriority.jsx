import styled, {css} from "styled-components";

const highPriority = css`
    background-color: #E93636;
    border-color: #E93636;
`;

const middlePriority = css`
    background-color: #dcdc44;
    border-color: #dcdc44;
`;


const Priority = styled.span(props => {
    return `
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        width: 20px;
        height: 20px;
        color: white;
        padding: 10px;
        background-color: #B5B5BA;
        border-radius: 6px;
        border: 2px solid #B5B5BA;
        cursor: pointer;
        ${props.priority === 2 ? highPriority : ''};
        ${props.priority === 1 ? middlePriority : ''};
    `;
});

export const TodoItemPriority = ({priority, onPriorityClick}) => {
    return <Priority onClick={onPriorityClick} priority={priority} >{priority + 1}</Priority>;
}