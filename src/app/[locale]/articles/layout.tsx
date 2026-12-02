import SiteFooter from '@/components/SiteFooter';

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white text-charcoal">
      {children}
      <SiteFooter />
    </div>
  );
}
