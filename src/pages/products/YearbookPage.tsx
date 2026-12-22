import { YEARBOOK_PRODUCT } from "../../data/products/yearbook";
import { ProductDetailLayout, type ProductPageProps } from "./ProductDetailLayout";

export function YearbookPage(props: ProductPageProps) {
  return <ProductDetailLayout product={YEARBOOK_PRODUCT} {...props} />;
}

export default YearbookPage;
