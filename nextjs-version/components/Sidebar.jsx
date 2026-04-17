export default function Sidebar({ setSelectedCategory }) {
  return (
    <aside className="sidebar">
      <h2>Filters</h2>

      <button onClick={() => setSelectedCategory("all")}>All</button>
      <button onClick={() => setSelectedCategory("men's clothing")}>
        Men's
      </button>
      <button onClick={() => setSelectedCategory("women's clothing")}>
        Women's
      </button>
      <button onClick={() => setSelectedCategory("electronics")}>
        Electronics
      </button>
      <button onClick={() => setSelectedCategory("jewelery")}>
        Jewelry
      </button>
    </aside>
  );
}