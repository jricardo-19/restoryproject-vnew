import { EVENT_PRODUCT } from "../../data/products/event";
import { ProductDetailLayout, type ProductPageProps } from "./ProductDetailLayout";

export function EventPage(props: ProductPageProps) {
  return <ProductDetailLayout product={EVENT_PRODUCT} {...props} />;
}

export default EventPage;
