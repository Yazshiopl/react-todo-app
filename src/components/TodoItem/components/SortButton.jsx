import React from "react";
import styled from "styled-components";

const Sort = styled.span`
    display: inline-block;
    width: 20px;
    height: 20px;
    padding: 10px;
    background-color: #b4b4ba;
    background-image: url(../assets/images/SVG/sort.svg);
    background-position: center;
    background-repeat: no-repeat;
    background-size: 20px;
    border: 2px solid #b4b4ba;
    border-radius: 6px;
`

export const SortButton = ({value, setValue}) => {
    const onSortButtonClick = () => {
        if(setValue) {
            setValue(value === 'asc' ? 'desc' : 'asc')
        }
    };

    return (<Sort onClick={onSortButtonClick}/>);
}