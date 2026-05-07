'use client';

import { useState, useCallback, useRef, useSyncExternalStore } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Brain,
  Heart,
  AlertTriangle,
  Wind,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Clock,
  Target,
  ChevronRight,
  Star,
} from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

interface SimChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  nextStepId: string | null; // null = end of simulation
}

interface SimStep {
  id: string;
  stepNumber: number;
  situation: string;
  choices: SimChoice[];
}

interface SimScenario {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  steps: SimStep[];
}

interface SimResult {
  scenarioId: string;
  correctFirstTry: number;
  totalSteps: number;
  retries: number;
  timeTakenSeconds: number;
  completedAt: number;
  decisions: { stepId: string; correct: boolean; retries: number }[];
}

const SCENARIOS: SimScenario[] = [
  {
    id: 'cardiac-arrest',
    title: 'Cardiac Arrest Management',
    description: 'Respond to an unresponsive patient with no pulse. Make critical decisions at each step.',
    icon: '❤️',
    difficulty: 'Hard',
    category: 'Cardiac Emergencies',
    steps: [
      {
        id: 'ca-1',
        stepNumber: 1,
        situation: 'You arrive at the scene and find a 55-year-old male lying unresponsive on the ground. Bystanders say he collapsed suddenly. What is your FIRST action?',
        choices: [
          { id: 'ca-1a', text: 'Check for danger and ensure scene safety', isCorrect: true, feedback: 'Correct! Scene safety is always the first priority. Ensure there are no hazards before approaching the patient.', nextStepId: 'ca-2' },
          { id: 'ca-1b', text: 'Immediately check for a pulse', isCorrect: false, feedback: 'Incorrect. While checking for a pulse is important, scene safety must come first. You cannot help the patient if you become a victim yourself.', nextStepId: 'ca-2' },
          { id: 'ca-1c', text: 'Start chest compressions right away', isCorrect: false, feedback: 'Incorrect. Compressions are critical, but you must first ensure scene safety. Never approach a patient without checking for hazards.', nextStepId: 'ca-2' },
        ],
      },
      {
        id: 'ca-2',
        stepNumber: 2,
        situation: 'Scene is safe. You approach the patient. He is unresponsive, not breathing normally, and you see agonal gasping. What do you do?',
        choices: [
          { id: 'ca-2a', text: 'Tap and shout to check responsiveness, then call for help and retrieve AED', isCorrect: true, feedback: 'Correct! Check responsiveness, activate EMS/get help, and get an AED. Agonal gasps are NOT normal breathing.', nextStepId: 'ca-3' },
          { id: 'ca-2b', text: 'Begin rescue breaths immediately since the patient is gasping', isCorrect: false, feedback: 'Incorrect. Agonal gasping is NOT normal breathing and indicates cardiac arrest. You need to start CPR, not rescue breaths alone.', nextStepId: 'ca-3' },
          { id: 'ca-2c', text: 'Place the patient in recovery position', isCorrect: false, feedback: 'Incorrect. Agonal gasping indicates cardiac arrest, not normal breathing. The patient needs CPR, not recovery position.', nextStepId: 'ca-3' },
        ],
      },
      {
        id: 'ca-3',
        stepNumber: 3,
        situation: 'Help is on the way and an AED is being retrieved. You check for a pulse and breathing simultaneously. No pulse detected and no normal breathing. What is your next action?',
        choices: [
          { id: 'ca-3a', text: 'Begin CPR starting with chest compressions (CAB approach)', isCorrect: true, feedback: 'Correct! For adults, start with compressions (CAB: Compressions, Airway, Breathing). Begin high-quality CPR immediately.', nextStepId: 'ca-4' },
          { id: 'ca-3b', text: 'Open the airway first and give 2 rescue breaths (ABC approach)', isCorrect: false, feedback: 'Incorrect. The current AHA guidelines recommend CAB (Compressions first) for adults. Early compressions are critical for survival.', nextStepId: 'ca-4' },
          { id: 'ca-3c', text: 'Wait for the AED to arrive before doing anything', isCorrect: false, feedback: 'Incorrect. Do NOT delay CPR while waiting for the AED. Start compressions immediately. Every minute without CPR decreases survival by 7-10%.', nextStepId: 'ca-4' },
        ],
      },
      {
        id: 'ca-4',
        stepNumber: 4,
        situation: 'You are performing CPR. Your partner arrives with the AED. What are the correct compression parameters?',
        choices: [
          { id: 'ca-4a', text: 'Rate of 100-120/min, depth of at least 2 inches (5 cm), allow full recoil', isCorrect: true, feedback: 'Correct! High-quality CPR requires: rate 100-120/min, depth ≥2 inches, full chest recoil, minimizing interruptions.', nextStepId: 'ca-5' },
          { id: 'ca-4b', text: 'Rate of 80-100/min, depth of 1-1.5 inches', isCorrect: false, feedback: 'Incorrect. These parameters are too slow and too shallow. The correct rate is 100-120/min with a depth of at least 2 inches.', nextStepId: 'ca-5' },
          { id: 'ca-4c', text: 'Rate of 120-140/min, depth of 3 inches', isCorrect: false, feedback: 'Incorrect. While deeper compressions can be effective, the rate is too fast and depth exceeds recommendations. Rate: 100-120/min, depth: at least 2 inches but not exceeding 2.4 inches.', nextStepId: 'ca-5' },
        ],
      },
      {
        id: 'ca-5',
        stepNumber: 5,
        situation: 'The AED is ready. You apply the pads to the bare chest. The AED begins analyzing and advises: "Shock advised." What do you do?',
        choices: [
          { id: 'ca-5a', text: 'Clear everyone from the patient, then press the shock button', isCorrect: true, feedback: 'Correct! Ensure no one is touching the patient, then deliver the shock. Always clear the patient before shocking.', nextStepId: 'ca-6' },
          { id: 'ca-5b', text: 'Continue CPR while the AED charges, then shock', isCorrect: false, feedback: 'Incorrect. When the AED advises a shock, you must stop CPR and clear the patient before delivering the shock.', nextStepId: 'ca-6' },
          { id: 'ca-5c', text: 'Check for a pulse before delivering the shock', isCorrect: false, feedback: 'Incorrect. If the AED advises a shock, deliver it. Do not check for a pulse — this wastes critical time.', nextStepId: 'ca-6' },
        ],
      },
      {
        id: 'ca-6',
        stepNumber: 6,
        situation: 'Shock delivered. What is your immediate next action?',
        choices: [
          { id: 'ca-6a', text: 'Resume CPR immediately for 2 minutes', isCorrect: true, feedback: 'Correct! After a shock, resume CPR immediately for 2 minutes. Do NOT check for a pulse first — the heart needs time to recover.', nextStepId: 'ca-7' },
          { id: 'ca-6b', text: 'Check for a pulse to see if the shock worked', isCorrect: false, feedback: 'Incorrect. Do NOT check for a pulse immediately after a shock. Resume CPR right away. The AED will re-analyze after 2 minutes of CPR.', nextStepId: 'ca-7' },
          { id: 'ca-6c', text: 'Deliver a second shock immediately', isCorrect: false, feedback: 'Incorrect. After a shock, resume CPR for 2 minutes. The AED will re-analyze after the CPR cycle. Immediate re-shocking is not the protocol.', nextStepId: 'ca-7' },
        ],
      },
      {
        id: 'ca-7',
        stepNumber: 7,
        situation: 'After 2 minutes of CPR, the AED re-analyzes and says "No shock advised." You check for a pulse — there is a palpable pulse. The patient is breathing irregularly. What do you do?',
        choices: [
          { id: 'ca-7a', text: 'Place in recovery position, monitor, and provide high-flow oxygen', isCorrect: true, feedback: 'Excellent! ROSC achieved! Place the patient in recovery position, provide high-flow oxygen, monitor vitals, and prepare for transport.', nextStepId: null },
          { id: 'ca-7b', text: 'Continue CPR for another 2 minutes', isCorrect: false, feedback: 'Incorrect. The patient has a pulse — stop CPR. Continue monitoring and provide supportive care.', nextStepId: null },
          { id: 'ca-7c', text: 'Deliver another shock just in case', isCorrect: false, feedback: 'Incorrect. The AED said "no shock advised" and the patient has a pulse. Do not shock a patient with a pulse.', nextStepId: null },
        ],
      },
    ],
  },
  {
    id: 'trauma-assessment',
    title: 'Trauma Assessment',
    description: 'Assess and manage a trauma patient with multiple injuries. Make decisions based on findings.',
    icon: '🩸',
    difficulty: 'Medium',
    category: 'Trauma',
    steps: [
      {
        id: 'ta-1',
        stepNumber: 1,
        situation: 'You are called to a motor vehicle crash. A 35-year-old male was the driver of a car that hit a tree at moderate speed. He is still in the driver seat. What is your first action?',
        choices: [
          { id: 'ta-1a', text: 'Ensure scene safety — check for hazards (traffic, fire, fluids, structural instability)', isCorrect: true, feedback: 'Correct! Always ensure scene safety first. At an MVC, be aware of traffic, potential fire, fluid spills, and airbag deployment.', nextStepId: 'ta-2' },
          { id: 'ta-1b', text: 'Immediately open the car door and extricate the patient', isCorrect: false, feedback: 'Incorrect. Never approach a crash scene without first ensuring safety. Check for hazards first, then assess the patient.', nextStepId: 'ta-2' },
          { id: 'ta-1c', text: 'Call for helicopter transport immediately', isCorrect: false, feedback: 'Incorrect. You need to assess the patient first before determining the appropriate level of transport. Scene safety comes first.', nextStepId: 'ta-2' },
        ],
      },
      {
        id: 'ta-2',
        stepNumber: 2,
        situation: 'Scene is safe. You approach the patient. He is conscious but appears confused. He complains of severe chest pain and difficulty breathing. You notice the steering wheel is deformed. What do you do first?',
        choices: [
          { id: 'ta-2a', text: 'Manually stabilize the head and neck (spinal precautions)', isCorrect: true, feedback: 'Correct! With mechanism of injury (MVC with deformed steering wheel) and confusion, spinal precautions are essential. Stabilize C-spine immediately.', nextStepId: 'ta-3' },
          { id: 'ta-2b', text: 'Apply a cervical collar immediately', isCorrect: false, feedback: 'Partially correct but not the best first step. Manual stabilization should be done FIRST, then apply a C-collar. The collar alone does not provide adequate initial stabilization.', nextStepId: 'ta-3' },
          { id: 'ta-2c', text: 'Focus on the chest pain and check breath sounds first', isCorrect: false, feedback: 'Incorrect. While chest pain is important, spinal precautions must come first in trauma with this mechanism. Airway with spinal protection is the priority.', nextStepId: 'ta-3' },
        ],
      },
      {
        id: 'ta-3',
        stepNumber: 3,
        situation: 'You are maintaining manual C-spine stabilization. You begin your primary survey (DRABC). The patient is talking but has labored breathing. You notice decreased breath sounds on the left side. What condition should you suspect?',
        choices: [
          { id: 'ta-3a', text: 'Pneumothorax (possible tension pneumothorax)', isCorrect: true, feedback: 'Correct! Decreased breath sounds on one side after chest trauma is the hallmark of pneumothorax. With severe mechanism and labored breathing, tension pneumothorax must be considered.', nextStepId: 'ta-4' },
          { id: 'ta-3b', text: 'Flail chest with pulmonary contusion', isCorrect: false, feedback: 'Possible but less likely with these specific findings. Flail chest would show paradoxical chest wall movement. Decreased unilateral breath sounds point more toward pneumothorax.', nextStepId: 'ta-4' },
          { id: 'ta-3c', text: 'Simple rib fractures', isCorrect: false, feedback: 'While rib fractures may be present, decreased breath sounds indicate a more serious condition — pneumothorax. Simple rib fractures alone would not cause absent breath sounds.', nextStepId: 'ta-4' },
        ],
      },
      {
        id: 'ta-4',
        stepNumber: 4,
        situation: 'You suspect a pneumothorax. The patient is becoming more dyspneic. His blood pressure is dropping (88/60) and you notice JVD and tracheal deviation to the right. What is this clinical picture consistent with?',
        choices: [
          { id: 'ta-4a', text: 'Tension pneumothorax — a life-threatening emergency requiring immediate needle decompression', isCorrect: true, feedback: 'Correct! The classic triad of tension pneumothorax: hypotension, JVD, and tracheal deviation away from the affected side. This is a life-threatening emergency.', nextStepId: 'ta-5' },
          { id: 'ta-4b', text: 'Cardiac tamponade — requires pericardiocentesis', isCorrect: false, feedback: 'Incorrect. While cardiac tamponade can cause hypotension and JVD, it would NOT cause tracheal deviation or decreased breath sounds. These findings are specific for tension pneumothorax.', nextStepId: 'ta-5' },
          { id: 'ta-4c', text: 'Hemothorax — requires chest tube placement', isCorrect: false, feedback: 'Incorrect. Hemothorax would show decreased breath sounds and dullness to percussion, but not typically JVD and tracheal deviation. These signs indicate tension pneumothorax.', nextStepId: 'ta-5' },
        ],
      },
      {
        id: 'ta-5',
        stepNumber: 5,
        situation: 'Tension pneumothorax confirmed. You prepare for needle decompression. What is the correct anatomical location for needle decompression?',
        choices: [
          { id: 'ta-5a', text: '2nd intercostal space, midclavicular line (or 5th intercostal space, midaxillary line)', isCorrect: true, feedback: 'Correct! The two approved sites for needle decompression: 2nd ICS midclavicular line or 5th ICS midaxillary line (lateral approach).', nextStepId: 'ta-6' },
          { id: 'ta-5b', text: '4th intercostal space, parasternal line', isCorrect: false, feedback: 'Incorrect. This is not a standard location for needle decompression and risks injury to the internal mammary artery. Use 2nd ICS MCL or 5th ICS MAL.', nextStepId: 'ta-6' },
          { id: 'ta-5c', text: '7th intercostal space, posterior axillary line', isCorrect: false, feedback: 'Incorrect. This is too low and posterior. The correct locations are 2nd ICS midclavicular line or 5th ICS midaxillary line.', nextStepId: 'ta-6' },
        ],
      },
      {
        id: 'ta-6',
        stepNumber: 6,
        situation: 'Needle decompression is performed successfully — you hear a rush of air. The patient\'s breathing improves. BP rises to 100/70. Now you need to complete the primary survey. The patient has a laceration on his forehead with active bleeding. What is the priority?',
        choices: [
          { id: 'ta-6a', text: 'Control bleeding with direct pressure while maintaining spinal precautions', isCorrect: true, feedback: 'Correct! Control bleeding with direct pressure while continuing spinal precautions. This addresses the "C" (circulation) of the primary survey.', nextStepId: 'ta-7' },
          { id: 'ta-6b', text: 'Suture the laceration immediately', isCorrect: false, feedback: 'Incorrect. Suturing is not an EMS procedure. Control bleeding with direct pressure and pressure dressing. Definitive wound repair is done at the hospital.', nextStepId: 'ta-7' },
          { id: 'ta-6c', text: 'Skip it — it\'s just a forehead laceration and not life-threatening', isCorrect: false, feedback: 'Incorrect. Scalp lacerations can bleed significantly. All active bleeding should be controlled during the primary survey as part of circulation management.', nextStepId: 'ta-7' },
        ],
      },
      {
        id: 'ta-7',
        stepNumber: 7,
        situation: 'Bleeding is controlled. Primary survey is complete with all life threats addressed. The patient is now more alert. What is the next step?',
        choices: [
          { id: 'ta-7a', text: 'Perform a secondary survey (head-to-toe exam) and obtain SAMPLE history', isCorrect: true, feedback: 'Excellent! After the primary survey is complete, move to the secondary survey for a thorough head-to-toe assessment and SAMPLE history.', nextStepId: null },
          { id: 'ta-7b', text: 'Immediately transport without further assessment', isCorrect: false, feedback: 'Incorrect. While rapid transport is important, a secondary survey should be performed (either on scene or en route) to identify other injuries.', nextStepId: null },
          { id: 'ta-7c', text: 'Reassess only the chest and ignore other areas', isCorrect: false, feedback: 'Incorrect. A complete secondary survey is needed to identify all injuries. Focusing only on known problems may miss other serious conditions.', nextStepId: null },
        ],
      },
    ],
  },
  {
    id: 'respiratory-emergency',
    title: 'Respiratory Emergency',
    description: 'Manage a patient in respiratory distress. Make decisions based on airway and breathing status.',
    icon: '🫁',
    difficulty: 'Medium',
    category: 'Medical Emergencies',
    steps: [
      {
        id: 're-1',
        stepNumber: 1,
        situation: 'You are called to a home for a 68-year-old female with difficulty breathing. On arrival, she is sitting upright, leaning forward, using accessory muscles, and speaking in 2-3 word sentences. What is your initial impression?',
        choices: [
          { id: 're-1a', text: 'Severe respiratory distress — this patient is in respiratory emergency and needs immediate intervention', isCorrect: true, feedback: 'Correct! Tripod position, accessory muscle use, and inability to speak in full sentences indicate severe respiratory distress requiring immediate intervention.', nextStepId: 're-2' },
          { id: 're-1b', text: 'Mild shortness of breath — monitor and reassure', isCorrect: false, feedback: 'Incorrect. The signs described (tripod position, accessory muscles, 2-3 word sentences) indicate SEVERE respiratory distress, not mild. Immediate intervention is needed.', nextStepId: 're-2' },
          { id: 're-1c', text: 'Anxiety attack — she just needs to calm down', isCorrect: false, feedback: 'Incorrect. Never dismiss respiratory distress as "just anxiety." The physical signs indicate genuine respiratory compromise that needs treatment.', nextStepId: 're-2' },
        ],
      },
      {
        id: 're-2',
        stepNumber: 2,
        situation: 'You recognize severe respiratory distress. What is your FIRST intervention for this patient?',
        choices: [
          { id: 're-2a', text: 'Assess airway patency and position, then apply high-flow oxygen', isCorrect: true, feedback: 'Correct! First ensure the airway is patent, position the patient optimally (sitting up for respiratory distress), then apply high-flow oxygen via non-rebreather mask.', nextStepId: 're-3' },
          { id: 're-2b', text: 'Intubate the patient immediately', isCorrect: false, feedback: 'Incorrect. Intubation is a last resort. Start with less invasive measures: position, oxygen, and medications. Intubation is reserved for respiratory failure.', nextStepId: 're-3' },
          { id: 're-2c', text: 'Give a bronchodilator before assessing the airway', isCorrect: false, feedback: 'Incorrect. Always assess airway and oxygenation first. A bronchodilator may be needed, but ABCs come first.', nextStepId: 're-3' },
        ],
      },
      {
        id: 're-3',
        stepNumber: 3,
        situation: 'Airway is patent. You apply a non-rebreather mask at 15 L/min. SpO2 reads 84%. You hear diffuse wheezing in all lung fields. The patient has a history of COPD and asthma. What medication should you administer?',
        choices: [
          { id: 're-3a', text: 'Albuterol via nebulizer (bronchodilator for wheezing)', isCorrect: true, feedback: 'Correct! With wheezing and a history of asthma/COPD, a bronchodilator (albuterol) is the first-line medication. It will help open the airways.', nextStepId: 're-4' },
          { id: 're-3b', text: 'Epinephrine IV push immediately', isCorrect: false, feedback: 'Incorrect. IV epinephrine is not the first-line treatment for wheezing in this context. Start with inhaled bronchodilators (albuterol). Epinephrine is for anaphylaxis.', nextStepId: 're-4' },
          { id: 're-3c', text: 'Narcan (naloxone) for possible opioid-induced respiratory depression', isCorrect: false, feedback: 'Incorrect. There is no indication of opioid use. The patient is wheezing with a history of asthma/COPD. The correct treatment is a bronchodilator.', nextStepId: 're-4' },
        ],
      },
      {
        id: 're-4',
        stepNumber: 4,
        situation: 'After albuterol nebulizer, the patient has minimal improvement. SpO2 is now 87%. Wheezing is still present but slightly diminished. What is the next appropriate step?',
        choices: [
          { id: 're-4a', text: 'Continue albuterol (may give continuously) and add ipratropium (Combivent); consider corticosteroids', isCorrect: true, feedback: 'Correct! For refractory wheezing: continue albuterol (continuous if severe), add ipratropium bromide, and administer corticosteroids (methylprednisolone or prednisone).', nextStepId: 're-5' },
          { id: 're-4b', text: 'Stop albuterol since it didn\'t work and try a different medication', isCorrect: false, feedback: 'Incorrect. Albuterol is still indicated — often continuous nebulization is needed for severe bronchospasm. Add ipratropium and steroids rather than stopping albuterol.', nextStepId: 're-5' },
          { id: 're-4c', text: 'Intubate immediately since the SpO2 is still low', isCorrect: false, feedback: 'Incorrect. SpO2 of 87% is concerning but not yet at the point of intubation. Maximize medical therapy first (continuous albuterol + ipratropium + steroids). Intubate only if medical therapy fails.', nextStepId: 're-5' },
        ],
      },
      {
        id: 're-5',
        stepNumber: 5,
        situation: 'You continue albuterol and add ipratropium. After 10 minutes, the patient\'s SpO2 improves to 91%. However, she becomes drowsy and less responsive. Her respiratory rate drops to 8/min. What does this indicate?',
        choices: [
          { id: 're-5a', text: 'Respiratory failure — the patient is fatiguing and losing the drive to breathe', isCorrect: true, feedback: 'Correct! Decreasing responsiveness and respiratory rate in a patient with respiratory distress indicates respiratory failure. The patient is "tiring out" and needs ventilatory support.', nextStepId: 're-6' },
          { id: 're-5b', text: 'The medications are working and she is just relaxing', isCorrect: false, feedback: 'Incorrect. This is a DANGEROUS misconception. Decreasing LOC and respiratory rate in respiratory distress indicates FAILURE, not improvement. The patient needs immediate intervention.', nextStepId: 're-6' },
          { id: 're-5c', text: 'She is having a stroke and needs aspirin', isCorrect: false, feedback: 'Incorrect. In this context, the drowsiness is most likely due to respiratory failure (CO2 retention and hypoxia). This is not a stroke.', nextStepId: 're-6' },
        ],
      },
      {
        id: 're-6',
        stepNumber: 6,
        situation: 'The patient is in respiratory failure with decreasing consciousness and respiratory effort. What is the appropriate intervention?',
        choices: [
          { id: 're-6a', text: 'Begin positive pressure ventilation with a bag-valve mask and prepare for advanced airway management', isCorrect: true, feedback: 'Correct! Respiratory failure requires immediate positive pressure ventilation. Start with BVM ventilation and prepare for advanced airway (supraglottic airway or intubation) if needed.', nextStepId: 're-7' },
          { id: 're-6b', text: 'Give more albuterol and wait to see if she improves', isCorrect: false, feedback: 'Incorrect. The patient is in respiratory failure with decreasing consciousness. More albuterol alone will not fix this. She needs positive pressure ventilation NOW.', nextStepId: 're-7' },
          { id: 're-6c', text: 'Place her supine and elevate her legs', isCorrect: false, feedback: 'Incorrect. Placing a respiratory failure patient supine will worsen her condition. She needs ventilatory support, not positioning changes.', nextStepId: 're-7' },
        ],
      },
      {
        id: 're-7',
        stepNumber: 7,
        situation: 'You are providing BVM ventilation. The patient\'s SpO2 improves to 95% with assisted ventilation. She is being prepared for transport. What is critical to remember during transport?',
        choices: [
          { id: 're-7a', text: 'Continuously monitor airway, breathing, and circulation; reassess every 5 minutes; ensure ventilations are adequate', isCorrect: true, feedback: 'Excellent! Continuous monitoring and reassessment are critical. Monitor SpO2, ETCo2 if available, and vital signs. Ensure ongoing adequate ventilation during transport.', nextStepId: null },
          { id: 're-7b', text: 'Since SpO2 is now 95%, you can stop assisting ventilations', isCorrect: false, feedback: 'Incorrect. The SpO2 is only 95% BECAUSE you are assisting ventilations. If you stop, she will likely desaturate again. Continue assisted ventilation.', nextStepId: null },
          { id: 're-7c', text: 'No further monitoring needed — just drive fast to the hospital', isCorrect: false, feedback: 'Incorrect. Continuous monitoring is essential. Patients can deteriorate rapidly. Reassess every 5 minutes and be prepared to manage changes.', nextStepId: null },
        ],
      },
    ],
  },
  {
    id: 'anaphylaxis-mgmt',
    title: 'Anaphylaxis Management',
    description: 'Manage a patient experiencing a severe allergic reaction. Time-critical decisions matter.',
    icon: '⚠️',
    difficulty: 'Hard',
    category: 'Medical Emergencies',
    steps: [
      {
        id: 'an-1',
        stepNumber: 1,
        situation: 'You arrive at a restaurant where a 28-year-old female has just eaten shellfish. She is visibly distressed, clutching her throat, and has widespread hives on her arms and neck. She says she "can\'t breathe." What is your first action?',
        choices: [
          { id: 'an-1a', text: 'Perform a rapid assessment and determine this is anaphylaxis — prepare epinephrine immediately', isCorrect: true, feedback: 'Correct! The combination of respiratory distress + urticaria (hives) after allergen exposure = anaphylaxis until proven otherwise. Epinephrine is the first-line treatment and must not be delayed.', nextStepId: 'an-2' },
          { id: 'an-1b', text: 'Administer diphenhydramine (Benadryl) first since it is an antihistamine', isCorrect: false, feedback: 'Incorrect. Antihistamines are second-line for anaphylaxis and will NOT reverse life-threatening airway compromise or shock. Epinephrine is the ONLY first-line treatment for anaphylaxis.', nextStepId: 'an-2' },
          { id: 'an-1c', text: 'Give her water and have her lie flat', isCorrect: false, feedback: 'Incorrect. While positioning is important, this patient needs epinephrine immediately. Delaying treatment for anaphylaxis can be fatal.', nextStepId: 'an-2' },
        ],
      },
      {
        id: 'an-2',
        stepNumber: 2,
        situation: 'You recognize anaphylaxis. What is the correct dose and route for epinephrine in this adult patient?',
        choices: [
          { id: 'an-2a', text: '0.3-0.5 mg (1:1000) IM in the anterolateral thigh', isCorrect: true, feedback: 'Correct! Epinephrine 0.3-0.5 mg of 1:1000 (1 mg/mL) concentration given IM in the anterolateral thigh (vastus lateralis) is the standard for anaphylaxis. IM injection provides faster absorption than subcutaneous.', nextStepId: 'an-3' },
          { id: 'an-2b', text: '1 mg (1:10,000) IV push', isCorrect: false, feedback: 'Incorrect. IV epinephrine at 1:10,000 concentration is reserved for cardiac arrest, not anaphylaxis. For anaphylaxis with a pulse, use IM epinephrine at 1:1000 concentration.', nextStepId: 'an-3' },
          { id: 'an-2c', text: '0.1 mg subcutaneous in the deltoid', isCorrect: false, feedback: 'Incorrect. The dose is too low (0.1 mg), the route (subcutaneous) provides slower absorption than IM, and the deltoid muscle provides less reliable absorption than the thigh for emergency epinephrine.', nextStepId: 'an-3' },
        ],
      },
      {
        id: 'an-3',
        stepNumber: 3,
        situation: 'Epinephrine has been administered IM. What additional interventions should be performed immediately?',
        choices: [
          { id: 'an-3a', text: 'High-flow oxygen, position the patient supine with legs elevated (unless respiratory distress), establish IV access', isCorrect: true, feedback: 'Correct! After epinephrine: provide high-flow oxygen, position supine with elevated legs (Trendelenburg for shock) unless the patient has respiratory distress (sit them up), and establish IV access for fluid resuscitation.', nextStepId: 'an-4' },
          { id: 'an-3b', text: 'Wait 15 minutes to see if the epinephrine works before doing anything else', isCorrect: false, feedback: 'Incorrect. Do not wait. While epinephrine starts working within minutes, additional supportive care (oxygen, IV access, positioning) should be initiated immediately. Anaphylaxis can progress rapidly.', nextStepId: 'an-4' },
          { id: 'an-3c', text: 'Give corticosteroids first, then oxygen', isCorrect: false, feedback: 'Incorrect. Corticosteroids are important but NOT the immediate next step. Oxygen, positioning, and IV access take priority. Steroids prevent biphasic reactions but take hours to work.', nextStepId: 'an-4' },
        ],
      },
      {
        id: 'an-4',
        stepNumber: 4,
        situation: 'After 5 minutes, the patient\'s breathing has slightly improved but she is still wheezing, has tongue swelling, and her blood pressure is 82/50 mmHg. What should you do?',
        choices: [
          { id: 'an-4a', text: 'Repeat epinephrine IM dose and start IV fluid bolus (normal saline)', isCorrect: true, feedback: 'Correct! Persistent symptoms + hypotension after initial epinephrine = repeat the epinephrine dose (can repeat every 5-15 min). Hypotension requires IV fluid resuscitation (1-2 L NS bolus in adults).', nextStepId: 'an-5' },
          { id: 'an-4b', text: 'Give albuterol nebulizer only', isCorrect: false, feedback: 'Incorrect. While albuterol can help with bronchospasm, the patient has hypotension and tongue swelling indicating ongoing anaphylaxis. Repeat epinephrine is the priority, plus IV fluids for shock.', nextStepId: 'an-5' },
          { id: 'an-4c', text: 'Administer a vasopressor drip', isCorrect: false, feedback: 'Incorrect. Vasopressor drips are not the first-line for anaphylaxis-induced hypotension. Repeat epinephrine IM and IV fluid bolus are the correct initial approach. Vasopressors are reserved for refractory shock.', nextStepId: 'an-5' },
        ],
      },
      {
        id: 'an-5',
        stepNumber: 5,
        situation: 'After the second epinephrine dose and 1 L of normal saline, her BP improves to 96/64. Wheezing has diminished. Her tongue swelling persists but is not worsening. What medications should now be considered as adjuncts?',
        choices: [
          { id: 'an-5a', text: 'Diphenhydramine (Benadryl) IV, methylprednisolone IV, and albuterol nebulizer for residual wheezing', isCorrect: true, feedback: 'Correct! After epinephrine and fluids stabilize the patient, add: H1 blocker (diphenhydramine), corticosteroids (methylprednisolone to prevent biphasic reaction), and bronchodilator for residual bronchospasm.', nextStepId: 'an-6' },
          { id: 'an-5b', text: 'No additional medications needed — the epinephrine worked', isCorrect: false, feedback: 'Incorrect. Adjunct medications are important: antihistamines for ongoing symptoms, corticosteroids to prevent biphasic reactions (which can occur 4-12 hours later), and bronchodilators for residual wheezing.', nextStepId: 'an-6' },
          { id: 'an-5c', text: 'Only give diphenhydramine — steroids are not needed', isCorrect: false, feedback: 'Incorrect. Both antihistamines AND corticosteroids are recommended adjuncts. Corticosteroids are specifically important for preventing biphasic anaphylactic reactions, which can be fatal.', nextStepId: 'an-6' },
        ],
      },
      {
        id: 'an-6',
        stepNumber: 6,
        situation: 'The patient is improving with treatment. During transport preparation, what critical education should be provided and what is the most important monitoring consideration?',
        choices: [
          { id: 'an-6a', text: 'Monitor for biphasic reaction (can recur 4-12 hours later), advise about EpiPen prescription, and ensure 4-6 hour observation period at hospital', isCorrect: true, feedback: 'Excellent! Biphasic reactions occur in up to 20% of anaphylaxis cases and can be fatal. Patients must be observed for 4-6 hours minimum. Prescribe an EpiPen for future use. This is a comprehensive approach.', nextStepId: null },
          { id: 'an-6b', text: 'Tell the patient she is fine now and can go home', isCorrect: false, feedback: 'Incorrect. Patients with anaphylaxis must be observed for biphasic reactions (4-6 hours minimum). Discharging too early can be fatal if the reaction recurs.', nextStepId: null },
          { id: 'an-6c', text: 'Only monitor SpO2 — no other follow-up needed', isCorrect: false, feedback: 'Incorrect. While SpO2 monitoring is important, the critical concern is biphasic reaction monitoring (4-6 hours observation), EpiPen prescription, and allergist referral.', nextStepId: null },
        ],
      },
    ],
  },
  {
    id: 'pediatric-emergency',
    title: 'Pediatric Emergency',
    description: 'Manage a pediatric patient with a febrile seizure. Pediatric assessment and dosing require special care.',
    icon: '👶',
    difficulty: 'Medium',
    category: 'Pediatrics',
    steps: [
      {
        id: 'pe-1',
        stepNumber: 1,
        situation: 'You are called to a home where a 3-year-old child is actively seizing. The mother says the child had a fever of 39.5°C (103°F) and then started shaking uncontrollably about 2 minutes ago. What is your first action?',
        choices: [
          { id: 'pe-1a', text: 'Ensure scene safety, place the child on a flat surface in a safe position, and protect from injury — do NOT restrain', isCorrect: true, feedback: 'Correct! During an active seizure: protect the child from injury, place on a flat safe surface, position on side if possible to maintain airway, and NEVER restrain or place anything in the mouth.', nextStepId: 'pe-2' },
          { id: 'pe-1b', text: 'Place a spoon or bite block in the child\'s mouth to prevent tongue biting', isCorrect: false, feedback: 'Incorrect. NEVER place anything in the mouth of a seizing patient. This is a dangerous myth that can cause airway obstruction, dental injury, or aspiration. The tongue cannot be "swallowed."', nextStepId: 'pe-2' },
          { id: 'pe-1c', text: 'Restrain the child to stop the seizure movements', isCorrect: false, feedback: 'Incorrect. NEVER restrain a seizing patient. Restraint can cause fractures, muscle injury, and does not stop the seizure. Protect from injury and let the seizure run its course.', nextStepId: 'pe-2' },
        ],
      },
      {
        id: 'pe-2',
        stepNumber: 2,
        situation: 'The seizure has stopped after about 3 minutes total. The child is now postictal — sleepy, not fully responsive. Skin is hot to touch. What is your assessment?',
        choices: [
          { id: 'pe-2a', text: 'Febrile seizure — common in children 6 months to 5 years with fever, typically benign, but must rule out meningitis and other causes', isCorrect: true, feedback: 'Correct! Febrile seizures are the most common seizure type in children 6 months to 5 years, triggered by rapid rise in fever. They are typically benign but require evaluation to rule out serious causes like meningitis.', nextStepId: 'pe-3' },
          { id: 'pe-2b', text: 'Epilepsy — the child likely has a chronic seizure disorder', isCorrect: false, feedback: 'Incorrect. While epilepsy is a possibility, the association with high fever makes febrile seizure more likely. A first febrile seizure does NOT mean epilepsy. Further evaluation is needed.', nextStepId: 'pe-3' },
          { id: 'pe-2c', text: 'Meningitis — this is definitely meningitis and needs antibiotics immediately', isCorrect: false, feedback: 'Incorrect. While meningitis must be considered and ruled out, not every febrile seizure is meningitis. Febrile seizures are common and usually benign. However, meningitis screening is essential.', nextStepId: 'pe-3' },
        ],
      },
      {
        id: 'pe-3',
        stepNumber: 3,
        situation: 'You need to assess the child further using the Pediatric Assessment Triangle (PAT). What three components does the PAT evaluate?',
        choices: [
          { id: 'pe-3a', text: 'Appearance (tone, interactiveness, consolability), Work of Breathing, Circulation to Skin', isCorrect: true, feedback: 'Correct! The Pediatric Assessment Triangle evaluates: Appearance (A — muscle tone, interactiveness, consolability, look/gaze, speech/cry), Work of Breathing (W — abnormal positioning, retractions, audible sounds), and Circulation to Skin (C — pallor, mottling, cyanosis). This is done from across the room before touching the child.', nextStepId: 'pe-4' },
          { id: 'pe-3b', text: 'Airway, Breathing, Circulation', isCorrect: false, feedback: 'Incorrect. ABC is the primary survey approach, not the Pediatric Assessment Triangle. The PAT specifically evaluates Appearance, Work of Breathing, and Circulation to Skin — assessed visually before hands-on evaluation.', nextStepId: 'pe-4' },
          { id: 'pe-3c', text: 'Heart rate, Blood pressure, Temperature', isCorrect: false, feedback: 'Incorrect. These are vital signs, not the PAT. The Pediatric Assessment Triangle is a visual assessment of Appearance, Work of Breathing, and Circulation to Skin — performed before touching the child.', nextStepId: 'pe-4' },
        ],
      },
      {
        id: 'pe-4',
        stepNumber: 4,
        situation: 'The child is now more alert but still lethargic. You need to check vital signs. The child weighs approximately 15 kg. What is the normal respiratory rate for this age group?',
        choices: [
          { id: 'pe-4a', text: '20-30 breaths per minute', isCorrect: true, feedback: 'Correct! Normal respiratory rate for a 3-year-old (preschool age) is 20-30 breaths per minute. For reference: infants = 30-60, toddlers = 24-40, preschool = 20-30, school-age = 18-25, adolescents = 12-20.', nextStepId: 'pe-5' },
          { id: 'pe-4b', text: '12-20 breaths per minute', isCorrect: false, feedback: 'Incorrect. 12-20 is the normal adult respiratory rate. Children breathe faster. For a 3-year-old, the normal range is 20-30 breaths per minute.', nextStepId: 'pe-5' },
          { id: 'pe-4c', text: '40-60 breaths per minute', isCorrect: false, feedback: 'Incorrect. 40-60 is the normal range for infants (0-1 year). For a 3-year-old, the normal respiratory rate is 20-30 breaths per minute.', nextStepId: 'pe-5' },
        ],
      },
      {
        id: 'pe-5',
        stepNumber: 5,
        situation: 'The child\'s temperature is 39.8°C (103.6°F). You need to provide fever management. For this 15 kg child, what is the appropriate dose of acetaminophen (Tylenol)?',
        choices: [
          { id: 'pe-5a', text: '10-15 mg/kg = 150-225 mg orally (dose based on weight, not age)', isCorrect: true, feedback: 'Correct! Pediatric medication dosing is ALWAYS based on weight, not age. For acetaminophen: 10-15 mg/kg/dose. For a 15 kg child: 150-225 mg per dose. Maximum 75 mg/kg/day or 5 doses in 24 hours.', nextStepId: 'pe-6' },
          { id: 'pe-5b', text: '500 mg — same as adult dose', isCorrect: false, feedback: 'Incorrect. Children are NOT small adults. Pediatric dosing must be weight-based. A 500 mg dose would be 33 mg/kg — more than double the recommended dose for this child, risking hepatotoxicity.', nextStepId: 'pe-6' },
          { id: 'pe-5c', text: 'Use aspirin instead for fever in children', isCorrect: false, feedback: 'Incorrect. NEVER give aspirin to children with viral illnesses due to the risk of Reye syndrome (potentially fatal liver and brain damage). Use acetaminophen or ibuprofen instead.', nextStepId: 'pe-6' },
        ],
      },
      {
        id: 'pe-6',
        stepNumber: 6,
        situation: 'During your assessment, you notice the child has a stiff neck (nuchal rigidity), a petechial rash on the trunk, and is increasingly irritable. What should you suspect now?',
        choices: [
          { id: 'pe-6a', text: 'Meningitis — these are red flag signs requiring immediate transport and notification of receiving facility', isCorrect: true, feedback: 'Correct! Nuchal rigidity (stiff neck), petechial rash, and altered mental status in a febrile child are classic signs of meningitis. This is a medical emergency requiring immediate transport and antibiotic administration.', nextStepId: 'pe-7' },
          { id: 'pe-6b', text: 'Simple febrile seizure — no further concern needed', isCorrect: false, feedback: 'Incorrect. A simple febrile seizure does NOT cause nuchal rigidity or petechial rash. These are red flag signs of meningitis, which is a life-threatening emergency.', nextStepId: 'pe-7' },
          { id: 'pe-6c', text: 'Viral rash — benign and self-limiting', isCorrect: false, feedback: 'Incorrect. Petechial rash (non-blanching pinpoint spots) with fever and neck stiffness is NOT a simple viral rash. This is meningococcal disease until proven otherwise — a medical emergency.', nextStepId: 'pe-7' },
        ],
      },
      {
        id: 'pe-7',
        stepNumber: 7,
        situation: 'You suspect meningitis. What is the appropriate prehospital management during transport?',
        choices: [
          { id: 'pe-7a', text: 'Rapid transport with lights and siren, maintain airway, fever management, IV access for fluids, notify receiving hospital for antibiotic preparation, maintain isolation precautions', isCorrect: true, feedback: 'Excellent! Meningitis requires: rapid transport, airway management, fever control, IV access, early notification of the hospital (so antibiotics can be prepared), and droplet isolation precautions (meningococcal meningitis is contagious).', nextStepId: null },
          { id: 'pe-7b', text: 'Slow transport — meningitis is not that urgent', isCorrect: false, feedback: 'Incorrect. Bacterial meningitis is a time-critical emergency. Every hour of delayed antibiotic treatment increases mortality. Rapid transport and hospital notification are essential.', nextStepId: null },
          { id: 'pe-7c', text: 'Perform a lumbar puncture in the field to confirm meningitis', isCorrect: false, feedback: 'Incorrect. Lumbar puncture is a hospital procedure, not a prehospital intervention. Focus on rapid transport, airway management, and hospital notification.', nextStepId: null },
        ],
      },
    ],
  },
  {
    id: 'obstetric-emergency',
    title: 'Obstetric Emergency',
    description: 'Manage an imminent delivery in the field. Handle complications and make time-critical decisions.',
    icon: '🤰',
    difficulty: 'Hard',
    category: 'Obstetric Emergencies',
    steps: [
      {
        id: 'ob-1',
        stepNumber: 1,
        situation: 'You are called to a 32-year-old female, 39 weeks pregnant, reporting severe abdominal pain and a strong urge to push. She says contractions are 2 minutes apart and lasting 60 seconds. Crowning is visible on examination. What is your immediate action?',
        choices: [
          { id: 'ob-1a', text: 'Prepare for imminent delivery — position the mother, gather delivery supplies, and provide reassurance', isCorrect: true, feedback: 'Correct! With crowning visible and strong urge to push, delivery is imminent. Position the mother (supine with knees flexed or left lateral), prepare a clean delivery kit, and provide reassurance and coaching.', nextStepId: 'ob-2' },
          { id: 'ob-1b', text: 'Try to delay delivery until arriving at the hospital', isCorrect: false, feedback: 'Incorrect. You cannot delay an imminent delivery when crowning is present. Trying to hold the baby in can cause serious injury to both mother and baby. Prepare for field delivery.', nextStepId: 'ob-2' },
          { id: 'ob-1c', text: 'Place the mother in a wheelchair and rush to the ambulance', isCorrect: false, feedback: 'Incorrect. With crowning visible, the baby is about to be born. Moving the mother now risks complications and delivery in an uncontrolled environment. Prepare for delivery on scene.', nextStepId: 'ob-2' },
        ],
      },
      {
        id: 'ob-2',
        stepNumber: 2,
        situation: 'The baby\'s head is delivering. As the head emerges, you notice the umbilical cord is wrapped around the baby\'s neck (nuchal cord). What is the correct management?',
        choices: [
          { id: 'ob-2a', text: 'Attempt to gently slip the cord over the baby\'s head; if too tight, clamp and cut the cord', isCorrect: true, feedback: 'Correct! For a nuchal cord: first attempt to slip it over the head. If it is too tight to reduce, clamp the cord in two places and cut between the clamps. This must be done quickly to prevent cord compression.', nextStepId: 'ob-3' },
          { id: 'ob-2b', text: 'Pull the baby out quickly to relieve the cord compression', isCorrect: false, feedback: 'Incorrect. NEVER pull or apply traction to deliver the baby. This can cause brachial plexus injury, cervical spine injury, or shoulder dystocia. Gently manage the cord and allow controlled delivery.', nextStepId: 'ob-3' },
          { id: 'ob-2c', text: 'Push the baby\'s head back in until the cord can be removed', isCorrect: false, feedback: 'Incorrect. NEVER push a delivering baby back in. This can cause serious injury and infection. Manage the nuchal cord by slipping it over the head or clamping and cutting if too tight.', nextStepId: 'ob-3' },
        ],
      },
      {
        id: 'ob-3',
        stepNumber: 3,
        situation: 'The head is delivered and the nuchal cord is reduced. You suction the baby\'s mouth and nose. Now you need to deliver the shoulders. What is the correct technique?',
        choices: [
          { id: 'ob-3a', text: 'Gentle downward traction to deliver the anterior (top) shoulder, then gentle upward traction to deliver the posterior shoulder', isCorrect: true, feedback: 'Correct! After the head delivers: gentle downward traction delivers the anterior shoulder (under the symphysis pubis), then gentle upward traction delivers the posterior shoulder. Never apply forceful traction.', nextStepId: 'ob-4' },
          { id: 'ob-3b', text: 'Pull both shoulders at once with moderate force', isCorrect: false, feedback: 'Incorrect. Never apply forceful or simultaneous traction. This can cause shoulder dystocia, brachial plexus injury, or clavicle fracture. Use gentle, controlled directional traction.', nextStepId: 'ob-4' },
          { id: 'ob-3c', text: 'Have the mother stand up to use gravity for shoulder delivery', isCorrect: false, feedback: 'Incorrect. The mother should remain positioned for delivery. Gravity-assisted positions may be helpful but standing is not the standard approach. Gentle directional traction is the correct technique.', nextStepId: 'ob-4' },
        ],
      },
      {
        id: 'ob-4',
        stepNumber: 4,
        situation: 'The anterior shoulder delivers, but the posterior shoulder is stuck — it does not deliver with gentle traction. The baby is still partially delivered. What condition should you suspect?',
        choices: [
          { id: 'ob-4a', text: 'Shoulder dystocia — requires specific maneuvers (McRoberts, suprapubic pressure) to resolve', isCorrect: true, feedback: 'Correct! Shoulder dystocia occurs when the anterior shoulder impacts behind the symphysis pubis or the posterior shoulder impacts on the sacral promontory. It is an emergency requiring specific maneuvers to resolve.', nextStepId: 'ob-5' },
          { id: 'ob-4b', text: 'Normal delivery — just wait and the shoulder will come', isCorrect: false, feedback: 'Incorrect. A shoulder that does not deliver with gentle traction is dystocia — this is an emergency. The umbilical cord may be compressed, and the baby cannot breathe until fully delivered. Do not just wait.', nextStepId: 'ob-5' },
          { id: 'ob-4c', text: 'Breech presentation — the baby is backwards', isCorrect: false, feedback: 'Incorrect. The head already delivered anterior-first, so this is a vertex (cephalic) presentation, not breech. The stuck shoulder is shoulder dystocia, not a malpresentation.', nextStepId: 'ob-5' },
        ],
      },
      {
        id: 'ob-5',
        stepNumber: 5,
        situation: 'Shoulder dystocia is confirmed. What is the FIRST maneuver you should try?',
        choices: [
          { id: 'ob-5a', text: 'McRoberts maneuver — hyperflex the mother\'s thighs onto her abdomen to rotate the pelvis and increase the pelvic diameter', isCorrect: true, feedback: 'Correct! The McRoberts maneuver is the first-line treatment for shoulder dystocia. Hyperflexing the thighs onto the abdomen flattens the sacral promontory and increases the anterior-posterior diameter of the pelvis, often resolving the impaction.', nextStepId: 'ob-6' },
          { id: 'ob-5b', text: 'Apply strong fundal pressure to push the baby out', isCorrect: false, feedback: 'Incorrect. NEVER apply fundal pressure in shoulder dystocia — this can worsen the impaction and cause uterine rupture or fetal injury. Apply SUPRAPUBIC pressure (not fundal) if needed.', nextStepId: 'ob-6' },
          { id: 'ob-5c', text: 'Pull harder on the baby\'s head and neck', isCorrect: false, feedback: 'Incorrect. NEVER apply excessive traction on the baby\'s head. This can cause brachial plexus injury (Erb\'s palsy), cervical spine injury, or clavicle fracture. Use maneuver-based techniques, not force.', nextStepId: 'ob-6' },
        ],
      },
      {
        id: 'ob-6',
        stepNumber: 6,
        situation: 'After the McRoberts maneuver and suprapubic pressure, the posterior shoulder delivers. The rest of the baby delivers quickly. The baby is crying vigorously, has good tone, and is pink. What APGAR component are you assessing?',
        choices: [
          { id: 'ob-6a', text: 'APGAR score: Appearance (pink), Pulse (crying = HR >100), Grimace (vigorous cry = reflex irritability), Activity (good tone), Respiration (crying = good breathing) — estimating 8-10', isCorrect: true, feedback: 'Correct! APGAR: A=Appearance (pink = 2), P=Pulse (>100 = 2), G=Grimace (vigorous cry = 2), A=Activity (good tone = 2), R=Respiration (crying = 2). Score at 1 and 5 minutes. This baby scores 9-10.', nextStepId: 'ob-7' },
          { id: 'ob-6b', text: 'APGAR is only done at 10 minutes after birth', isCorrect: false, feedback: 'Incorrect. APGAR is assessed at 1 minute and 5 minutes after birth (and sometimes at 10 minutes if the score is low). Immediate assessment and intervention if needed is critical.', nextStepId: 'ob-7' },
          { id: 'ob-6c', text: 'APGAR score is only about breathing', isCorrect: false, feedback: 'Incorrect. APGAR assesses 5 components: Appearance (skin color), Pulse (heart rate), Grimace (reflex irritability), Activity (muscle tone), and Respiration (breathing effort). Each scored 0-2 for a total of 0-10.', nextStepId: 'ob-7' },
        ],
      },
      {
        id: 'ob-7',
        stepNumber: 7,
        situation: 'The baby is doing well. Now you must manage the third stage of labor — placental delivery. What is the correct approach?',
        choices: [
          { id: 'ob-7a', text: 'Wait for signs of placental separation (gush of blood, cord lengthening, uterus becomes firm), then apply gentle cord traction with counter-pressure on the uterus', isCorrect: true, feedback: 'Excellent! Signs of placental separation: sudden gush of blood, cord appears to lengthen, uterus becomes firm and rises. Then apply gentle cord traction with one hand while providing counter-pressure (suprapubic) with the other. Never force placental delivery.', nextStepId: null },
          { id: 'ob-7b', text: 'Pull firmly on the cord immediately to deliver the placenta quickly', isCorrect: false, feedback: 'Incorrect. NEVER apply forceful cord traction before placental separation — this can cause uterine inversion (a life-threatening emergency). Wait for signs of separation first.', nextStepId: null },
          { id: 'ob-7c', text: 'The placenta does not need to deliver — it will absorb back into the body', isCorrect: false, feedback: 'Incorrect. The placenta MUST deliver. Retained placenta causes life-threatening hemorrhage and infection. It typically delivers within 5-30 minutes after birth. If not delivered within 30 minutes, it is a medical emergency.', nextStepId: null },
        ],
      },
    ],
  },
];

const RESULTS_KEY = 'ems-procedure-sim-results';

function loadResults(): SimResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(RESULTS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveResults(results: SimResult[]) {
  try {
    localStorage.setItem(RESULTS_KEY, JSON.stringify(results.slice(0, 50)));
  } catch {
    // ignore
  }
}

const emptySubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

type SimScreen = 'selection' | 'simulation' | 'completion';

export function ProcedureSimulation() {
  const { t } = useTranslation();
  const mounted = useMounted();

  const [screen, setScreen] = useState<SimScreen>('selection');
  const [selectedScenario, setSelectedScenario] = useState<SimScenario | null>(null);
  const [currentStepId, setCurrentStepId] = useState<string>('');
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrectChoice, setIsCorrectChoice] = useState(false);
  const [correctFirstTry, setCorrectFirstTry] = useState(0);
  const [retries, setRetries] = useState(0);
  const [stepRetries, setStepRetries] = useState<Record<string, number>>({});
  const [decisions, setDecisions] = useState<{ stepId: string; correct: boolean; retries: number }[]>([]);
  const [startTime, setStartTime] = useState(0);
  const [pastResults, setPastResults] = useState<SimResult[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadResults();
  });

  const startScenario = useCallback((scenario: SimScenario) => {
    setSelectedScenario(scenario);
    setCurrentStepId(scenario.steps[0].id);
    setSelectedChoiceId(null);
    setShowFeedback(false);
    setIsCorrectChoice(false);
    setCorrectFirstTry(0);
    setRetries(0);
    setStepRetries({});
    setDecisions([]);
    setStartTime(Date.now());
    setScreen('simulation');
  }, []);

  const handleChoiceSelect = useCallback((choice: SimChoice) => {
    if (showFeedback) return;

    setSelectedChoiceId(choice.id);
    setShowFeedback(true);
    setIsCorrectChoice(choice.isCorrect);

    if (choice.isCorrect) {
      const currentStep = selectedScenario?.steps.find((s) => s.id === currentStepId);
      const stepRetryCount = stepRetries[currentStepId] || 0;

      if (stepRetryCount === 0) {
        setCorrectFirstTry((prev) => prev + 1);
      }

      setDecisions((prev) => [
        ...prev,
        { stepId: currentStepId, correct: true, retries: stepRetryCount },
      ]);
    }
  }, [showFeedback, selectedScenario, currentStepId, stepRetries]);

  const handleNextStep = useCallback(() => {
    if (!selectedScenario) return;

    const currentStep = selectedScenario.steps.find((s) => s.id === currentStepId);
    if (!currentStep) return;

    const correctChoice = currentStep.choices.find((c) => c.isCorrect);
    if (!correctChoice || !correctChoice.nextStepId) {
      // End of simulation
      const result: SimResult = {
        scenarioId: selectedScenario.id,
        correctFirstTry,
        totalSteps: selectedScenario.steps.length,
        retries,
        timeTakenSeconds: Math.round((Date.now() - startTime) / 1000),
        completedAt: Date.now(),
        decisions,
      };
      const newResults = [result, ...pastResults].slice(0, 50);
      setPastResults(newResults);
      saveResults(newResults);
      setScreen('completion');
      return;
    }

    setCurrentStepId(correctChoice.nextStepId);
    setSelectedChoiceId(null);
    setShowFeedback(false);
    setIsCorrectChoice(false);
  }, [selectedScenario, currentStepId, correctFirstTry, retries, startTime, decisions, pastResults]);

  const handleRetry = useCallback(() => {
    setStepRetries((prev) => ({
      ...prev,
      [currentStepId]: (prev[currentStepId] || 0) + 1,
    }));
    setRetries((prev) => prev + 1);
    setSelectedChoiceId(null);
    setShowFeedback(false);
    setIsCorrectChoice(false);
  }, [currentStepId]);

  const handleBackToSelection = useCallback(() => {
    setScreen('selection');
    setSelectedScenario(null);
  }, []);

  if (!mounted) return null;

  // Selection Screen
  if (screen === 'selection') {
    return (
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 shadow-lg shadow-teal-500/30">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-700 bg-clip-text text-transparent">
            {t.simulation.title}
          </h1>
          <p className="text-muted-foreground text-sm">
            {t.simulation.subtitle}
          </p>
        </div>

        {/* Scenario Cards */}
        <div className="space-y-3">
          {SCENARIOS.map((scenario) => {
            const scenarioResults = pastResults.filter((r) => r.scenarioId === scenario.id);
            const bestScore = scenarioResults.length > 0
              ? Math.max(...scenarioResults.map((r) => Math.round((r.correctFirstTry / r.totalSteps) * 100)))
              : null;

            return (
              <Card
                key={scenario.id}
                className="border-teal-200/50 dark:border-teal-800/50 ems-card-hover-lift cursor-pointer"
                onClick={() => startScenario(scenario)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 text-2xl flex-shrink-0">
                      {scenario.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-sm">{scenario.title}</h3>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            scenario.difficulty === 'Hard'
                              ? 'border-rose-300 text-rose-600 dark:border-rose-700 dark:text-rose-400'
                              : scenario.difficulty === 'Medium'
                              ? 'border-amber-300 text-amber-600 dark:border-amber-700 dark:text-amber-400'
                              : 'border-green-300 text-green-600 dark:border-green-700 dark:text-green-400'
                          }`}
                        >
                          {scenario.difficulty}
                        </Badge>
                        <Badge variant="outline" className="text-xs">{scenario.category}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{scenario.description}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span>{scenario.steps.length} decision points</span>
                        {bestScore !== null && (
                          <span className="text-emerald-600 dark:text-emerald-400">Best: {bestScore}%</span>
                        )}
                        {scenarioResults.length > 0 && (
                          <span>Completed {scenarioResults.length}x</span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground/40 flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // Simulation Screen
  if (screen === 'simulation' && selectedScenario) {
    const currentStep = selectedScenario.steps.find((s) => s.id === currentStepId);
    if (!currentStep) return null;

    const stepIndex = selectedScenario.steps.findIndex((s) => s.id === currentStepId);
    const progressPercent = Math.round(((stepIndex) / selectedScenario.steps.length) * 100);
    const currentStepRetries = stepRetries[currentStepId] || 0;

    return (
      <div className="max-w-2xl mx-auto p-4 space-y-5">
        {/* Progress Bar & Step Tracker */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToSelection}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← {t.common.back}
            </button>
            <Badge variant="outline" className="text-xs">
              {selectedScenario.icon} {selectedScenario.title}
            </Badge>
          </div>

          {/* Step dots */}
          <div className="flex items-center gap-1 justify-center">
            {selectedScenario.steps.map((step, i) => {
              const stepDecision = decisions.find((d) => d.stepId === step.id);
              const isCurrent = step.id === currentStepId;
              const isCompleted = !!stepDecision;
              const isFuture = !isCurrent && !isCompleted;

              return (
                <div
                  key={step.id}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-8 bg-gradient-to-r from-teal-500 to-emerald-500 shadow-sm shadow-teal-500/30'
                      : isCompleted
                      ? 'w-2.5 bg-emerald-500'
                      : 'w-2.5 bg-muted-foreground/20'
                  }`}
                  title={`Step ${i + 1}`}
                />
              );
            })}
          </div>

          <Progress value={progressPercent} className="h-2" />
          <div className="text-center text-xs text-muted-foreground">
            Step {stepIndex + 1} of {selectedScenario.steps.length}
          </div>
        </div>

        {/* Situation Card */}
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 flex-shrink-0">
                <span className="text-xl font-bold text-teal-700 dark:text-teal-400">{currentStep.stepNumber}</span>
              </div>
              <p className="text-sm leading-relaxed">{currentStep.situation}</p>
            </div>
          </CardContent>
        </Card>

        {/* Choices */}
        <div className="space-y-2">
          {currentStep.choices.map((choice) => {
            const isSelected = selectedChoiceId === choice.id;
            const showCorrect = showFeedback && isSelected && choice.isCorrect;
            const showWrong = showFeedback && isSelected && !choice.isCorrect;

            return (
              <Card
                key={choice.id}
                className={`border transition-all duration-200 cursor-pointer ems-glow-hover ${
                  showCorrect
                    ? 'border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 shadow-md shadow-emerald-500/10'
                    : showWrong
                    ? 'border-rose-400 dark:border-rose-600 bg-rose-50 dark:bg-rose-900/20 shadow-md shadow-rose-500/10'
                    : 'border-muted-foreground/20 hover:border-teal-300 dark:hover:border-teal-700'
                }`}
                onClick={() => !showFeedback && handleChoiceSelect(choice)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    {showCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    ) : showWrong ? (
                      <XCircle className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        showCorrect ? 'text-emerald-700 dark:text-emerald-400' :
                        showWrong ? 'text-rose-700 dark:text-rose-400' : ''
                      }`}>
                        {choice.text}
                      </p>
                    </div>
                  </div>

                  {/* Feedback */}
                  {(showCorrect || showWrong) && isSelected && (
                    <div className={`mt-3 p-3 rounded-lg text-sm ${
                      showCorrect
                        ? 'bg-emerald-100/50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-100/50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300'
                    }`}>
                      <p className="font-medium mb-1">
                        {showCorrect ? `✓ ${t.simulation.correct}` : `✗ ${t.simulation.incorrect}`}
                      </p>
                      <p>{choice.feedback}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Action Buttons */}
        {showFeedback && (
          <div className="flex items-center gap-3">
            {isCorrectChoice ? (
              <Button
                onClick={handleNextStep}
                className="flex-1 gap-2 bg-gradient-to-r from-teal-600 to-emerald-700 hover:from-teal-700 hover:to-emerald-800 text-white shadow-lg shadow-teal-500/25 btn-ripple"
              >
                <ArrowRight className="h-4 w-4" />
                {currentStep.choices.find((c) => c.isCorrect)?.nextStepId
                  ? t.simulation.nextStep
                  : t.simulation.startSimulation}
              </Button>
            ) : (
              <Button
                onClick={handleRetry}
                className="flex-1 gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg btn-ripple"
              >
                <RotateCcw className="h-4 w-4" />
                {t.simulation.tryAgain} {currentStepRetries > 0 && `(${currentStepRetries} retries)`}
              </Button>
            )}
          </div>
        )}

        {/* Score tracker */}
        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Target className="h-3.5 w-3.5 text-emerald-500" />
            {correctFirstTry}/{decisions.length} correct first try
          </span>
          <span className="flex items-center gap-1">
            <RotateCcw className="h-3.5 w-3.5 text-amber-500" />
            {retries} retries
          </span>
        </div>
      </div>
    );
  }

  // Completion Screen
  if (screen === 'completion' && selectedScenario) {
    const totalSteps = selectedScenario.steps.length;
    const scorePercent = Math.round((correctFirstTry / totalSteps) * 100);
    const timeSeconds = Math.round((Date.now() - startTime) / 1000);
    const minutes = Math.floor(timeSeconds / 60);
    const seconds = timeSeconds % 60;

    const getStarRating = () => {
      if (scorePercent >= 90) return 3;
      if (scorePercent >= 70) return 2;
      return 1;
    };

    const stars = getStarRating();

    return (
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Score Card */}
        <Card className="border-teal-200/50 dark:border-teal-800/50 overflow-hidden">
          <div className="bg-gradient-to-r from-teal-600 to-emerald-700 p-6 text-center text-white">
            <Trophy className="h-12 w-12 mx-auto mb-3" />
            <h2 className="text-2xl font-bold">{t.simulation.title}</h2>
            <p className="text-sm text-white/80 mt-1">{selectedScenario.title}</p>
          </div>
          <CardContent className="p-6">
            {/* Star Rating */}
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1, 2, 3].map((i) => (
                <Star
                  key={i}
                  className={`h-8 w-8 ${
                    i <= stars ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/20'
                  }`}
                />
              ))}
            </div>

            {/* Score Percentage */}
            <div className="text-center mb-4">
              <span className={`text-5xl font-bold ${
                scorePercent >= 90 ? 'text-emerald-600 dark:text-emerald-400' :
                scorePercent >= 70 ? 'text-teal-600 dark:text-teal-400' :
                'text-amber-600 dark:text-amber-400'
              }`}>
                {scorePercent}%
              </span>
              <p className="text-sm text-muted-foreground mt-1">Correct on First Try</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/10">
                <CheckCircle2 className="h-5 w-5 mx-auto text-emerald-500 mb-1" />
                <p className="text-lg font-bold">{correctFirstTry}/{totalSteps}</p>
                <p className="text-xs text-muted-foreground">First Try</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-amber-50 dark:bg-amber-900/10">
                <RotateCcw className="h-5 w-5 mx-auto text-amber-500 mb-1" />
                <p className="text-lg font-bold">{retries}</p>
                <p className="text-xs text-muted-foreground">Retries</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-teal-50 dark:bg-teal-900/10">
                <Clock className="h-5 w-5 mx-auto text-teal-500 mb-1" />
                <p className="text-lg font-bold">{minutes}:{seconds.toString().padStart(2, '0')}</p>
                <p className="text-xs text-muted-foreground">Time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Decision Review */}
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <Brain className="h-4 w-4 text-teal-500" />
              Decision Review
            </h3>
            <div className="space-y-2">
              {decisions.map((decision, i) => {
                const step = selectedScenario.steps.find((s) => s.id === decision.stepId);
                return (
                  <div
                    key={decision.stepId}
                    className="flex items-start gap-3 p-2 rounded-lg bg-muted/30"
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {decision.retries === 0 ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground">Step {i + 1}</p>
                      <p className="text-sm font-medium truncate">
                        {step?.situation.slice(0, 80)}...
                      </p>
                      {decision.retries > 0 && (
                        <p className="text-xs text-amber-600 dark:text-amber-400">
                          {decision.retries} {decision.retries === 1 ? 'retry' : 'retries'} needed
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button
            onClick={() => startScenario(selectedScenario)}
            className="flex-1 gap-2 bg-gradient-to-r from-teal-600 to-emerald-700 hover:from-teal-700 hover:to-emerald-800 text-white btn-ripple"
          >
            <RotateCcw className="h-4 w-4" /> {t.simulation.tryAgain}
          </Button>
          <Button
            variant="outline"
            onClick={handleBackToSelection}
            className="flex-1 gap-2 border-teal-300 dark:border-teal-700"
          >
            All Scenarios
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
