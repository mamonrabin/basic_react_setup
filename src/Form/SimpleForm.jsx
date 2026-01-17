import React, { useState } from 'react';

const SimpleForm = () => {

    const [products, setProducts] = useState([]);

    const handleAddProduct = (product) => {
        const newProducts = [...products, product];
        setProducts(newProducts);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        // console.log(
        //     name,
        //     email
        // );

        const formData = {
            name,
            email
        };
        console.log(formData);
        handleAddProduct(formData);
    }
    return (
        <div className='py-10 px-60'>
            <h2>Simple Form Work</h2>

            <div className='mt-4'>
                 <form onSubmit={handleSubmit}>
                    <input 
                    className='px-2 py-1 border outline-none rounded w-[30%]'
                    type="text" name='name' placeholder='Add Name..' />
                    <br />
                    <input 
                    className='px-2 mt-2 py-1 border outline-none rounded w-[30%]'
                    type="text" name='email' placeholder='Add Email' />
                    <br />
                    <input
                    className='px-2 py-1 border outline-none rounded w-[30%] mt-2 hover:bg-amber-700 hover:text-white duration-300 cursor-pointer'
                    type="submit" value="Submit" />
                 </form>
            </div>

            <div className='mt-4'>
                <h2>Form Data:</h2>
                <div className='mt-4 flex gap-2 flex-col'>
                    {products.map((product, index) => (
                        <div key={index} className='border rounded p-2'>
                            <p>Name: {product.name}</p>
                            <div className='flex items-center justify-between'>
                                <p>Email: {product.email}</p>
                                <p className='px-2 bg-red-700 text-white cursor-pointer'>x</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SimpleForm;