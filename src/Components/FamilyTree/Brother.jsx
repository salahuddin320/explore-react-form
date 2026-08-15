// import React from 'react';

import { use } from "react";
import { MoneyContext } from "./FamilyTree";

const Brother = () => {
    const [money, setMoney] = use(MoneyContext);
    const handleGivenTaka = () => {
        setMoney(money + 5000);
    }
    return (
        <div>
            <h2>Brother</h2>
            <button onClick={handleGivenTaka}>Add 5000 tk</button>
        </div>
    );
};

export default Brother;