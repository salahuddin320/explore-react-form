// import React from 'react';

import useInputField from "../hooks/useInputField";

const HookForm = () => {
    const [text, textOnChange] = useInputField('');
    const [email, emailOnChange] = useInputField('');
    const [password, passOnChange] = useInputField('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submit', text, email, password);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input defaultValue={text} type="text" name="name" onChange={textOnChange} />
                <br />
                <input type="email" name="email" onChange={emailOnChange}/>
                <br />
                <input type="password" name="" onChange={passOnChange} />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookForm;