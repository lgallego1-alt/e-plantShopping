import { Link } from "react-router-dom";

function Home() {
  return (
    <main id="landing">
      <div className="landing-content">

        <h1>Paradise Nursery</h1>

        <p>
          Descubre nuestra selección de plantas de interior
          para llenar tu hogar de naturaleza y vida.
        </p>

        <Link to="/products">
          <button>Comenzar</button>
        </Link>

      </div>
    </main>
  );
}

export default Home;