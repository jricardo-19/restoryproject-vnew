import { WISUDA_PRODUCT } from "../../data/products/wisuda";
import { ProductDetailLayout, type ProductPageProps } from "./ProductDetailLayout";

export function WisudaPage(props: ProductPageProps) {
  return <ProductDetailLayout product={WISUDA_PRODUCT} {...props} />;
}

export default WisudaPage;
