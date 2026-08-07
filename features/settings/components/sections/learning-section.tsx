"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsRadio } from "@/features/settings/components/settings-radio";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSlider } from "@/features/settings/components/settings-slider";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { useSettings } from "@/features/settings/hooks/use-settings";
import type { LearningDifficulty } from "@/features/settings/types/settings";

interface SectionProps {
  hidden?: boolean;
}

export function LearningSettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const l = settings.learning;

  return (
    <SettingsSection
      id="learning"
      title="Learning"
      description="Lesson playback, study assistance, and difficulty calibration."
      hidden={hidden}
    >
      <SettingsCard title="Playback" description="How lessons animate and replay.">
        {isFieldVisible("learning.autoPlayAnimations", "learning") ? (
          <SettingsSwitch
            id="learning-autoplay"
            label="Auto-play lesson animations"
            description="Start lesson motion sequences automatically."
            checked={l.autoPlayAnimations}
            onCheckedChange={(checked) => update("learning.autoPlayAnimations", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("learning.replaySpeed", "learning") ? (
          <SettingsSlider
            id="learning-replay-speed"
            label="Replay speed"
            description="Playback rate for lesson and chart replays."
            value={l.replaySpeed}
            min={0.25}
            max={3}
            step={0.25}
            formatValue={(value) => `${value.toFixed(2)}×`}
            onChange={(value) => update("learning.replaySpeed", value)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Guidance" description="Hints, explanations, and glossary help.">
        {isFieldVisible("learning.showHints", "learning") ? (
          <SettingsSwitch
            id="learning-hints"
            label="Show hints"
            description="Surface optional hints during lessons."
            checked={l.showHints}
            onCheckedChange={(checked) => update("learning.showHints", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("learning.showExplanationsAutomatically", "learning") ? (
          <SettingsSwitch
            id="learning-explanations"
            label="Show explanations automatically"
            description="Reveal explanations after interactive steps."
            checked={l.showExplanationsAutomatically}
            onCheckedChange={(checked) =>
              update("learning.showExplanationsAutomatically", checked)
            }
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("learning.showGlossaryTooltips", "learning") ? (
          <SettingsSwitch
            id="learning-glossary"
            label="Show glossary tooltips"
            description="Hover definitions for trading terminology."
            checked={l.showGlossaryTooltips}
            onCheckedChange={(checked) => update("learning.showGlossaryTooltips", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("learning.highlightKeyConcepts", "learning") ? (
          <SettingsSwitch
            id="learning-highlight"
            label="Highlight key concepts"
            description="Emphasize core ideas in lesson copy."
            checked={l.highlightKeyConcepts}
            onCheckedChange={(checked) => update("learning.highlightKeyConcepts", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("learning.enableInteractiveQuizzes", "learning") ? (
          <SettingsSwitch
            id="learning-quizzes"
            label="Enable interactive quizzes"
            description="Include knowledge checks in lesson flows."
            checked={l.enableInteractiveQuizzes}
            onCheckedChange={(checked) => update("learning.enableInteractiveQuizzes", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("learning.autoExpandSummaries", "learning") ? (
          <SettingsSwitch
            id="learning-summaries"
            label="Auto-expand lesson summaries"
            description="Open summary panels by default."
            checked={l.autoExpandSummaries}
            onCheckedChange={(checked) => update("learning.autoExpandSummaries", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("learning.progressReminders", "learning") ? (
          <SettingsSwitch
            id="learning-reminders"
            label="Progress reminders"
            description="Nudge when you miss your learning streak."
            checked={l.progressReminders}
            onCheckedChange={(checked) => update("learning.progressReminders", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Difficulty" description="Calibrate explanations and quiz challenge.">
        {isFieldVisible("learning.difficulty", "learning") ? (
          <SettingsRadio
            id="learning-difficulty"
            label="Learning difficulty"
            description="Calibrate explanations and quiz challenge."
            value={l.difficulty}
            onChange={(value) => update("learning.difficulty", value as LearningDifficulty)}
            options={[
              { value: "beginner", label: "Beginner" },
              { value: "intermediate", label: "Intermediate" },
              { value: "advanced", label: "Advanced" },
            ]}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}
