import { PageContainer } from "@/components/page-container";
import { PlayerProfileCard } from "@/components/player-profile-card";
import { playerProfile } from "@/data/mock-data";

export default function ProfilePage() {
  return (
    <PageContainer className="py-10">
      <PlayerProfileCard player={playerProfile} />
    </PageContainer>
  );
}
