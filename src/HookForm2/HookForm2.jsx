// import React from 'react';

import useHook2 from "../hooks2/useHook2";

const HookForm2 = () => {
    const [text, textChange] = useHook2('');
    const [email, emailChange] = useHook2('');
    const [pass, passChange] = useHook2('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(text,email,pass);
    };
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name="" onChange={textChange} />
                <br />
                <input type="email" name="" onChange={emailChange} />
                <br />
                <input type="password" name="" onChange={passChange} />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookForm2;