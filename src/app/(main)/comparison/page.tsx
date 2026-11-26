import Breadcrumb from "@/components/modules/main/Breadcrumb";
import Container from "@/components/modules/main/Container";
import ComparisonBox from "@/components/templates/comparison/ComparisonBox";
import { getComparison } from "@/services/comparison.service";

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

      <div className="grid grid-cols-1 md:grid-cols-2  gap-8 bg-white rounded-3xl p-4">
        {comparison.map((product) => (
          <ComparisonBox {...product} key={product._id} />
        ))}
      </div>
    </Container>
  );
}

export default page;
