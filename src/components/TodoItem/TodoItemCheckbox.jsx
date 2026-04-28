import styled, {css} from "styled-components";

const disabledCss = css`
    background-color:  #E2E2E2;
    border-width: 0;
`;

const checkedCss = css`
    background-color: #B5B5BA;
    border-color: #B5B5BA;
    background-image: url(assets/images/SVG/todo-done.svg);
    background-position: center;
    background-repeat: no-repeat;
`;

const Checkbox = styled.span(props => {
    return `
        flex-shrink: 0;
        display: inline-block;
        width: 20px;
        height: 20px;
        border-radius: 6px;
        border: 2px solid #C4C4C4;
        cursor: pointer;
        ${props.disabled ? disabledCss : ''}
        ${props.checked ? checkedCss: ''}
    `;
})

export const TodoItemCheckbox = ({disabled, checked, onCheckboxClick}) => {
    return <Checkbox onClick={onCheckboxClick} disabled={disabled} checked={checked}/>;
}