// import React from 'react';

import { use } from "react";
import { MoneyContext } from "./FamilyTree";

const Sister = () => {
    const [money, setMoney] = use(MoneyContext);
    return (
        <div>
            <h2>Sister</h2>
            <p>{money}</p>
            <button onClick={()=>setMoney(money + 2000)}>Add 2000</button>
        </div>
    );
};

export default Sister;