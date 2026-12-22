import { AFTER_MOVIE_PRODUCT } from "../../data/products/afterMovie";
import { ProductDetailLayout, type ProductPageProps } from "./ProductDetailLayout";

export function AfterMoviePage(props: ProductPageProps) {
  return <ProductDetailLayout product={AFTER_MOVIE_PRODUCT} {...props} />;
}

export default AfterMoviePage;
