import { Link } from 'react-router-dom';

const Card = ({ value, edit, deletedata }) => {
  const { avatar, productTitle, productDescription, price, id } = value;

  return (
    <div className="card">
      <div className="card-img">
        <img src={avatar} alt={productTitle} />
      </div>
      <div className="card-title">
        <p>{productTitle}</p>
        <p>{productDescription}</p>
      </div>
      <div className="card-price-cart">
        <p>${price}</p>
        <Link to={`/product/${id}`}>View</Link>
        <button className="startbtn" onClick={() => edit(id)}>Edit</button>
        <button className="startbtn" onClick={() => deletedata(id)}>Delete</button>
      </div>
    </div>
  );
};

export default Card;
