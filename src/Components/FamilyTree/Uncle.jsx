// import React from 'react';

import Cousin from "./Cousin";

const Uncle = () => {
    return (
        <div>
            <h2>Uncle</h2>
            <section className="flex">
                <Cousin name='Rahim'></Cousin>
                <Cousin name='Karim'></Cousin>
                <Cousin name='Aysha'></Cousin>
            </section>
        </div>
    );
};

export default Uncle;