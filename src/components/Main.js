import { Link } from "react-router-dom";

function Main() {
  return (
    <div className="container">
      <h1>Welcome to Little Lemon</h1>
      <p>Fresh Mediterranean flavors.</p>
      <Link to="/booking" className="btn">Reserve a Table</Link>
    </div>
  );
}

export default Main;
