// import React from 'react';

import Special from "./Special";

const MySelf = ({asset}) => {
    return (
        <div>
            <h2>My Self</h2>
            <section>
                <Special name='Ash' asset={asset}></Special>
            </section>
        </div>
    );
};

export default MySelf;