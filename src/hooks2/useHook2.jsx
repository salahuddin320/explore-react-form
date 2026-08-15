import { useState } from "react";

const useHook2 = (defaultValue) => {
    const [fieldHookValue, setOnChangeFieldValue] = useState(defaultValue);


    const handleOnChangeValue = (e)=>{
        setOnChangeFieldValue(e.target.value);
    };

    return [fieldHookValue, handleOnChangeValue];
};
export default useHook2;