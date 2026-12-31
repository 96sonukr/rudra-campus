import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Disclaimer – Rudra Campus',
  description: 'Important disclaimer regarding sample/demo data and independent verification.',
};

export default function DisclaimerPage() {
  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Disclaimer"
        title="Disclaimer"
        subtitle="Our commitment to transparent, honest education information."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-8 sm:p-10 space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">Demo & Sample Listings</h2>
            <p>
              Representative institutions, approximate fee ranges, and sample course guides
              in this portal are explicitly labelled as Demo Data or Awaiting Official
              Verification to demonstrate directory functionality. Rudra Campus does not
              invent official rankings, placement percentages, or regulatory approvals.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">Official Verification Required</h2>
            <p>
              Before submitting fees or confirming admission to any institution, always
              check active recognition directly with UGC, AICTE, NMC, PCI, INC, BCI, ICAR,
              or the relevant State Counselling Authority.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">Scholarship Reference Info</h2>
            <p>
              Scholarship summaries and loan schemes (such as NSP or state credit card
              programs) are provided strictly as orientation guides. Always submit
              applications directly on official government portals.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
