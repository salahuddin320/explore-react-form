// import React from 'react';

import { useState } from "react";

const ProductForm = ({handleAddProduct}) => {
    const [error, setError] = useState();
    const handleSubmit = e => {
        e.preventDefault();
        
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;

        // validation
        if(name.length === 0){
            setError('Please provide product name');
            return
        } else if(price.length === 0){
            setError('Please provide valid price');
            return
        }else if(quantity.length === 0) {
            setError('Please provide valid quantity');
            return
        } else {setError("")}

        const newValue = {
            name,
            price,
            quantity
        }
        // console.log(newValue);
        handleAddProduct(newValue);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
               <input type="text" name="name" placeholder="Product Name" />
               <br /> 
               <input type="text" name="price" placeholder="Product Price" />
               <br /> 
               <input type="text" name="quantity" placeholder="Product Quantity" />
               <br /> 
               <input type="submit" value="Submit" />
            </form>
            <p style={{color: 'red'}}><small>{error}</small></p>
        </div>
    );
};

export default ProductForm;