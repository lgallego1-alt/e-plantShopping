import { Link } from "react-router-dom";

const plants = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    price: 45000,
    description: "Una hermosa planta tropical para interiores.",
    category: "Tropical",
    image: `${import.meta.env.BASE_URL}Monstera.jpg`,
  },
  {
    id: 2,
    name: "Helecho Boston",
    price: 35000,
    description: "Una planta verde y frondosa perfecta para interiores.",
    category: "Interior",
    image: `${import.meta.env.BASE_URL}Helecho Boston.jpg`,
  },
    {
    id: 3,
    name: "Orquídea Blanca",
    price: 55000,
    description: "Una elegante planta con hermosas flores.",
    category: "Floración",
    image: `${import.meta.env.BASE_URL}Orquidea blanca.jpg`,
  },
  {
    id: 4,
    name: "Calathea Orbifolia",
    price: 48000,
    description: "Una planta tropical de hojas grandes y decorativas.",
    category: "Tropical",
    image: `${import.meta.env.BASE_URL}Calathea Orbifolia.jpg`,
  },
  {
    id: 5,
    name: "Poto Dorado",
    price: 30000,
    description: "Una planta resistente y fácil de cuidar en interiores.",
    category: "Interior",
    image: `${import.meta.env.BASE_URL}Poto Dorado.jpg`,
  },
  {
    id: 6,
    name: "Sansevieria",
    price: 40000,
    description: "Una planta resistente ideal para decorar cualquier espacio.",
    category: "Interior",
    image: `${import.meta.env.BASE_URL}Sansevieria.jpg`,
  },
];

function Products({ cart, setCart }) {
    const addToCart = (plant) => {
  const existingPlant = cart.find((item) => item.id === plant.id);

  if (existingPlant) {
    setCart(
      cart.map((item) =>
        item.id === plant.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setCart([...cart, { ...plant, quantity: 1 }]);
  }
};
   
  return (
    <main>
      <h1>Nuestras plantas</h1>
      <p>Productos en el carrito: {cart.length}</p>
      <Link to="/cart">
        🛒 Ver carrito
      </Link>

      <p>Encuentra la planta perfecta para tu hogar.</p>

      <h2>Plantas Tropicales</h2>

      <div className="products-container">
       {plants
       .filter((plant) => plant.category === "Tropical")
       .map((plant) => (
      <div className="product-card" key={plant.id}>

      <img
       src={plant.image}
       alt={plant.name}
       width="200"
      />
      <h2>{plant.name}</h2>

      <p>Categoría: {plant.category}</p>

      <p>{plant.description}</p>

      <p>${plant.price}</p>

      <button onClick={() => addToCart(plant)}>
       Agregar al carrito
      </button>
    </div>
  ))}
</div>

<h2>Plantas de Interior</h2>

<div className="products-container">
  {plants
   .filter((plant) => plant.category === "Interior")
   .map((plant) => (
      <div className="product-card" key={plant.id}>

       <img
          src={plant.image}
          alt={plant.name}
          width="200"
        />

        <h2>{plant.name}</h2>

        <p>Categoría: {plant.category}</p>

        <p>{plant.description}</p>

        <p>${plant.price}</p>

        <button onClick={() => addToCart(plant)}>
          Agregar al carrito
        </button>

      </div>
    ))}
</div>

<h2>Plantas de Floración</h2>

<div className="products-container">
  {plants
    .filter((plant) => plant.category === "Floración")
    .map((plant) => (
      <div className="product-card" key={plant.id}>

        <img
          src={plant.image}
          alt={plant.name}
          width="200"
        />

        <h2>{plant.name}</h2>

        <p>Categoría: {plant.category}</p>

        <p>{plant.description}</p>

        <p>${plant.price}</p>

        <button onClick={() => addToCart(plant)}>
          Agregar al carrito
        </button>

        </div>
    ))}
</div>

    </main>
  );
}

export default Products;