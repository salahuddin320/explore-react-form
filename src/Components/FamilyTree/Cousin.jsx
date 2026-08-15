// import React from 'react';

import { useContext } from "react";
import Special from "./Special";
import { AssetContext } from "./FamilyTree";


const Cousin = ({name, asset}) => {
    const newAsset2 = useContext(AssetContext);
    
    return (
        <div>
            <h2>{name}</h2>
            {
                (name === 'Shanta' && <Special asset={asset} name={'Ratol'}></Special>) || (name === 'Rahim' && <Special asset={newAsset2} name={'Somi'}></Special>)
            }
        </div>
    );
};

export default Cousin;