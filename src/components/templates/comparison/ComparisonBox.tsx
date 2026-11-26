import {
  findCheapestPriceBTWSellers,
  formattedPrice,
  getFinalPrice,
} from "@/utils/helper";
import Image from "next/image";
import Link from "next/link";
import { FaTrash } from "react-icons/fa";
import ComparisonDelete from "./ComparisonDelete";

function ComparisonBox({
  name,
  images,
  slug,
  sellers,
  features,
  customFeatures,
  _id,
}) {
  const { price, discount } = findCheapestPriceBTWSellers(sellers);
  const finalPrice = getFinalPrice(price, discount);

  const allFeature = [...features, ...customFeatures];
  return (
    <div className="grid flex-grow relative card pt-2 rounded-box place-items-center border rounded-xl">
      <div className="flex items-center gap-4 border-b mb-4 pb-4">
        <Link href={`/products/${slug}`}>
          <Image
            className="w-28 rounded-2xl"
            src={images[0]}
            alt={name}
            width={1920}
            height={1080}
          />
        </Link>
        <div>
          <Link
            href={`/products/${slug}`}
            className="font-Lalezar text-lg md:text-xl"
          >
            {name.slice(0, 25)}
          </Link>

          <div className="flex justify-center gap-4 text-sm md:text-base mt-4">
            {discount > 0 ? (
              <>
                <span className="line-through text-gray-500">
                  {formattedPrice(price)}
                </span>
                <span className="text-yellow-500">
                  {formattedPrice(finalPrice)} تومان
                </span>
              </>
            ) : (
              <span className="line-through text-gray-500">
                {formattedPrice(finalPrice)}
              </span>
            )}
          </div>
          <ComparisonDelete productId={_id} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="table-auto border-collapse w-full text-sm font-medium text-zinc-700">
          <thead className="bg-gray-700 text-white">
            <tr>
              <th className="px-4 py-2">عنوان</th>
              <th className="px-4 py-2">جزئیات</th>
            </tr>
          </thead>
          <tbody>
            {allFeature.map((feature) => (
              <tr className="odd:bg-white even:bg-gray-200" key={feature._id}>
                <th className="border border-gray-400 px-4 py-2">
                  {feature.name} :
                </th>
                <td className="border border-gray-400 px-4 py-2">
                  {feature.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="my-12">
        <Link
          className="bg-yellow-500 py-2 px-4 rounded-xl font-Lalezar text-white text-base md:text-lg"
          href={`/products/${slug}`}
        >
          مشاهده و خرید
        </Link>
      </div>
    </div>
  );
}

export default ComparisonBox;
