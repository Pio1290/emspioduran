'use client';

import { useState, useCallback } from 'react';
import { Lightbulb, Share2, ChevronRight, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n';

const emsTips: string[] = [
  'Always check scene safety before entering. Your safety comes first!',
  'When in doubt, apply high-flow oxygen. It rarely hurts and often helps.',
  'The Glasgow Coma Scale ranges from 3 to 15. A score of 8 or below indicates the need for airway protection.',
  'Never remove an impaled object — stabilize it in place.',
  'For burns, cool with water for at least 20 minutes, but never use ice.',
  'SAMPLE history: Signs/Symptoms, Allergies, Medications, Past history, Last oral intake, Events leading up.',
  'The golden hour in trauma: patients have better outcomes if they reach definitive care within 1 hour of injury.',
  'OPQRST is your best friend for pain assessment: Onset, Provocation, Quality, Radiation, Severity, Time.',
  'In cardiac arrest, high-quality CPR is more important than any medication or intervention.',
  'Always check PMS (Pulse, Motor, Sensory) before AND after splinting any fracture.',
  'Hypoxia is the enemy. Monitor SpO2 and never let it drop below 94% without intervention.',
  'A NPA can be used in patients with a gag reflex, but is contraindicated in suspected basilar skull fractures.',
  'Direct pressure is always the first step for external bleeding control. Tourniquets are a last resort.',
  'The recovery position helps maintain airway patency in unconscious breathing patients.',
  'Nitroglycerin is contraindicated if systolic BP is below 90-100 mmHg.',
  'For suspected spinal injuries, use the jaw-thrust maneuver instead of head-tilt/chin-lift.',
  'Aspirin for suspected ACS should be chewed, not swallowed whole, for faster absorption.',
  'Cushing\'s triad (hypertension, bradycardia, irregular respirations) = increased intracranial pressure.',
  'In anaphylaxis, epinephrine IM in the anterolateral thigh is the treatment of choice. Don\'t delay!',
  'A "silent chest" in asthma is not a good sign — it means airflow is severely compromised.',
  'Normal adult vital signs: HR 60-100, RR 12-20, BP 100-140/60-90, SpO2 95-100%.',
  'DCAP-BTLS reminds you what to look for in a physical exam: Deformities, Contusions, Abrasions, Punctures, Burns, Tenderness, Lacerations, Swelling.',
  'For pediatric CPR with 2 rescuers, the compression-to-ventilation ratio is 15:2 (not 30:2 like adults).',
  'Always document the time of tourniquet application. Never remove it in the field.',
  'A patient in shock may have normal blood pressure initially — BP is a late sign of shock.',
  'In stroke assessment, remember FAST: Facial droop, Arm weakness, Speech difficulty, Time to call emergency.',
  'Never place anything in the mouth of a seizing patient. Protect them from injury and time the seizure.',
  'The AVPU scale is a quick consciousness assessment: Alert, Verbal, Pain, Unresponsive.',
  'Splint fractures in the position found unless there is no distal pulse — then align with gentle traction.',
  'In a pregnant patient, tilt the backboard 15-30 degrees to the left to prevent supine hypotensive syndrome.',
  'For open fractures, cover the wound with a sterile dressing but never push bone ends back under the skin.',
  'EpiPen auto-injectors should be administered in the outer thigh, even through clothing if necessary.',
  'The compression rate for CPR is 100-120 per minute — think of the beat of "Stayin\' Alive."',
  'When using a BVM, squeeze slowly over 1 second just enough to see chest rise. Avoid over-ventilation!',
  'A narrow pulse pressure (< 25 mmHg) can indicate cardiac tamponade or significant blood loss.',
  'Always perform a primary survey (ABCs) before a secondary survey. Life threats come first.',
  'In heat stroke, rapid cooling is the priority — immerse in cold water if available. This is a true emergency.',
  'For hypothermia, handle the patient gently — rough handling can trigger cardiac arrhythmias.',
  'The rule of nines helps estimate burn surface area in adults: each arm = 9%, each leg = 18%, anterior trunk = 18%, etc.',
  'Jewelry should be removed from injured extremities immediately before swelling makes it impossible.',
];

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function DailyTip() {
  const { t, isFilipino } = useTranslation();
  const [tipOffset, setTipOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [copied, setCopied] = useState(false);

  const dayOfYear = getDayOfYear();
  const tipIndex = (dayOfYear + tipOffset) % emsTips.length;
  const currentTip = emsTips[tipIndex];

  const handleNextTip = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setTipOffset((prev) => prev + 1);
      setIsTransitioning(false);
    }, 200);
  }, []);

  const handleShare = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(
        `💡 EMS Tip: ${currentTip}\n\n— TESDA EMS NC II Reviewer`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API might not be available in all contexts
    }
  }, [currentTip]);

  return (
    <Card className="overflow-hidden border-0 shadow-md animate-ems-slide-up">
      {/* Amber/Gold gradient header */}
      <CardHeader className="p-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          {isFilipino ? 'Alam Mo Ba?' : 'Did You Know?'}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-4 space-y-4">
        {/* Tip content with smooth transition */}
        <div
          className={`transition-all duration-200 ${
            isTransitioning
              ? 'opacity-0 translate-y-2'
              : 'opacity-100 translate-y-0'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/30 shrink-0">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <p className="text-sm leading-relaxed font-medium">
              {currentTip}
            </p>
          </div>
        </div>

        {/* Tip counter */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Tip {tipIndex + 1} {isFilipino ? 'sa' : 'of'} {emsTips.length}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i <= (tipOffset % 5)
                      ? 'w-3 bg-amber-400'
                      : 'w-1.5 bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="text-xs gap-1.5 flex-1 min-h-[44px]"
          >
            <Share2 className="h-3.5 w-3.5" />
            {copied ? (isFilipino ? 'Nakopya!' : 'Copied!') : (isFilipino ? 'Ibahagi' : 'Share Tip')}
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleNextTip}
            className="text-xs gap-1.5 flex-1 min-h-[44px] bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
          >
            {isFilipino ? 'Susunod na Tip' : 'Next Tip'}
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
