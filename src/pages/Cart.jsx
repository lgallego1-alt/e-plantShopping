import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {
      const removeFromCart = (id) => {
        setCart(cart.filter((plant) => plant.id !== id));
      };

      const clearCart = () => {
       setCart([]);
      };

      const increaseQuantity = (id) => {
       setCart(
        cart.map((plant) =>
         plant.id === id
          ? { ...plant, quantity: plant.quantity + 1 }
          : plant
        )
      );
     };

     const decreaseQuantity = (id) => {
      setCart(
       cart.map((plant) =>
        plant.id === id
          ? { ...plant, quantity: plant.quantity - 1 }
          : plant
       )
      .filter((plant) => plant.quantity > 0)
      );
     };

      const total = cart.reduce(
      (sum, plant) => sum + plant.price * plant.quantity,
       0
      );

  return (
    <main>
      <h1>Mi carrito</h1>

      <Link to="/products">
       ← Continuar comprando
      </Link>

      <p>Productos en el carrito:{" "}
      {cart.reduce((sum, plant) => sum + plant.quantity, 0)}
      </p>
      
      {cart.map((plant) => (
       <div className="cart-card" key={plant.id}>

        <img
         src={plant.image}
         alt={plant.name}
         width="120"
        />

        <h2>{plant.name}</h2>

        <p>Precio unitario: ${plant.price}</p>

        <p>
         Subtotal: ${plant.price * plant.quantity}
        </p>

    <div>

      
    </div>
    <div>
     <button onClick={() => increaseQuantity(plant.id)}>
      +
     </button>

     <span> {plant.quantity} </span>

     <button onClick={() => decreaseQuantity(plant.id)}>
      -
     </button>
    </div>

          <button onClick={() => removeFromCart(plant.id)}>
           Eliminar
          </button>
        </div>
      ))}

      <h2>Total: ${total}</h2>

      <button onClick={clearCart}>
       🗑️ Vaciar carrito
      </button>

      <button onClick={() => alert("¡Gracias por tu compra!")}>
       💳 Checkout
      </button>

      <p>Aquí aparecerán las plantas que agregues.</p>
    </main>
  );
}

export default Cart;