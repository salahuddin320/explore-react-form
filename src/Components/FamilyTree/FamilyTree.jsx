// import React from 'react';

import Grandpa from "./Grandpa";
import './FamilyTree.css';
import { createContext, useState } from "react";

export const AssetContext = createContext('');
export const MoneyContext = createContext(0);

const FamilyTree = () => {
    const [money, setMoney] = useState(0);

    const asset = 'Diamond';
    const asset2 = 'Gold';

    return (
        <div className="family-tree">
            <h1>Family Tree</h1>
            <h4>Total family asset: {money}</h4>
            <MoneyContext value={[money, setMoney]}>
                <AssetContext.Provider value={asset2}>
                    <Grandpa asset={asset}></Grandpa>
                </AssetContext.Provider>
            </MoneyContext>
        </div>
    );
};

export default FamilyTree;