// import React from 'react';

import Aunty from "./Aunty";
import Father from "./Father";
import Uncle from "./Uncle";

const Grandpa = ({asset}) => {
    return (
        <div>
            <h2>GrandPa</h2>
            <section className="flex">
                <Father asset={asset}></Father>
                <Uncle></Uncle>
                <Aunty asset={asset}></Aunty>
            </section>
        </div>
    );
};

export default Grandpa;