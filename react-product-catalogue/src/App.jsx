import { useState } from 'react';
import ProductCard from './components/ProductCard.jsx';

function App() {
  // State stores the editable name of the first product.
  const [firstProductName, setFirstProductName] = useState('Laptop Sleeve');

  return (
    <main className="page">
      <section className="catalogue">
        <p className="eyebrow">KISII UNIVERSITY CAMPUS SHOP</p>
        <h1>Campus Shop Product Catalogue</h1>
        <p className="intro">Browse useful items available at the campus shop.</p>

        <div className="products">
          <ProductCard name={firstProductName} price={1500} />
          <ProductCard name="USB Flash Drive" price={900} />
        </div>

        <section className="editor">
          <label htmlFor="productName">Edit First Product Name</label>
          <input
            id="productName"
            type="text"
            value={firstProductName}
            onChange={(event) => setFirstProductName(event.target.value)}
            placeholder="Enter product name"
          />
          <p className="hint">Changes appear on the first product card as you type.</p>
        </section>
      </section>
      <footer>Campus Shop • Product Catalogue Prototype</footer>
    </main>
  );
}

export default App;
