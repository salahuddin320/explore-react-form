// import React from 'react';

import Brother from "./Brother";
import MySelf from "./MySelf";
import Sister from "./Sister";

const Father = ({asset}) => {
    return (
        <div> 
            <h2>Father</h2>
            <section className="flex">
                <MySelf asset={asset}></MySelf>
                <Brother></Brother>
                <Sister></Sister>
            </section>
        </div>
    );
};

export default Father;