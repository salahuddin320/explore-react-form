// import React from 'react';

const ProductTable = ({ products }) => {
    console.log(products);
    return (
        <div>
            <h3>Products Length: {products.length}</h3>
            <table>
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product, index) => {
                           return <tr key={index}>
                            <td>{index+1}</td>
                            <td>{product.price}</td>
                            <td>{product.quantity}</td>
                            <td>{product.action}</td>
                        </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;