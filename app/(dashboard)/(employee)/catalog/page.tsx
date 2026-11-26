import PageTitle from "@/components/layout/PageTitle";
import CatalogList from "@/components/catalog/CatalogList";

export default async function Page() {
  // const session = await auth();

  // if (!session) redirect("/login");

  // const managerMenu = session.user.role === "MANAGER";
  // const ITAdminMenu = session.user.role === "IT_ADMIN";

  return (
    <main>
      <PageTitle
        eyebrow="EQUIPMENT CATALOG"
        title="What do you need?"
        description="Requests go to your manager first, then IT prepares the device. Stock updates as items are handed out."
      />

      {/* need suspense or not */}
      {/* conditional when empty */}
      <CatalogList />
    </main>
  );
}
