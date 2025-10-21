import Link from "next/link";

export default function productsList(){
const productId = 100;

return(
    <Link href={`/products/${productId}`}>product {productId}</Link>
)
}