'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useTranslation } from '@/lib/i18n';

import {
  ClipboardList,
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  ChevronRight,
  ChevronDown,
  Shield,
  AlertTriangle,
  Info,
  Trophy,
  Brain,
  Star,
} from 'lucide-react';

type StepImportance = 'critical' | 'important' | 'standard';

interface ProcedureStep {
  id: string;
  text: string;
  importance: StepImportance;
  notes?: string;
}

interface Procedure {
  id: string;
  title: string;
  icon: string;
  category: string;
  steps: ProcedureStep[];
}

interface ProcedureProgress {
  timesPracticed: number;
  practiceAccuracy: number;
  lastPracticed: number | null;
  checkedSteps: string[];
}

const PROCEDURES: Procedure[] = [
  {
    id: 'primary-survey-drabc',
    title: 'Primary Survey (DRABC)',
    icon: '🩺',
    category: 'Assessment',
    steps: [
      { id: 'ps-1', text: 'Check for DANGER to self, bystanders, and patient', importance: 'critical', notes: 'Scene safety is always the first priority. Do not approach until hazards are controlled.' },
      { id: 'ps-2', text: 'Check for RESPONSE — tap and shout "Are you okay?"', importance: 'critical', notes: 'Use the AVPU scale: Alert, Verbal, Pain, Unresponsive.' },
      { id: 'ps-3', text: 'If unresponsive, call for help / activate EMS', importance: 'critical', notes: 'Get help coming early. Early CPR and defibrillation save lives.' },
      { id: 'ps-4', text: 'Open the AIRWAY — head-tilt/chin-lift (or jaw-thrust if spinal injury suspected)', importance: 'critical', notes: 'Jaw-thrust without head extension for suspected C-spine injury.' },
      { id: 'ps-5', text: 'Assess BREATHING — look, listen, and feel for no more than 10 seconds', importance: 'critical', notes: 'Agonal gasps do NOT count as normal breathing.' },
      { id: 'ps-6', text: 'If not breathing — begin CPR (30 compressions : 2 breaths)', importance: 'critical', notes: 'CAB sequence: Compressions first. Rate 100-120/min, depth 2-2.4 inches for adults.' },
      { id: 'ps-7', text: 'If breathing — place in recovery position and assess CIRCULATION', importance: 'important', notes: 'Check pulse (radial for adults, brachial for infants), skin color, temperature, and capillary refill.' },
      { id: 'ps-8', text: 'Control any major bleeding', importance: 'critical', notes: 'Apply direct pressure first. Tourniquet as last resort for life-threatening extremity hemorrhage.' },
      { id: 'ps-9', text: 'Treat for shock — keep patient warm and elevate legs if no spinal injury', importance: 'important', notes: 'Do NOT elevate legs if spinal injury, head injury, or breathing difficulty is present.' },
    ],
  },
  {
    id: 'secondary-survey',
    title: 'Secondary Survey (Head-to-Toe)',
    icon: '🔍',
    category: 'Assessment',
    steps: [
      { id: 'ss-1', text: 'Ensure primary survey is complete and life threats addressed', importance: 'critical', notes: 'Never start the secondary survey before the primary survey is complete.' },
      { id: 'ss-2', text: 'Obtain SAMPLE history (Signs/Symptoms, Allergies, Medications, Past history, Last oral intake, Events)', importance: 'critical', notes: 'Ask the patient, family, or bystanders. Medical identification jewelry/bracelets are valuable.' },
      { id: 'ss-3', text: 'Assess OPQRST for pain (Onset, Provocation, Quality, Radiation, Severity, Time)', importance: 'important', notes: 'Essential for chest pain, abdominal pain, and any significant discomfort.' },
      { id: 'ss-4', text: 'Assess vital signs: pulse, respirations, blood pressure, SpO2, skin signs, pupils', importance: 'critical', notes: 'Baseline vitals are critical for trending. Reassess every 5 minutes for critical patients.' },
      { id: 'ss-5', text: 'Perform head-to-toe exam — check for DCAP-BTLS', importance: 'critical', notes: 'Deformities, Contusions, Abrasions, Punctures/Penetrations, Burns, Tenderness, Lacerations, Swelling.' },
      { id: 'ss-6', text: 'Examine head and face — pupils, ears, nose, mouth', importance: 'important', notes: 'Look for battle sign, raccoon eyes, CSF leak, facial asymmetry.' },
      { id: 'ss-7', text: 'Examine neck — JVD, tracheal deviation, subcutaneous emphysema, C-spine tenderness', importance: 'important', notes: 'Tracheal deviation is a late sign of tension pneumothorax.' },
      { id: 'ss-8', text: 'Examine chest — bilateral breath sounds, chest wall integrity, paradoxical movement', importance: 'critical', notes: 'Compare both sides. Absent breath sounds on one side = pneumothorax or hemothorax.' },
      { id: 'ss-9', text: 'Examine abdomen — rigidity, distension, tenderness, guarding', importance: 'important', notes: 'Rigid abdomen suggests peritonitis — likely internal bleeding requiring immediate surgery.' },
      { id: 'ss-10', text: 'Examine pelvis and extremities — PMS (Pulse, Motor, Sensory) distal to injuries', importance: 'important', notes: 'Check PMS before and after splinting or any manipulation.' },
      { id: 'ss-11', text: 'Check posterior — log roll patient and examine back', importance: 'important', notes: 'Maintain spinal alignment during log roll. Look for wounds, deformities, tenderness.' },
    ],
  },
  {
    id: 'cpr-adults',
    title: 'CPR for Adults',
    icon: '❤️',
    category: 'Cardiac',
    steps: [
      { id: 'cpra-1', text: 'Confirm unresponsiveness — tap and shout', importance: 'critical' },
      { id: 'cpra-2', text: 'Call for help and retrieve AED', importance: 'critical', notes: 'If alone, call first for adults. If asphyxial arrest (drowning), give 2 minutes CPR first.' },
      { id: 'cpra-3', text: 'Check breathing and pulse simultaneously for no more than 10 seconds', importance: 'critical' },
      { id: 'cpra-4', text: 'Position patient supine on a firm, flat surface', importance: 'important', notes: 'A bed is too soft. Move to the floor if necessary.' },
      { id: 'cpra-5', text: 'Place heel of one hand on lower half of sternum, other hand on top, interlock fingers', importance: 'critical' },
      { id: 'cpra-6', text: 'Compress at least 2 inches (5 cm) but not exceeding 2.4 inches (6 cm)', importance: 'critical' },
      { id: 'cpra-7', text: 'Compress at a rate of 100-120 per minute', importance: 'critical', notes: 'Think of "Stayin\' Alive" by the Bee Gees for the right tempo.' },
      { id: 'cpra-8', text: 'Allow full chest recoil between compressions', importance: 'critical', notes: 'Leaning on the chest prevents the heart from refilling, reducing effectiveness.' },
      { id: 'cpra-9', text: 'Give 2 breaths after every 30 compressions (30:2 ratio)', importance: 'critical', notes: 'Each breath over 1 second, just enough for visible chest rise. Avoid over-ventilation.' },
      { id: 'cpra-10', text: 'Minimize interruptions — compression fraction should be ≥60%', importance: 'critical' },
      { id: 'cpra-11', text: 'Switch rescuers every 2 minutes (5 cycles) to prevent fatigue', importance: 'important', notes: 'Switch in less than 5 seconds to minimize hands-off time.' },
      { id: 'cpra-12', text: 'Continue CPR until AED arrives, ALS providers take over, or patient shows signs of life', importance: 'important' },
    ],
  },
  {
    id: 'cpr-infants',
    title: 'CPR for Infants (Under 1 year)',
    icon: '👶',
    category: 'Pediatrics',
    steps: [
      { id: 'cpri-1', text: 'Confirm unresponsiveness — tap the infant\'s foot (not shoulders)', importance: 'critical', notes: 'Infants respond to foot stimulation. Do not shake the infant.' },
      { id: 'cpri-2', text: 'If alone, give 2 minutes of CPR before calling for help', importance: 'critical', notes: 'Opposite of adults — infants usually have asphyxial arrest, so initial CPR is priority.' },
      { id: 'cpri-3', text: 'Check brachial pulse (not carotid) for no more than 10 seconds', importance: 'critical', notes: 'The brachial pulse is located on the inside of the upper arm between elbow and shoulder.' },
      { id: 'cpri-4', text: 'Use 2-finger technique: place 2 fingers on lower half of sternum', importance: 'critical', notes: 'Just below the nipple line. Do not use the heel of your hand for infants.' },
      { id: 'cpri-5', text: 'Compress approximately 1.5 inches (4 cm) or 1/3 the AP diameter of the chest', importance: 'critical' },
      { id: 'cpri-6', text: 'Compress at a rate of 100-120 per minute', importance: 'critical' },
      { id: 'cpri-7', text: 'Give 2 gentle puffs from your cheeks (not deep breaths) after every 30 compressions', importance: 'critical', notes: 'Cover both the infant\'s nose and mouth with your mouth. Just enough to make the chest rise.' },
      { id: 'cpri-8', text: 'If 2 rescuers: use 15:2 compression-to-ventilation ratio with thumb encircling technique', importance: 'important', notes: 'Two-thumb encircling technique: both thumbs on sternum, fingers encircling the chest.' },
      { id: 'cpri-9', text: 'Continue CPR until help arrives or infant shows signs of life', importance: 'important' },
    ],
  },
  {
    id: 'aed-operation',
    title: 'AED Operation',
    icon: '⚡',
    category: 'Cardiac',
    steps: [
      { id: 'aed-1', text: 'Turn on the AED — it will provide voice prompts', importance: 'critical', notes: 'Follow the voice prompts. All AEDs are slightly different but follow the same basic sequence.' },
      { id: 'aed-2', text: 'Expose the patient\'s chest — remove clothing, shave if needed, wipe dry', importance: 'critical', notes: 'Pads must be on bare, dry skin. Medication patches must be removed.' },
      { id: 'aed-3', text: 'Apply pads — one below right collarbone, one on left lower ribs (apex)', importance: 'critical', notes: 'Follow the diagrams on the pads. Alternative: anterior-posterior placement.' },
      { id: 'aed-4', text: 'Stop CPR and clear the patient — "Everyone clear!"', importance: 'critical', notes: 'No one should touch the patient during analysis or shock delivery.' },
      { id: 'aed-5', text: 'Allow AED to analyze the rhythm', importance: 'critical', notes: 'Do not touch or move the patient during analysis. Some AEDs auto-analyze.' },
      { id: 'aed-6', text: 'If shock advised — clear patient again and press shock button', importance: 'critical', notes: 'Ensure no one is touching the patient. Deliver shock immediately after clearing.' },
      { id: 'aed-7', text: 'Resume CPR immediately for 2 minutes after shock', importance: 'critical', notes: 'Do NOT check pulse after shock. Resume CPR immediately. The AED will re-analyze after 2 min.' },
      { id: 'aed-8', text: 'If no shock advised — resume CPR for 2 minutes', importance: 'important', notes: 'Check for pulse and breathing. If ROSC, place in recovery position and monitor.' },
      { id: 'aed-9', text: 'Continue cycles of CPR and AED analysis until ALS arrives or ROSC', importance: 'important' },
    ],
  },
  {
    id: 'bleeding-control',
    title: 'Bleeding Control',
    icon: '🩸',
    category: 'Trauma',
    steps: [
      { id: 'bc-1', text: 'Ensure scene safety and don PPE (gloves, eye protection)', importance: 'critical', notes: 'Bloodborne pathogen exposure risk. Always use BSI precautions.' },
      { id: 'bc-2', text: 'Apply direct pressure over the wound with a sterile dressing', importance: 'critical', notes: 'This is the most effective method for most bleeding. Use the heel of your hand for firm pressure.' },
      { id: 'bc-3', text: 'If bleeding continues, apply additional dressings (do NOT remove the first dressing)', importance: 'critical', notes: 'Removing the first dressing disrupts the clotting process. Add more on top.' },
      { id: 'bc-4', text: 'Apply a pressure dressing — wrap firmly over the wound site', importance: 'important', notes: 'Ensure the pressure is directly over the wound, not just around the extremity.' },
      { id: 'bc-5', text: 'Elevate the injured extremity above the level of the heart if possible', importance: 'standard', notes: 'Only if no suspected fracture. Elevation reduces venous pressure and bleeding.' },
      { id: 'bc-6', text: 'If life-threatening hemorrhage from an extremity and direct pressure fails — apply a tourniquet', importance: 'critical', notes: 'Apply 2-3 inches above the wound, never over a joint. Tighten until bleeding stops.' },
      { id: 'bc-7', text: 'Note the time of tourniquet application and DO NOT remove it', importance: 'critical', notes: 'Write "T" + time on the patient\'s forehead or tourniquet. Only hospital personnel should remove it.' },
      { id: 'bc-8', text: 'Treat for shock — keep warm, elevate legs, high-flow oxygen', importance: 'important', notes: 'Blood loss can cause hypovolemic shock. Monitor mental status and vital signs closely.' },
    ],
  },
  {
    id: 'spinal-immobilization',
    title: 'Spinal Immobilization',
    icon: '🦴',
    category: 'Trauma',
    steps: [
      { id: 'si-1', text: 'Assess mechanism of injury — determine if spinal precautions are needed', importance: 'critical', notes: 'Falls >3ft, MVC, diving injury, penetrating neck trauma, etc.' },
      { id: 'si-2', text: 'Manually stabilize the head and neck in a neutral, in-line position', importance: 'critical', notes: 'Do NOT apply traction. Just prevent movement. Maintain until fully immobilized.' },
      { id: 'si-3', text: 'Assess ABCs while maintaining manual stabilization', importance: 'critical', notes: 'Airway management takes priority. Use jaw-thrust for airway opening.' },
      { id: 'si-4', text: 'Apply a properly sized cervical collar', importance: 'critical', notes: 'Measure from chin to sternum. Collar does NOT replace manual stabilization until fully secured.' },
      { id: 'si-5', text: 'Position the long spine board next to the patient', importance: 'important' },
      { id: 'si-6', text: 'Log roll the patient as a unit with at least 3 rescuers', importance: 'critical', notes: 'One person maintains head stabilization, one at shoulders/hips, one at legs. Command: "Roll on my count."' },
      { id: 'si-7', text: 'Slide the board under the patient and lower as a unit', importance: 'important' },
      { id: 'si-8', text: 'Secure the patient to the board — torso straps first, then head immobilization', importance: 'critical', notes: 'Strap torso first (chest, hips, legs) so the board moves with the patient. Then secure head with blocks and tape.' },
      { id: 'si-9', text: 'Reassess PMS (Pulse, Motor, Sensory) in all extremities after immobilization', importance: 'critical', notes: 'Compare to baseline. Any changes indicate possible spinal cord compromise.' },
    ],
  },
  {
    id: 'splinting-fractures',
    title: 'Splinting Fractures',
    icon: '🦵',
    category: 'Trauma',
    steps: [
      { id: 'sf-1', text: 'Assess PMS (Pulse, Motor, Sensory) distal to the injury BEFORE splinting', importance: 'critical', notes: 'This is your baseline. Changes after splinting indicate a problem.' },
      { id: 'sf-2', text: 'Remove jewelry and clothing distal to the injury site', importance: 'important', notes: 'Swelling will occur and jewelry can become a tourniquet.' },
      { id: 'sf-3', text: 'Immobilize the joint above and the joint below the fracture', importance: 'critical', notes: 'This is the fundamental rule of splinting.' },
      { id: 'sf-4', text: 'Pad the splint to prevent pressure sores and increase comfort', importance: 'important', notes: 'Use soft material at bony prominences and between the splint and the skin.' },
      { id: 'sf-5', text: 'If severely angulated, apply gentle traction to align with the anatomical axis', importance: 'important', notes: 'Only if no resistance is felt. Do NOT force. If resistance, splint in position found.' },
      { id: 'sf-6', text: 'Apply the splint and secure with bandages — not too tight', importance: 'important', notes: 'You should be able to slip a finger under the bandage. Too tight impairs circulation.' },
      { id: 'sf-7', text: 'For open fractures — cover bone ends with sterile saline-moistened dressing', importance: 'critical', notes: 'Do NOT push bone ends back under the skin. This could introduce infection deep into the wound.' },
      { id: 'sf-8', text: 'Apply ice/cold pack to reduce swelling (with a barrier between skin and ice)', importance: 'standard' },
      { id: 'sf-9', text: 'Reassess PMS distal to the injury AFTER splinting', importance: 'critical', notes: 'If PMS has decreased, adjust or loosen the splint immediately.' },
    ],
  },
  {
    id: 'patient-packaging-transport',
    title: 'Patient Packaging & Transport',
    icon: '🚑',
    category: 'Operations',
    steps: [
      { id: 'pp-1', text: 'Complete all assessments and stabilize life threats before moving', importance: 'critical', notes: 'Load and go vs. stay and play decision. Critical patients need rapid transport.' },
      { id: 'pp-2', text: 'Select appropriate carrying device (stretcher, scoop, stair chair, basket)', importance: 'important' },
      { id: 'pp-3', text: 'Package the patient — secure to stretcher with straps (minimum 3 straps)', importance: 'critical', notes: 'Chest, hip, and knee straps minimum. Add more for unstable patients.' },
      { id: 'pp-4', text: 'Elevate the head of the stretcher for respiratory or cardiac patients (if no spinal precautions)', importance: 'important', notes: 'Semi-Fowler\'s position (30-45°) helps breathing. Supine for spinal patients.' },
      { id: 'pp-5', text: 'Ensure IV lines, oxygen, and monitoring devices are secured and accessible', importance: 'important' },
      { id: 'pp-6', text: 'Communicate with the receiving hospital — provide patient report', importance: 'critical', notes: 'Use SBAR: Situation, Background, Assessment, Recommendation.' },
      { id: 'pp-7', text: 'Load stretcher into ambulance and secure the stretcher lock', importance: 'critical', notes: 'Always check that the stretcher is locked in place before transport.' },
      { id: 'pp-8', text: 'Belt the patient with the ambulance restraint system in addition to stretcher straps', importance: 'critical' },
      { id: 'pp-9', text: 'Ensure crew is seated and belted during transport', importance: 'critical', notes: 'Do not stand or sit unrestrained during transport. Use a lap belt for patient care if needed.' },
      { id: 'pp-10', text: 'Continuously monitor the patient during transport — reassess every 5 minutes', importance: 'critical', notes: 'Vital signs, mental status, interventions. Document all reassessments.' },
    ],
  },
  {
    id: 'mass-casualty-triage-start',
    title: 'Mass Casualty Triage (START)',
    icon: '🏥',
    category: 'Operations',
    steps: [
      { id: 'mc-1', text: 'Ensure scene safety and don appropriate PPE', importance: 'critical' },
      { id: 'mc-2', text: 'Establish Incident Command and designate triage officer', importance: 'critical', notes: 'The first arriving provider is initially the Incident Commander until relieved.' },
      { id: 'mc-3', text: 'Instruct all walking patients to move to a designated area — these are GREEN (Minor)', importance: 'critical', notes: 'This is the first step of START triage. Walking patients are not immediately life-threatened.' },
      { id: 'mc-4', text: 'Assess remaining non-ambulatory patients using RPM: Respirations, Perfusion, Mental status', importance: 'critical', notes: 'RPM is the START assessment mnemonic. Assess each patient in under 30 seconds.' },
      { id: 'mc-5', text: 'If respirations are absent — reposition airway. If still absent: BLACK (Deceased/Expectant)', importance: 'critical', notes: 'In MCI, no CPR is performed. Resources are directed to salvageable patients.' },
      { id: 'mc-6', text: 'If respirations >30/min: RED (Immediate)', importance: 'critical' },
      { id: 'mc-7', text: 'If respirations ≤30/min — check perfusion: capillary refill or radial pulse', importance: 'critical' },
      { id: 'mc-8', text: 'If capillary refill >2 sec OR no radial pulse: RED (Immediate)', importance: 'critical', notes: 'Control major bleeding with tourniquet or pressure dressing as you triage.' },
      { id: 'mc-9', text: 'If perfusion adequate — check mental status (ability to follow commands)', importance: 'important' },
      { id: 'mc-10', text: 'If cannot follow commands: RED (Immediate). If can follow commands: YELLOW (Delayed)', importance: 'important' },
      { id: 'mc-11', text: 'Tag all patients with appropriate triage color and document counts', importance: 'important', notes: 'Use colored ribbons/tags: Red, Yellow, Green, Black. Report total counts to IC.' },
      { id: 'mc-12', text: 'Prioritize transport: RED first, then YELLOW, then GREEN. BLACK patients are not transported initially', importance: 'critical' },
    ],
  },
];

const STORAGE_KEY = 'ems-procedure-progress';

function loadProgress(): Record<string, ProcedureProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: Record<string, ProcedureProgress>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

const importanceColors: Record<StepImportance, { bg: string; border: string; text: string; badge: string }> = {
  critical: {
    bg: 'bg-rose-50 dark:bg-rose-900/10',
    border: 'border-rose-300 dark:border-rose-700',
    text: 'text-rose-700 dark:text-rose-400',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  },
  important: {
    bg: 'bg-amber-50 dark:bg-amber-900/10',
    border: 'border-amber-300 dark:border-amber-700',
    text: 'text-amber-700 dark:text-amber-400',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  },
  standard: {
    bg: 'bg-teal-50 dark:bg-teal-900/10',
    border: 'border-teal-300 dark:border-teal-700',
    text: 'text-teal-700 dark:text-teal-400',
    badge: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
  },
};

export function ProcedureChecklist() {
  const { t } = useTranslation();
  const [progress, setProgress] = useState<Record<string, ProcedureProgress>>({});
  const [practiceMode, setPracticeMode] = useState<string | null>(null); // procedure id
  const [practiceGuesses, setPracticeGuesses] = useState<Record<string, string>>({});
  const [revealedSteps, setRevealedSteps] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setProgress(loadProgress());
  }, []);

  const updateProgress = useCallback((newProgress: Record<string, ProcedureProgress>) => {
    setProgress(newProgress);
    saveProgress(newProgress);
  }, []);

  const toggleCheckStep = (procId: string, stepId: string) => {
    const procProgress = progress[procId] || { timesPracticed: 0, practiceAccuracy: 0, lastPracticed: null, checkedSteps: [] };
    const isChecked = procProgress.checkedSteps.includes(stepId);
    const newChecked = isChecked
      ? procProgress.checkedSteps.filter((s) => s !== stepId)
      : [...procProgress.checkedSteps, stepId];
    updateProgress({
      ...progress,
      [procId]: { ...procProgress, checkedSteps: newChecked },
    });
  };

  const startPracticeMode = (procId: string) => {
    setPracticeMode(procId);
    setPracticeGuesses({});
    setRevealedSteps({});
  };

  const submitPracticeGuess = (stepId: string, guess: string, correctText: string) => {
    setPracticeGuesses((prev) => ({ ...prev, [stepId]: guess }));
    setRevealedSteps((prev) => ({ ...prev, [stepId]: true }));

    const proc = PROCEDURES.find((p) => p.id === practiceMode);
    if (proc) {
      const procProgress = progress[proc.id] || { timesPracticed: 0, practiceAccuracy: 0, lastPracticed: null, checkedSteps: [] };
      // Simple similarity check: if guess contains at least 3 key words from the correct text
      const correctWords = correctText.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
      const guessLower = guess.toLowerCase();
      const matchCount = correctWords.filter((w) => guessLower.includes(w)).length;
      const isCloseEnough = matchCount >= Math.min(3, correctWords.length * 0.3);

      const currentCorrect = procProgress.practiceAccuracy * procProgress.timesPracticed;
      const newTimesPracticed = procProgress.timesPracticed + 1;
      const newAccuracy = Math.round(((currentCorrect + (isCloseEnough ? 1 : 0)) / newTimesPracticed) * 100);

      updateProgress({
        ...progress,
        [proc.id]: {
          ...procProgress,
          timesPracticed: newTimesPracticed,
          practiceAccuracy: newAccuracy,
          lastPracticed: Date.now(),
        },
      });
    }
  };

  const exitPracticeMode = () => {
    setPracticeMode(null);
    setPracticeGuesses({});
    setRevealedSteps({});
  };

  if (!mounted) return null;

  const currentProcedure = practiceMode ? PROCEDURES.find((p) => p.id === practiceMode) : null;

  // Practice Mode View
  if (practiceMode && currentProcedure) {
    const procProgress = progress[practiceMode] || { timesPracticed: 0, practiceAccuracy: 0, lastPracticed: null, checkedSteps: [] };

    return (
      <div className="max-w-2xl mx-auto p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              {currentProcedure.icon} {currentProcedure.title}
            </h2>
            <p className="text-xs text-muted-foreground">Practice Mode — Recall each step from memory</p>
          </div>
          <Button variant="outline" size="sm" onClick={exitPracticeMode}>
            {t.common.close}
          </Button>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Brain className="h-4 w-4 text-teal-500" />
          <span>Practiced: {procProgress.timesPracticed}x • Accuracy: {procProgress.practiceAccuracy}%</span>
        </div>

        <div className="space-y-3">
          {currentProcedure.steps.map((step, idx) => {
            const isRevealed = revealedSteps[step.id];
            const guess = practiceGuesses[step.id] || '';
            const colors = importanceColors[step.importance];

            return (
              <Card key={step.id} className={`border ${colors.border} ${colors.bg}`}>
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${colors.badge}`}>
                      {idx + 1}
                    </span>
                    <Badge variant="outline" className={`text-xs ${colors.badge}`}>
                      {step.importance}
                    </Badge>
                  </div>

                  {!isRevealed ? (
                    <div className="space-y-2">
                      <textarea
                        className="w-full p-2 rounded-lg border bg-white dark:bg-gray-900 text-sm resize-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        rows={2}
                        placeholder={`Type step ${idx + 1} from memory...`}
                        value={guess}
                        onChange={(e) => setPracticeGuesses((prev) => ({ ...prev, [step.id]: e.target.value }))}
                      />
                      <Button
                        size="sm"
                        onClick={() => submitPracticeGuess(step.id, guess, step.text)}
                        className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white"
                      >
                        <Eye className="h-3.5 w-3.5 mr-1" />
                        Check Answer
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {guess && (
                        <div className="p-2 rounded-lg bg-white/50 dark:bg-gray-800/50 text-sm">
                          <span className="text-xs text-muted-foreground font-medium">Your answer:</span>
                          <p className="mt-0.5">{guess}</p>
                        </div>
                      )}
                      <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-sm">
                        <span className="text-xs text-emerald-600 font-medium">Correct step:</span>
                        <p className="mt-0.5 text-emerald-700 dark:text-emerald-300">{step.text}</p>
                        {step.notes && (
                          <p className="mt-1 text-xs text-muted-foreground">{step.notes}</p>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Button onClick={exitPracticeMode} className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white">
          {t.procedures.completed}
        </Button>
      </div>
    );
  }

  // Main View
  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 shadow-lg shadow-teal-500/30">
          <ClipboardList className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
          {t.procedures.title}
        </h1>
        <p className="text-muted-foreground text-sm">
          {t.procedures.subtitle}
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-rose-200 dark:bg-rose-800" /> Critical</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-200 dark:bg-amber-800" /> Important</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-teal-200 dark:bg-teal-800" /> Standard</span>
      </div>

      {/* Procedure List */}
      <Accordion type="multiple" className="space-y-2">
        {PROCEDURES.map((proc) => {
          const procProgress = progress[proc.id] || { timesPracticed: 0, practiceAccuracy: 0, lastPracticed: null, checkedSteps: [] };
          const totalSteps = proc.steps.length;
          const checkedCount = procProgress.checkedSteps.length;
          const criticalSteps = proc.steps.filter((s) => s.importance === 'critical').length;
          const checkedCritical = proc.steps.filter((s) => s.importance === 'critical' && procProgress.checkedSteps.includes(s.id)).length;
          const pct = Math.round((checkedCount / totalSteps) * 100);

          return (
            <AccordionItem
              key={proc.id}
              value={proc.id}
              className="border rounded-xl border-teal-200/50 dark:border-teal-800/50 overflow-hidden"
            >
              <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30">
                <div className="flex items-center gap-3 text-left flex-1">
                  <span className="text-2xl">{proc.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm truncate">{proc.title}</span>
                      <Badge variant="outline" className="text-xs flex-shrink-0">{proc.category}</Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>{totalSteps} {t.procedures.steps}</span>
                      <span className="text-rose-500">{criticalSteps} critical</span>
                      {checkedCount > 0 && (
                        <span className="text-emerald-500">{checkedCount}/{totalSteps} done</span>
                      )}
                      {procProgress.timesPracticed > 0 && (
                        <span className="text-teal-500">🎯 {procProgress.practiceAccuracy}%</span>
                      )}
                    </div>
                    {checkedCount > 0 && (
                      <Progress value={pct} className="h-1.5 mt-1.5 w-40" />
                    )}
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 space-y-3">
                {/* Progress summary */}
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">
                    {checkedCount}/{totalSteps} checked • {checkedCritical}/{criticalSteps} critical
                  </span>
                  {procProgress.lastPracticed && (
                    <span className="text-xs text-muted-foreground">
                      • Last practiced: {new Date(procProgress.lastPracticed).toLocaleDateString()}
                    </span>
                  )}
                </div>

                {/* Steps */}
                <div className="space-y-2">
                  {proc.steps.map((step, idx) => {
                    const isChecked = procProgress.checkedSteps.includes(step.id);
                    const colors = importanceColors[step.importance];

                    return (
                      <div
                        key={step.id}
                        className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800'
                            : `${colors.bg} ${colors.border}`
                        }`}
                        onClick={() => toggleCheckStep(proc.id, step.id)}
                      >
                        <button className="flex-shrink-0 mt-0.5">
                          {isChecked ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                          ) : (
                            <div className={`w-5 h-5 rounded-full border-2 ${colors.border}`} />
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold ${colors.text}`}>{idx + 1}.</span>
                            <span className={`text-sm ${isChecked ? 'line-through text-muted-foreground' : ''}`}>
                              {step.text}
                            </span>
                          </div>
                          {step.notes && !isChecked && (
                            <p className="text-xs text-muted-foreground mt-1 ml-5">{step.notes}</p>
                          )}
                        </div>
                        <Badge variant="outline" className={`text-xs flex-shrink-0 ${colors.badge}`}>
                          {step.importance}
                        </Badge>
                      </div>
                    );
                  })}
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => startPracticeMode(proc.id)}
                    className="gap-1 border-teal-300 text-teal-600 hover:bg-teal-50 dark:border-teal-700 dark:text-teal-400"
                  >
                    <Brain className="h-4 w-4" />
                    {t.procedures.practice}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const newProgress = { ...progress };
                      newProgress[proc.id] = { timesPracticed: 0, practiceAccuracy: 0, lastPracticed: null, checkedSteps: [] };
                      updateProgress(newProgress);
                    }}
                    className="text-muted-foreground gap-1"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {t.timer.reset}
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
