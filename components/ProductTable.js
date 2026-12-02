// Displays a table row for each product: title, image, price.
export default function ProductTable({ products }) {
  if (products.length === 0) {
    return <p>No products match your search.</p>;
  }

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Image</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.title}</td>
            <td>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.title} width={60} />
            </td>
            <td>${p.price.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
