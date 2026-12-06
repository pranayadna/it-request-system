import PageTitle from "@/components/layout/PageTitle";
import CatalogList from "@/components/catalog/CatalogList";

export const dynamic = "force-dynamic";

export default async function Page() {
  return (
    <>
      <PageTitle
        eyebrow="EQUIPMENT CATALOG"
        title="What do you need?"
        description="Requests go to your manager first, then IT prepares the device. Stock updates as items are handed out."
      />

      <CatalogList />
    </>
  );
}
