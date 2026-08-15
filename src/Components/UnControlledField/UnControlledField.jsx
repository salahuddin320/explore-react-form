// import React from 'react';

import { useRef } from "react";

const UnControlledField = () => {
    const emailRef = useRef();
    const textRef = useRef();
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(emailRef.current.value);
        const email = emailRef.current.value;
        const text = textRef.current.value;
        console.log(email, text);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input ref={textRef} type="text" name="name" />
                <br />
                <input ref={emailRef} type="email" name="email" />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default UnControlledField;