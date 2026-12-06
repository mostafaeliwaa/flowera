// Server component - required for generateStaticParams with static export
const MOCK_CAMPAIGN_IDS = ['1', '2', '3'];

export function generateStaticParams() {
  return MOCK_CAMPAIGN_IDS.map((id) => ({
    id: id,
  }));
}

export default function CampaignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


