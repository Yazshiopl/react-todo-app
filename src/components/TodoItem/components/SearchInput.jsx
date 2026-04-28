import React from "react";
import styled from "styled-components";


const Input = styled.input`
    border: 1px solid #e2e2e2;
    border-radius: 6px;
    padding: 5px;
    flex-grow: 1;
    &::placeholder {
        font-size: 15px;
        color: rgba(63,63,63,0.6);
    }
`

export const SearchInput = ({value, setValue}) => {
    const onInputChange = (event) => {
        if (setValue) {
            const newValue = event.nativeEvent.target.value;
            const clearedValue = newValue.replace(/\d/, '');
            setValue(clearedValue);
        }
    }

    return (
        <Input
            value={value} 
            onChange={onInputChange} 
            placeholder='Search'
        />
    );
}