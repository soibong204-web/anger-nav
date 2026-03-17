"use client";
import { useStore } from "@/lib/store";
import BottomNav, { NAV_SCREENS } from "@/components/BottomNav";

import HomeScreen from "@/components/screens/HomeScreen";
import FilterScreen from "@/components/screens/FilterScreen";
import ResultScreen from "@/components/screens/ResultScreen";
import ActionScreen from "@/components/screens/ActionScreen";
import FollowupScreen from "@/components/screens/FollowupScreen";
import ReflectionScreen from "@/components/screens/ReflectionScreen";
import JournalScreen from "@/components/screens/JournalScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";
import ProfessionalScreen from "@/components/screens/ProfessionalScreen";

export default function App() {
  const { screen } = useStore();

  const SCREENS: Record<string, React.ReactNode> = {
    home: <HomeScreen />,
    filter: <FilterScreen />,
    result: <ResultScreen />,
    action: <ActionScreen />,
    followup: <FollowupScreen />,
    reflection: <ReflectionScreen />,
    journal: <JournalScreen />,
    profile: <ProfileScreen />,
    professional: <ProfessionalScreen />,
  };

  return (
    <>
      {SCREENS[screen] ?? <HomeScreen />}
      {NAV_SCREENS.includes(screen as any) && <BottomNav />}
    </>
  );
}
