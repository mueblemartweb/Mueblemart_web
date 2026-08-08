import { PromoBar } from "@/components/PromoBar";
import { Header } from "@/components/Header";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PromoBar />
      <Header />
      {children}
    </>
  );
}
