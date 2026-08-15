// import React from 'react';

import Cousin from "./Cousin";

const Aunty = ({asset}) => {
    return (
        <div>
            <h2>Aunty</h2>
            <section className="flex">
                <Cousin name='Salim'></Cousin>
                <Cousin asset={asset} name='Shanta'></Cousin>
            </section>
        </div>
    );
};

export default Aunty;