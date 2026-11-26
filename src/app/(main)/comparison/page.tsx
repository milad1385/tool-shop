import Breadcrumb from "@/components/modules/main/Breadcrumb";
import Container from "@/components/modules/main/Container";
import EmptyState from "@/components/modules/main/EmptyState";
import ComparisonBox from "@/components/templates/comparison/ComparisonBox";
import { getComparison } from "@/services/comparison.service";
import { LuArrowDownUp } from "react-icons/lu";

async function page() {
  const comparison = await getComparison();

  return (
    <Container>
      <Breadcrumb
        links={[
          { id: 1, href: "/", name: "صفحه اصلی" },
          { id: 2, href: "/comparison", name: "مقایسه محصول" },
        ]}
      />

      {comparison.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2  gap-8 bg-white rounded-3xl p-4">
          {comparison.map((product) => (
            <ComparisonBox {...product} key={product._id} />
          ))}
        </div>
      ) : (
        <EmptyState
          actionText="بازشگت به محصولات"
          actionLink="/products"
          description="هیچ محصولی را تا به حال به لیست مقایسه ها اضافه نکردید"
          icon={<LuArrowDownUp className="text-base md:text-2xl" />}
        />
      )}
    </Container>
  );
}

export default page;
