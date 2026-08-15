// import React from 'react';

import { useState } from "react";

const ControlledField = () => {
    const [text, setText] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleControlledField = (e) => {
        e.preventDefault();
        console.log(text,email, password);
        // if(password.length < 6){
        //     setError('Password must be more than 6 character')
        // } else {setError('')};
    };

    const handleOnChangeEmail = (e) => {
        e.preventDefault();
        setEmail(e.target.value)
    };

    const handleOnChangePassword = (e) => {
        // console.log(e.target.value);
        setPassword(e.target.value);
        if (password.length < 6) {
            setError('Password must be more than 6 character')
        } else { setError('') };
    };

    const handleOnChangeText = (e) =>{
        e.preventDefault();
        setText(e.target.value);
    };
    return (
        <div>
            <form onSubmit={handleControlledField}>
                <input type="text" name="name" id="" placeholder="Your name" onChange={handleOnChangeText} defaultValue={text} required />
                <br />
                <input type="email" name="email" id="" placeholder="Email" onChange={handleOnChangeEmail} defaultValue={email} />
                <br />
                <input type="password" name="password" id="" onChange={handleOnChangePassword} defaultValue={password} required />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{ color: 'red' }}><small>{error}</small></p>
        </div>
    );
};

export default ControlledField;