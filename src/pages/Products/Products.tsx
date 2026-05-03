import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { CardProduct } from "../../components/CardProduct/CardProduct";

import { products } from "../../assets/products";

import "./Products.scss";

export const Products = () => {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;

    if (hash) {
      const element: HTMLDivElement = document.querySelector(
        hash
      ) as HTMLDivElement;

      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return (
    <main className="products">
      {products.map((product, index) => (
        <section className="prodCategory" id={product.navigation} key={index}>
          <h1>{product.category}</h1>
          <aside className="categoryItens">
            {product.products.map((item) => (
              <CardProduct
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.image}
              />
            ))}
          </aside>
        </section>
      ))}
    </main>
  );
};
