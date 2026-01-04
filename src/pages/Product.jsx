import React from "react";
import { Link } from "react-router-dom";

const Product = () => {
  return (
    <div>
      <h1 className="text-3xl mb-5 font-bold underline cursor-pointer">Product Page</h1>

      <div className="flex gap-5">
        <Link className="text-xl font-semibold underline" to='/product/men'>Men's Collection</Link>
        <Link className="text-xl font-semibold underline" to='/product/Women'>Women's Collection</Link>
      </div>
    </div>
  );
};

export default Product;
