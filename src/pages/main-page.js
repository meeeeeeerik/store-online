import { useFetchProducts } from "@/hooks/use-fetch-products";
import { ProductList } from "@/components/product-list";

export function MainPage({ handleOpenModalCart }) {
  const { products, isLoading, error } = useFetchProducts();

  return (
    <ProductList
      products={products}
      isLoading={isLoading}
      error={error}
      title="All products"
      handleOpenModalCart={handleOpenModalCart}
    />
  );
}
