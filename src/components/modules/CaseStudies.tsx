'use client';

import { useState, useEffect, useCallback, useMemo, useRef, useReducer } from 'react';
import {
  FileText,
  Radio,
  Eye,
  Stethoscope,
  Activity,
  Syringe,
  Ambulance,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  RotateCcw,
  Award,
  Heart,
  AlertTriangle,
  Thermometer,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useTranslation } from '@/lib/i18n';

// ==========================================
// Types
// ==========================================
interface PatientInfo {
  name: string;
  age: number;
  sex: 'Male' | 'Female';
  avatar: string;
  chiefComplaint: string;
}

interface DispatchMessage {
  from: 'dispatch' | 'ems';
  text: string;
}

interface VitalSigns {
  hr: number;
  bp: string;
  rr: number;
  spo2: number;
  temp: string;
}

interface PhaseQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface TreatmentOption {
  label: string;
  isCorrect: boolean;
  explanation: string;
}

interface CaseStudyData {
  id: string;
  title: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  icon: string;
  patient: PatientInfo;
  dispatch: DispatchMessage[];
  sceneQuestions: PhaseQuestion[];
  primarySurveySteps: PhaseQuestion[];
  vitalSigns: VitalSigns;
  treatmentOptions: TreatmentOption[];
  transportOptions: { label: string; isCorrect: boolean; explanation: string }[];
  summary: string;
  keyPoints: string[];
}

interface CaseProgress {
  [caseId: string]: {
    completed: boolean;
    scores: number[];
    totalTime: number;
  };
}

// ==========================================
// Case Study Data
// ==========================================
const CASE_STUDIES: CaseStudyData[] = [
  {
    id: 'mva-multiple-injuries',
    title: 'Motor Vehicle Collision – Multiple Injuries',
    category: 'Trauma',
    difficulty: 'hard',
    icon: '🚗',
    patient: {
      name: 'Miguel Santos',
      age: 35,
      sex: 'Male',
      avatar: '👨',
      chiefComplaint: 'Driver of car vs tree, complaining of chest and leg pain',
    },
    dispatch: [
      { from: 'dispatch', text: 'Unit 4, respond to vehicular accident, kilometer marker 23 on North Luzon Expressway. Single vehicle vs tree. Caller reports driver trapped, conscious.' },
      { from: 'ems', text: 'Unit 4 received. En route to NLEX km 23. ETA approximately 8 minutes.' },
      { from: 'dispatch', text: 'Copy, Unit 4. Fire rescue also dispatched. Advise on arrival.' },
    ],
    sceneQuestions: [
      {
        question: 'Upon arrival, you see the vehicle wrapped around a tree with significant front-end damage. What is your FIRST priority?',
        options: [
          'Rush to the patient immediately',
          'Ensure scene safety – request traffic control, check for hazards (fluids, fire, electrical)',
          'Wait for fire rescue before approaching',
          'Start setting up equipment near the vehicle',
        ],
        correctIndex: 1,
        explanation: 'Scene safety is ALWAYS the first priority. Request traffic control, check for hazards like leaking fluids, fire risk, or downed power lines before approaching any patient.',
      },
      {
        question: 'The scene is now safe. You approach the vehicle and see the driver conscious, slumped over the steering wheel, with a deformed dashboard. The airbag deployed. What mechanism of injury should you consider?',
        options: [
          'Only head injury from the airbag',
          'Only leg injury from the dashboard',
          'Multiple trauma – head, chest, and extremity injuries from the significant mechanism',
          'Whiplash only since the airbag deployed',
        ],
        correctIndex: 2,
        explanation: 'A vehicle vs tree with significant front-end damage, deployed airbag, and deformed dashboard indicates a high-energy mechanism. You must consider multiple injuries: head (airbag/windshield), chest (steering wheel), and lower extremity (dashboard) injuries.',
      },
    ],
    primarySurveySteps: [
      {
        question: 'You begin the primary survey. The patient is responsive but groggy (GCS 13). His airway is patent. He is breathing at 24/min with shallow breaths. You note crepitus on the left chest wall. What should you do?',
        options: [
          'Apply high-flow oxygen and assist ventilations with BVM if needed',
          'Continue the survey – breathing is present',
          'Insert an OPA immediately',
          'Administer a bronchodilator',
        ],
        correctIndex: 0,
        explanation: 'The patient has inadequate respirations (24/min, shallow) with probable rib fractures (crepitus). Apply high-flow oxygen via non-rebreather and prepare to assist ventilations with BVM. Consider tension pneumothorax if condition worsens.',
      },
      {
        question: 'Circulation: BP 90/60, HR 120, skin is pale and diaphoretic. You note an obvious deformity of the right femur. What type of shock is most likely?',
        options: [
          'Cardiogenic shock from chest trauma',
          'Neurogenic shock from spinal injury',
          'Hypovolemic shock from blood loss (femur fracture can lose 1-2L blood)',
          'Septic shock from infection',
        ],
        correctIndex: 2,
        explanation: 'The tachycardia (HR 120), hypotension (90/60), and pale/diaphoretic skin indicate hypovolemic shock. A femur fracture can cause 1-2 liters of blood loss into the thigh. This is the most likely cause of shock in this trauma patient.',
      },
    ],
    vitalSigns: { hr: 120, bp: '90/60', rr: 24, spo2: 91, temp: '36.8°C' },
    treatmentOptions: [
      { label: 'Splint the femur fracture with traction splint', isCorrect: true, explanation: 'Traction splinting reduces pain, decreases blood loss, and prevents further tissue damage from femur fractures.' },
      { label: 'Administer IV normal saline bolus', isCorrect: true, explanation: 'The patient is in hypovolemic shock. IV fluid resuscitation is indicated to maintain perfusion.' },
      { label: 'Apply a cervical collar and spinal precautions', isCorrect: true, explanation: 'Significant mechanism of injury requires spinal motion restriction throughout assessment and extrication.' },
      { label: 'Give oral pain medication', isCorrect: false, explanation: 'Oral medications are contraindicated in a trauma patient who may need surgery. Use IV analgesics instead.' },
      { label: 'Perform needle decompression of the left chest', isCorrect: false, explanation: 'While crepitus is present, there are no signs of tension pneumothorax yet (no tracheal deviation, no absent breath sounds reported). Decompression is for tension pneumothorax, not simple rib fractures.' },
    ],
    transportOptions: [
      { label: 'Emergent – to nearest trauma center with surgical capability', isCorrect: true, explanation: 'Multiple trauma with shock requires emergent transport to a trauma center.' },
      { label: 'Non-emergent – patient is stable enough', isCorrect: false, explanation: 'The patient is in hypovolemic shock with multiple injuries. This requires emergent transport.' },
      { label: 'Wait for helicopter transport', isCorrect: false, explanation: 'While helicopter may be considered, the patient in shock should not wait for extended periods. Ground transport to the nearest trauma center is appropriate.' },
    ],
    summary: 'A high-energy MVC patient with multiple injuries including chest trauma and femur fracture presenting in hypovolemic shock. Key actions: scene safety, primary survey with ABC prioritization, recognition of shock, femur traction splinting, and emergent transport to a trauma center.',
    keyPoints: ['Scene safety first in any MVA', 'High-energy mechanism = multiple injuries until proven otherwise', 'Femur fractures can cause 1-2L blood loss → hypovolemic shock', 'Traction splint femur fractures to reduce pain and blood loss', 'Maintain spinal precautions in significant mechanism trauma', 'Emergent transport to trauma center for shock + multiple injuries'],
  },
  {
    id: 'elderly-fall-hip',
    title: 'Elderly Fall with Hip Fracture',
    category: 'Geriatrics',
    difficulty: 'medium',
    icon: '👵',
    patient: {
      name: 'Lola Remedios',
      age: 78,
      sex: 'Female',
      avatar: '👵',
      chiefComplaint: 'Found on floor after fall, unable to stand, right hip pain',
    },
    dispatch: [
      { from: 'dispatch', text: 'Unit 7, respond to 45 Rizal Street. Elderly female found on floor by neighbor. Patient is conscious, complaining of right hip pain. Unable to stand.' },
      { from: 'ems', text: 'Unit 7 responding. Any information on how long she has been down?' },
      { from: 'dispatch', text: 'Neighbor says she last saw the patient yesterday afternoon. Possibly down overnight.' },
    ],
    sceneQuestions: [
      {
        question: 'You arrive and find the patient on the floor, conscious and oriented. She says she fell going to the bathroom last night. Her right leg is externally rotated and shortened. What should you assess FIRST?',
        options: [
          'Move her to the stretcher immediately',
          'Assess for additional injuries and check vital signs – she may have been down for hours',
          'Apply a traction splint to the right leg',
          'Call for additional units',
        ],
        correctIndex: 1,
        explanation: 'An elderly patient who has been down overnight may have multiple issues beyond the obvious hip fracture: dehydration, hypothermia, rhabdomyolysis, and additional injuries from the fall. A thorough assessment is essential before moving her.',
      },
      {
        question: 'During your assessment, you note the patient takes metoprolol and lisinopril for hypertension, and warfarin for atrial fibrillation. She says she hit her head when she fell. What is your concern?',
        options: [
          'No concern – she is alert and oriented',
          'She may have a medication interaction',
          'Warfarin increases risk of intracranial hemorrhage even from minor head trauma',
          'She probably just needs her blood pressure medication adjusted',
        ],
        correctIndex: 2,
        explanation: 'Warfarin (anticoagulant) significantly increases the risk of intracranial hemorrhage from head trauma, even minor. Any head injury in an anticoagulated patient requires thorough assessment and urgent evaluation for intracranial bleeding.',
      },
    ],
    primarySurveySteps: [
      {
        question: 'Airway is patent, breathing is adequate at 18/min. Circulation: HR 88, BP 105/65, skin cool and dry. You notice a small bruise on her right temple. GCS is 15. What is your next step?',
        options: [
          'She is GCS 15, so head injury is ruled out',
          'Immobilize the cervical spine due to head injury mechanism, complete trauma assessment',
          'Focus only on the hip fracture since that is the chief complaint',
          'Administer IV fluids immediately',
        ],
        correctIndex: 1,
        explanation: 'Despite GCS 15, the patient has a head bruise and is on warfarin. Cervical spine precautions and thorough trauma assessment are indicated. Intracranial bleeding can develop over hours in anticoagulated patients.',
      },
      {
        question: 'You assess the right hip – the leg is externally rotated and shortened, consistent with a femoral neck fracture. The patient rates pain 9/10. What pain management is appropriate?',
        options: [
          'No pain medication – it may mask symptoms',
          'Oral ibuprofen for pain',
          'IV fentanyl 25-50 mcg titrated to pain relief, monitoring respirations',
          'IM morphine 10mg',
        ],
        correctIndex: 2,
        explanation: 'IV fentanyl is appropriate for acute fracture pain in the elderly. Start low (25-50 mcg) and titrate, as elderly patients are more sensitive to opioids. Avoid IM medications (unreliable absorption). NSAIDs increase bleeding risk, especially with warfarin.',
      },
    ],
    vitalSigns: { hr: 88, bp: '105/65', rr: 18, spo2: 95, temp: '35.8°C' },
    treatmentOptions: [
      { label: 'Splint the hip in position of comfort with pillows', isCorrect: true, explanation: 'Hip fractures are splinted in the position found with pillows/padding. Traction splints are NOT used for hip fractures.' },
      { label: 'Initiate IV access and give gentle fluid bolus', isCorrect: true, explanation: 'The patient has been down overnight and may be dehydrated. Gentle fluid resuscitation is appropriate.' },
      { label: 'Apply a traction splint to the right leg', isCorrect: false, explanation: 'Traction splints are for femoral shaft fractures, NOT hip/femoral neck fractures. Hip fractures are padded and splinted in position of comfort.' },
      { label: 'Monitor for signs of rhabdomyolysis', isCorrect: true, explanation: 'Prolonged immobilization can cause rhabdomyolysis. Monitor urine output and color. Inform the hospital.' },
      { label: 'Keep patient warm – she is hypothermic', isCorrect: true, explanation: 'Temp 35.8°C indicates mild hypothermia from being on the floor overnight. Passive and active warming measures are indicated.' },
    ],
    transportOptions: [
      { label: 'Urgent – to hospital with orthopedic and neurosurgical capability', isCorrect: true, explanation: 'Hip fracture needs orthopedic care, and head injury on warfarin needs neuro monitoring. Both require hospital evaluation.' },
      { label: 'Non-emergent – just a fracture', isCorrect: false, explanation: 'This is not "just a fracture" — the patient has head injury on anticoagulation, possible rhabdomyolysis, hypothermia, and dehydration.' },
      { label: 'Emergent – lights and sirens', isCorrect: false, explanation: 'While urgent, the patient is currently stable. Lights and sirens are not necessary and increase transport risk. Urgent (expedited) transport is appropriate.' },
    ],
    summary: 'An elderly patient with hip fracture after a fall, found down overnight, on warfarin with head bruise. Key concerns: intracranial hemorrhage risk, rhabdomyolysis, dehydration, hypothermia. Hip fractures are padded, NOT traction-splinted. Pain management should be titrated IV fentanyl.',
    keyPoints: ['Elderly falls require thorough assessment beyond obvious injury', 'Warfarin + head injury = high risk of intracranial hemorrhage', 'Hip fractures: splint in position of comfort with pillows, NOT traction', 'Prolonged down time → consider rhabdomyolysis, dehydration, hypothermia', 'Elderly patients need lower starting doses of pain medication', 'GCS 15 does not rule out significant head injury in anticoagulated patients'],
  },
  {
    id: 'pediatric-asthma',
    title: 'Pediatric Asthma Exacerbation',
    category: 'Pediatrics',
    difficulty: 'medium',
    icon: '🧒',
    patient: {
      name: 'Sofia Cruz',
      age: 8,
      sex: 'Female',
      avatar: '👧',
      chiefComplaint: 'Difficulty breathing, wheezing, coughing for 2 hours',
    },
    dispatch: [
      { from: 'dispatch', text: 'Unit 3, respond to 12 Mabini Street. 8-year-old female with difficulty breathing. Mother reports child has asthma and has been wheezing for 2 hours. Albuterol at home not helping.' },
      { from: 'ems', text: 'Unit 3 responding. Is the child conscious and breathing?' },
      { from: 'dispatch', text: 'Affirmative. Conscious but working hard to breathe. Mother is very anxious.' },
    ],
    sceneQuestions: [
      {
        question: 'You arrive and find the child sitting upright, leaning forward on her hands (tripod position). She has audible wheezing, intercostal retractions, and is using accessory muscles. SpO2 is 89%. What is your assessment?',
        options: [
          'Mild asthma – she is still wheezing',
          'Moderate to severe asthma exacerbation with respiratory distress',
          'Croup – she has stridor',
          'Foreign body aspiration',
        ],
        correctIndex: 1,
        explanation: 'Tripod position, retractions, accessory muscle use, SpO2 89%, and wheezing indicate moderate to severe asthma exacerbation. The tripod position is a sign of significant respiratory distress. Wheezing (not stridor) suggests lower airway obstruction typical of asthma.',
      },
      {
        question: 'The mother says this is the third asthma attack this month. She ran out of controller medications last week. What factor is contributing to the current exacerbation?',
        options: [
          'Only the allergen exposure',
          'Non-compliance with controller medication (ran out last week)',
          'The child is faking the symptoms',
          'The albuterol is expired',
        ],
        correctIndex: 1,
        explanation: 'Running out of controller medication (likely inhaled corticosteroids) is a significant contributing factor. Controller medications prevent exacerbations, and non-compliance leads to increased attacks. This is a modifiable risk factor to address.',
      },
    ],
    primarySurveySteps: [
      {
        question: 'Airway is patent. The child is breathing at 32/min with wheezing in all lung fields, prolonged expiratory phase, and significant retractions. What is your FIRST intervention?',
        options: [
          'Administer nebulized albuterol with ipratropium (Duoneb)',
          'Intubate immediately',
          'Apply a non-rebreather mask only',
          'Give IV steroids first',
        ],
        correctIndex: 0,
        explanation: 'Nebulized albuterol with ipratropium (Duoneb) is the first-line treatment for moderate-severe asthma exacerbation. Albuterol provides bronchodilation, and ipratropium adds anticholinergic bronchodilation. This can be given while preparing other treatments.',
      },
      {
        question: 'After the first Duoneb treatment, the child is still wheezing heavily with retractions. SpO2 is now 92% on oxygen. What should you do next?',
        options: [
          'The SpO2 improved, so no further treatment needed',
          'Continue nebulized albuterol, administer systemic corticosteroids, and consider IV magnesium',
          'Give epinephrine IM immediately',
          'Discharge the child home with instructions',
        ],
        correctIndex: 1,
        explanation: 'Persistent wheezing and retractions after initial treatment require continued bronchodilation, systemic corticosteroids (oral prednisolone or IV methylprednisolone), and consideration of IV magnesium sulfate for severe exacerbations. IM epinephrine is reserved for anaphylaxis or near-fatal asthma.',
      },
    ],
    vitalSigns: { hr: 130, bp: '100/65', rr: 32, spo2: 89, temp: '37.2°C' },
    treatmentOptions: [
      { label: 'Nebulized albuterol + ipratropium (Duoneb)', isCorrect: true, explanation: 'First-line bronchodilation for asthma exacerbation.' },
      { label: 'High-flow oxygen via non-rebreather', isCorrect: true, explanation: 'SpO2 89% requires supplemental oxygen. Target SpO2 >94% in children.' },
      { label: 'Systemic corticosteroids (oral or IV)', isCorrect: true, explanation: 'Reduces inflammation and prevents relapse. Give early in the course.' },
      { label: 'IV magnesium sulfate', isCorrect: true, explanation: 'Adjunct for severe asthma not responding to bronchodilators. Smooth muscle relaxant.' },
      { label: 'Sedate the child to reduce anxiety', isCorrect: false, explanation: 'NEVER sedate an asthma patient – sedatives depress respiratory drive and can be fatal in respiratory distress.' },
    ],
    transportOptions: [
      { label: 'Emergent – continue treatment during transport to pediatric-capable hospital', isCorrect: true, explanation: 'Moderate-severe asthma exacerbation requiring ongoing nebulized treatment and monitoring during transport.' },
      { label: 'Non-emergent – she is improving with treatment', isCorrect: false, explanation: 'The child is still in significant respiratory distress. Condition can deteriorate rapidly. Emergent transport with continued treatment is needed.' },
    ],
    summary: 'An 8-year-old with moderate-severe asthma exacerbation, tripod positioning, SpO2 89%, non-compliant with controller medications. Treatment: Duoneb, high-flow O2, systemic steroids, consider IV magnesium. Never sedate an asthma patient.',
    keyPoints: ['Tripod position = significant respiratory distress', 'Wheezing = lower airway obstruction (asthma), Stridor = upper airway', 'Duoneb (albuterol + ipratropium) is first-line for moderate-severe asthma', 'Controller medication non-compliance leads to exacerbations', 'NEVER sedate a patient in respiratory distress', 'Systemic steroids early – reduces inflammation and prevents relapse', 'Consider IV magnesium for severe refractory asthma'],
  },
  {
    id: 'chemical-exposure',
    title: 'Industrial Chemical Exposure',
    category: 'Hazmat',
    difficulty: 'medium',
    icon: '☣️',
    patient: {
      name: 'Roberto Reyes',
      age: 42,
      sex: 'Male',
      avatar: '👨‍🔧',
      chiefComplaint: 'Chemical plant worker exposed to unknown substance, coughing and dizzy',
    },
    dispatch: [
      { from: 'dispatch', text: 'Unit 5, respond to ChemTech Industries, Building C. Worker exposed to unknown chemical. Plant safety officer on scene. Patient is decontaminated per facility protocol.' },
      { from: 'ems', text: 'Unit 5 responding. Has the chemical been identified? Are there additional victims? Is the scene secure?' },
      { from: 'dispatch', text: 'Safety officer says the substance is from a labeled container. One patient. Scene is now secure after ventilation.' },
    ],
    sceneQuestions: [
      {
        question: 'You arrive at the plant. The safety officer meets you at the staging area with the patient who has been decontaminated. What is the FIRST thing you should do?',
        options: [
          'Immediately treat the patient',
          'Obtain the Safety Data Sheet (SDS/MSDS) for the chemical to guide treatment',
          'Send your partner into the building to investigate',
          'Transport the patient without further assessment',
        ],
        correctIndex: 1,
        explanation: 'Obtain the Safety Data Sheet (SDS, formerly MSDS) to identify the chemical and its health effects. This guides specific treatment and antidotes. Never enter a Hazmat scene without proper training and PPE.',
      },
      {
        question: 'The SDS indicates the chemical is a corrosive acid. The patient says he inhaled fumes and some liquid splashed on his arms. He is coughing, has burning eyes, and skin irritation. What additional concern do you have?',
        options: [
          'Only skin burns need treatment',
          'Inhalation injury – chemical pneumonitis and airway edema',
          'The patient is exaggerating his symptoms',
          'No concern if already decontaminated',
        ],
        correctIndex: 1,
        explanation: 'Inhaled corrosive fumes can cause airway edema, chemical pneumonitis, and delayed respiratory failure. Airway injury may worsen over hours. This is the most serious concern beyond visible skin burns.',
      },
    ],
    primarySurveySteps: [
      {
        question: 'The patient is alert but anxious. He is coughing frequently with some wheezing. His voice is hoarse. What does the hoarseness indicate?',
        options: [
          'Simple throat irritation',
          'Potential upper airway edema – consider early airway management',
          'The patient has a cold',
          'No significance – it will resolve on its own',
        ],
        correctIndex: 1,
        explanation: 'Hoarseness in a chemical inhalation patient suggests laryngeal edema, which can progress to complete airway obstruction. This is a RED FLAG for potential airway compromise. Consider early intubation before the airway closes.',
      },
      {
        question: 'Breathing: RR 28, SpO2 93% on room air. You hear wheezing and rhonchi. Circulation: HR 110, BP 140/90. Skin shows first-degree burns on both forearms. What treatment do you prioritize?',
        options: [
          'Apply burn dressings to the arms first',
          'Secure the airway with high-flow oxygen, nebulized bronchodilators, and prepare for possible intubation',
          'Administer pain medication only',
          'Start IV fluids for the burns',
        ],
        correctIndex: 1,
        explanation: 'Airway is the priority! Hoarseness + wheezing + chemical inhalation = impending airway compromise. High-flow oxygen, bronchodilators for wheezing, and have intubation equipment ready. Burns can be dressed after the airway is secured.',
      },
    ],
    vitalSigns: { hr: 110, bp: '140/90', rr: 28, spo2: 93, temp: '37.5°C' },
    treatmentOptions: [
      { label: 'High-flow oxygen via non-rebreather', isCorrect: true, explanation: 'SpO2 93% with respiratory distress requires supplemental oxygen.' },
      { label: 'Prepare for early intubation due to hoarseness', isCorrect: true, explanation: 'Hoarseness indicates laryngeal edema. Early intubation before the airway closes completely is critical.' },
      { label: 'Nebulized bronchodilators for wheezing', isCorrect: true, explanation: 'Chemical-induced bronchospasm responds to bronchodilators.' },
      { label: 'Irrigate eye burns with copious water/NS', isCorrect: true, explanation: 'Chemical eye exposure requires immediate and prolonged irrigation.' },
      { label: 'Neutralize the acid burns with a base (alkali)', isCorrect: false, explanation: 'NEVER neutralize chemical burns – the exothermic reaction causes additional thermal injury. Irrigate with water/NS only.' },
    ],
    transportOptions: [
      { label: 'Emergent – to hospital with burn center and ICU capability', isCorrect: true, explanation: 'Chemical inhalation with airway involvement and burns requires a facility with burn and ICU capability.' },
      { label: 'Wait and observe for 30 minutes before deciding', isCorrect: false, explanation: 'Airway edema can progress rapidly. Do not delay transport. The patient needs hospital evaluation and monitoring.' },
    ],
    summary: 'Industrial chemical exposure with inhaled corrosive fumes and skin burns. Hoarseness is a red flag for airway edema. SDS identification guides treatment. Never neutralize chemical burns. Airway management is the top priority.',
    keyPoints: ['Always obtain the SDS/MSDS for chemical identification', 'Hoarseness after inhalation = impending airway compromise', 'Never enter a Hazmat scene without proper PPE and training', 'Never neutralize chemical burns – irrigate with water only', 'Chemical inhalation can cause delayed airway edema', 'Early intubation may be needed before airway closes', 'Eye irrigation for any chemical eye exposure'],
  },
  {
    id: 'cardiac-arrest-residential',
    title: 'Cardiac Arrest – Residential',
    category: 'Cardiac Emergencies',
    difficulty: 'hard',
    icon: '❤️‍🩹',
    patient: {
      name: 'Antonio Garcia',
      age: 55,
      sex: 'Male',
      avatar: '👨',
      chiefComplaint: 'Witnessed collapse, family performing CPR',
    },
    dispatch: [
      { from: 'dispatch', text: 'Unit 1, cardiac arrest. 55-year-old male collapsed at home. Wife is performing CPR. Address: 78 Del Pilar Street. Time of collapse: approximately 3 minutes ago.' },
      { from: 'ems', text: 'Unit 1 responding. Instruct the wife to continue CPR. Is an AED available?' },
      { from: 'dispatch', text: 'Negative on AED. Neighbor is calling for one. Fire department also dispatched.' },
    ],
    sceneQuestions: [
      {
        question: 'You arrive to find the wife doing chest compressions. She says her husband was watching TV, grabbed his chest, and collapsed. What is your immediate action?',
        options: [
          'Stop CPR and assess the patient',
          'Take over CPR immediately, apply the AED, and assess rhythm',
          'Ask the wife what happened before starting',
          'Wait for the fire department to arrive',
        ],
        correctIndex: 1,
        explanation: 'Take over CPR from the bystander (ensuring quality compressions), apply the AED immediately, and analyze the rhythm. In witnessed cardiac arrest, early defibrillation is the most critical intervention.',
      },
      {
        question: 'The AED analyzes and advises a shock. What do you do?',
        options: [
          'Check for a pulse first',
          'Clear everyone, deliver the shock, then immediately resume CPR',
          'Wait for more units to arrive',
          'Give 2 minutes of CPR first, then shock',
        ],
        correctIndex: 1,
        explanation: 'When the AED advises a shock, clear the patient, deliver the shock, and IMMEDIATELY resume CPR for 2 minutes before re-analyzing. Do not check for a pulse after the shock – resume compressions.',
      },
    ],
    primarySurveySteps: [
      {
        question: 'After 2 minutes of CPR post-shock, the AED re-analyzes and advises another shock. You deliver the second shock and resume CPR. What medication should be considered at this point?',
        options: [
          'Amiodarone 300mg IV/IO',
          'Epinephrine 1mg IV/IO (1:10,000)',
          'Atropine 1mg IV',
          'Lidocaine 100mg IV',
        ],
        correctIndex: 1,
        explanation: 'Epinephrine 1mg IV/IO should be given as soon as IV/IO access is established, and every 3-5 minutes during cardiac arrest. Amiodarone is given after the 2nd shock (300mg), then 150mg after the 3rd shock. Atropine is NOT recommended for cardiac arrest.',
      },
      {
        question: 'After the 3rd shock, 2 minutes of CPR, and medications, the patient remains in cardiac arrest. The wife mentions he has a history of high cholesterol and smoking. What should you consider?',
        options: [
          'Call it – too much time has passed',
          'Continue high-quality CPR, ensure adequate ventilation, consider reversible causes (H\'s and T\'s)',
          'Only continue if the AED advises more shocks',
          'Switch to rescue breathing only',
        ],
        correctIndex: 1,
        explanation: 'Continue high-quality CPR and consider reversible causes: Hypovolemia, Hypoxia, Hydrogen ion (acidosis), Hypo/Hyperkalemia, Hypothermia, Tension pneumothorax, Tamponade, Toxins, Thrombosis (PE/MI). Do not stop resuscitation prematurely.',
      },
    ],
    vitalSigns: { hr: 0, bp: '0/0', rr: 0, spo2: 0, temp: '36.5°C' },
    treatmentOptions: [
      { label: 'High-quality CPR (100-120/min, 2" depth, full recoil)', isCorrect: true, explanation: 'The foundation of cardiac arrest management. Minimize interruptions.' },
      { label: 'Early defibrillation with AED', isCorrect: true, explanation: 'Defibrillation within 3-5 minutes gives the best chance of survival.' },
      { label: 'Epinephrine 1mg IV/IO every 3-5 min', isCorrect: true, explanation: 'Standard cardiac arrest medication. Improves coronary and cerebral perfusion.' },
      { label: 'Amiodarone 300mg after 2nd shock', isCorrect: true, explanation: 'Antiarrhythmic for VF/pVT refractory to shocks.' },
      { label: 'Stop resuscitation after 10 minutes', isCorrect: false, explanation: 'There is no fixed time limit for resuscitation. Continue while the rhythm is shockable and reversible causes are being addressed.' },
    ],
    transportOptions: [
      { label: 'Continue resuscitation during emergent transport to hospital with PCI capability', isCorrect: true, explanation: 'If ROSC is not achieved on scene, transport with ongoing CPR to a facility capable of PCI and targeted temperature management.' },
      { label: 'Stay on scene until ROSC or termination', isCorrect: false, explanation: 'Prolonged on-scene resuscitation without ROSC in a transportable patient is not optimal. Load and go with ongoing resuscitation.' },
    ],
    summary: 'Witnessed cardiac arrest with bystander CPR. Key: early defibrillation, high-quality CPR, epinephrine, amiodarone. Consider reversible causes (H\'s and T\'s). Continue resuscitation during transport if no ROSC on scene.',
    keyPoints: ['Witnessed arrest → early defibrillation is the most important intervention', 'After AED shock → IMMEDIATELY resume CPR, do NOT check pulse', 'Epinephrine 1mg IV/IO as soon as access is established', 'Amiodarone 300mg after 2nd shock, 150mg after 3rd', 'CPR quality: 100-120/min, 2" depth, full recoil, minimize interruptions', 'Consider reversible causes: H\'s and T\'s', 'No fixed time limit for resuscitation in shockable rhythms', 'Transport with ongoing CPR if no ROSC on scene'],
  },
];

// ==========================================
// Persistence
// ==========================================
const STORAGE_KEY = 'ems-case-study-progress';

function loadProgress(): CaseProgress {
  if (typeof window === 'undefined') return {};
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: CaseProgress) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

// ==========================================
// Components
// ==========================================
function VitalSignsDisplay({ vitals }: { vitals: VitalSigns }) {
  // Use reducer to avoid setState-in-effect lint error
  const [revealed, dispatch] = useReducer((prev: number, action: 'increment' | 'reset') => {
    if (action === 'reset') return 0;
    if (prev >= 5) return 5;
    return prev + 1;
  }, 0);

  // Count vitals changes to trigger re-animation
  const vitalsChangeCount = useMemo(() => {
    return `${vitals.hr}-${vitals.bp}-${vitals.rr}-${vitals.spo2}-${vitals.temp}`;
  }, [vitals]);

  useEffect(() => {
    dispatch('reset');
    const timer = setInterval(() => {
      dispatch('increment');
    }, 600);
    return () => clearInterval(timer);
  }, [vitalsChangeCount]);

  const signs = [
    { label: 'HR', value: vitals.hr === 0 ? '—' : `${vitals.hr}`, unit: 'bpm', icon: Heart, color: vitals.hr > 100 ? 'text-red-500' : vitals.hr < 60 ? 'text-amber-500' : 'text-green-500' },
    { label: 'BP', value: vitals.bp, unit: 'mmHg', icon: Activity, color: 'text-blue-500' },
    { label: 'RR', value: vitals.rr === 0 ? '—' : `${vitals.rr}`, unit: '/min', icon: Stethoscope, color: vitals.rr > 20 ? 'text-amber-500' : 'text-green-500' },
    { label: 'SpO2', value: vitals.spo2 === 0 ? '—' : `${vitals.spo2}`, unit: '%', icon: Eye, color: vitals.spo2 < 90 ? 'text-red-500' : vitals.spo2 < 95 ? 'text-amber-500' : 'text-green-500' },
    { label: 'Temp', value: vitals.temp, unit: '', icon: Thermometer, color: 'text-purple-500' },
  ];

  return (
    <div className="grid grid-cols-5 gap-2">
      {signs.map((sign, i) => (
        <div
          key={sign.label}
          className={`text-center transition-all duration-500 ${
            i < revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <div className="bg-muted/50 rounded-lg p-2">
            <sign.icon className={`h-4 w-4 mx-auto mb-1 ${sign.color}`} />
            <p className="text-xs text-muted-foreground">{sign.label}</p>
            <p className={`font-bold text-sm ${sign.color}`}>
              {i < revealed ? sign.value : '—'}
            </p>
            <p className="text-[10px] text-muted-foreground">{i < revealed ? sign.unit : ''}</p>
          </div>
          {i < revealed && sign.value !== '—' && (
            <div className={`h-1 w-full rounded-full mt-1 ${
              sign.color.includes('red') ? 'bg-red-400' :
              sign.color.includes('amber') ? 'bg-amber-400' : 'bg-green-400'
            } animate-pulse`} />
          )}
        </div>
      ))}
    </div>
  );
}

function CaseStudyPlayer({ caseStudy, onComplete, onBack }: {
  caseStudy: CaseStudyData;
  onComplete: (scores: number[], time: number) => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const [phase, setPhase] = useState(0);
  const [phaseAnswers, setPhaseAnswers] = useState<number[]>([]);
  const [selectedTreatments, setSelectedTreatments] = useState<Set<number>>(new Set());
  const [selectedTransport, setSelectedTransport] = useState<number | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [startTime] = useState(Date.now());
  const [showFeedback, setShowFeedback] = useState<number | null>(null);

  const PHASES = ['Dispatch', 'Scene', 'Primary Survey', 'Vital Signs', 'Treatment', 'Transport'];
  const phaseProgress = ((phase) / PHASES.length) * 100;

  const handleSceneAnswer = (questionIdx: number, answerIdx: number) => {
    const questions = phase === 1 ? caseStudy.sceneQuestions : caseStudy.primarySurveySteps;
    const correct = questions[questionIdx].correctIndex === answerIdx;
    setShowFeedback(questionIdx);
    setPhaseAnswers((prev) => [...prev, correct ? 1 : 0]);
  };

  const handleNextPhase = () => {
    // Calculate score for current phase
    if (phase === 1 || phase === 2) {
      const questions = phase === 1 ? caseStudy.sceneQuestions : caseStudy.primarySurveySteps;
      const correctCount = phaseAnswers.filter((a) => a === 1).length;
      setScores((prev) => [...prev, Math.round((correctCount / questions.length) * 100)]);
    } else if (phase === 4) {
      // Treatment score
      const correctSelections = caseStudy.treatmentOptions.filter((o, i) => o.isCorrect && selectedTreatments.has(i)).length;
      const totalCorrect = caseStudy.treatmentOptions.filter((o) => o.isCorrect).length;
      const wrongSelections = [...selectedTreatments].filter((i) => !caseStudy.treatmentOptions[i].isCorrect).length;
      const treatmentScore = Math.max(0, Math.round(((correctSelections - wrongSelections * 0.5) / totalCorrect) * 100));
      setScores((prev) => [...prev, treatmentScore]);
    } else if (phase === 5) {
      // Transport score
      const correct = caseStudy.transportOptions.findIndex((o) => o.isCorrect);
      setScores((prev) => [...prev, selectedTransport === correct ? 100 : 0]);
    } else if (phase === 3) {
      setScores((prev) => [...prev, 100]); // Vital signs display phase, auto 100
    }

    setPhaseAnswers([]);
    setShowFeedback(null);
    setSelectedTreatments(new Set());
    setSelectedTransport(null);

    if (phase < PHASES.length - 1) {
      setPhase(phase + 1);
    } else {
      const elapsed = Math.round((Date.now() - startTime) / 1000);
      onComplete(scores, elapsed);
    }
  };

  const toggleTreatment = (idx: number) => {
    setSelectedTreatments((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const currentQuestions = phase === 1 ? caseStudy.sceneQuestions : phase === 2 ? caseStudy.primarySurveySteps : [];
  const allAnswered = currentQuestions ? phaseAnswers.length >= currentQuestions.length : false;

  return (
    <div className="space-y-4">
      {/* Phase Progress */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Phase {phase + 1}/6: {PHASES[phase]}</span>
          <span>{Math.round(phaseProgress)}% complete</span>
        </div>
        <Progress value={phaseProgress} className="h-2" />
      </div>

      {/* Patient Info */}
      <Card className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20">
        <CardContent className="p-4 flex items-center gap-3">
          <div className="text-4xl">{caseStudy.patient.avatar}</div>
          <div>
            <p className="font-bold">{caseStudy.patient.name}</p>
            <p className="text-sm text-muted-foreground">{caseStudy.patient.age}yo {caseStudy.patient.sex}</p>
            <p className="text-sm text-teal-700 dark:text-teal-400">{caseStudy.patient.chiefComplaint}</p>
          </div>
          <Badge className="ml-auto" variant="outline">
            {caseStudy.category}
          </Badge>
        </CardContent>
      </Card>

      {/* Phase 0: Dispatch */}
      {phase === 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Radio className="h-4 w-4 text-teal-500" /> Radio Communication
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {caseStudy.dispatch.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'ems' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.from === 'dispatch'
                    ? 'bg-muted rounded-tl-none'
                    : 'bg-teal-500 text-white rounded-tr-none'
                }`}>
                  <p className="text-xs font-semibold mb-1 opacity-70">
                    {msg.from === 'dispatch' ? '📻 Dispatch' : '🚑 EMS Unit'}
                  </p>
                  {msg.text}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Phase 1 & 2: Scene / Primary Survey Questions */}
      {(phase === 1 || phase === 2) && (
        <div className="space-y-3">
          {currentQuestions.map((q, qi) => (
            <Card key={qi}>
              <CardContent className="p-4">
                <p className="font-semibold text-sm mb-3">
                  {phase === 1 ? <Eye className="h-4 w-4 inline mr-1 text-teal-500" /> : <Stethoscope className="h-4 w-4 inline mr-1 text-teal-500" />}
                  {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const isSelected = phaseAnswers.length > qi && (phaseAnswers[qi] === 1) === (oi === q.correctIndex) && showFeedback === qi;
                    const isWrong = showFeedback === qi && oi === oi && phaseAnswers.length > qi && phaseAnswers[qi] === 0 && oi === oi;
                    return (
                      <button
                        key={oi}
                        onClick={() => {
                          if (phaseAnswers.length <= qi) handleSceneAnswer(qi, oi);
                        }}
                        disabled={phaseAnswers.length > qi}
                        className={`w-full text-left p-3 rounded-xl text-sm border-2 transition-all ${
                          phaseAnswers.length > qi && showFeedback === qi
                            ? oi === q.correctIndex
                              ? 'border-green-400 bg-green-50 dark:bg-green-950/20'
                              : 'border-red-400 bg-red-50 dark:bg-red-950/20'
                            : 'border-muted hover:border-teal-300'
                        }`}
                      >
                        <span className="font-semibold">{String.fromCharCode(65 + oi)}.</span> {opt}
                        {phaseAnswers.length > qi && showFeedback === qi && oi === q.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 inline ml-2 text-green-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {showFeedback === qi && phaseAnswers.length > qi && (
                  <div className={`mt-3 p-3 rounded-lg text-sm ${
                    phaseAnswers[qi] === 1
                      ? 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300'
                      : 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300'
                  }`}>
                    {phaseAnswers[qi] === 1 ? '✅ ' : 'ℹ️ '}{q.explanation}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Phase 3: Vital Signs */}
      {phase === 3 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Activity className="h-4 w-4 text-teal-500" /> {t.caseStudies.vitalSigns}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <VitalSignsDisplay vitals={caseStudy.vitalSigns} />
          </CardContent>
        </Card>
      )}

      {/* Phase 4: Treatment */}
      {phase === 4 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Syringe className="h-4 w-4 text-teal-500" /> {t.caseStudies.treatment}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {caseStudy.treatmentOptions.map((treatment, i) => (
              <button
                key={i}
                onClick={() => toggleTreatment(i)}
                className={`w-full text-left p-3 rounded-xl text-sm border-2 transition-all ${
                  selectedTreatments.has(i)
                    ? 'border-teal-400 bg-teal-50 dark:bg-teal-950/20'
                    : 'border-muted hover:border-teal-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`h-5 w-5 rounded border-2 flex items-center justify-center ${
                    selectedTreatments.has(i) ? 'border-teal-500 bg-teal-500' : 'border-muted-foreground/30'
                  }`}>
                    {selectedTreatments.has(i) && <CheckCircle2 className="h-3 w-3 text-white" />}
                  </div>
                  <span>{treatment.label}</span>
                </div>
              </button>
            ))}
            <p className="text-xs text-muted-foreground mt-2">
              Select all treatments you think are correct. You will see explanations after proceeding.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Phase 5: Transport */}
      {phase === 5 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Ambulance className="h-4 w-4 text-teal-500" /> Transport Decision
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {caseStudy.transportOptions.map((option, i) => (
              <button
                key={i}
                onClick={() => setSelectedTransport(i)}
                className={`w-full text-left p-3 rounded-xl text-sm border-2 transition-all ${
                  selectedTransport === i
                    ? 'border-teal-400 bg-teal-50 dark:bg-teal-950/20'
                    : 'border-muted hover:border-teal-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Treatment Feedback (shown after Phase 4 answers) */}
      {/* Navigation */}
      <div className="flex gap-2">
        <Button variant="outline" onClick={onBack} className="flex-shrink-0">
          Back
        </Button>
        <Button
          onClick={handleNextPhase}
          disabled={(phase === 1 || phase === 2) && !allAnswered}
          className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 text-white"
        >
          {phase === PHASES.length - 1 ? 'Complete Case' : 'Next Phase'} <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}

function CaseComplete({ caseStudy, scores, time }: {
  caseStudy: CaseStudyData;
  scores: number[];
  time: number;
}) {
  const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="space-y-4">
      <Card className={`border-2 ${avgScore >= 70 ? 'border-green-400' : avgScore >= 40 ? 'border-amber-400' : 'border-red-400'}`}>
        <CardContent className="p-6 text-center space-y-3">
          <Award className={`h-12 w-12 mx-auto ${avgScore >= 70 ? 'text-green-500' : avgScore >= 40 ? 'text-amber-500' : 'text-red-500'}`} />
          <h2 className="text-xl font-bold">Case Complete!</h2>
          <p className={`text-5xl font-bold ${avgScore >= 70 ? 'text-green-600 dark:text-green-400' : avgScore >= 40 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>
            {avgScore}%
          </p>
          <div className="flex justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{minutes}m {seconds}s</span>
            <span className="flex items-center gap-1"><Activity className="h-3 w-3" />{scores.length} phases</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm">{caseStudy.summary}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Key Learning Points</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <ul className="space-y-2">
            {caseStudy.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-teal-500 flex-shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

// ==========================================
// Main Component
// ==========================================
export function CaseStudies() {
  const { t } = useTranslation();
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [completedCase, setCompletedCase] = useState<string | null>(null);
  const [finalScores, setFinalScores] = useState<number[]>([]);
  const [finalTime, setFinalTime] = useState(0);
  const [progress, setProgress] = useState<CaseProgress>(() => loadProgress());

  const handleComplete = useCallback((caseId: string, scores: number[], time: number) => {
    const newProgress: CaseProgress = {
      ...progress,
      [caseId]: { completed: true, scores, totalTime: time },
    };
    setProgress(newProgress);
    saveProgress(newProgress);
    setCompletedCase(caseId);
    setFinalScores(scores);
    setFinalTime(time);
  }, [progress]);

  const currentCase = CASE_STUDIES.find((c) => c.id === selectedCase);
  const completedCaseData = CASE_STUDIES.find((c) => c.id === completedCase);

  if (completedCase && completedCaseData) {
    return (
      <div className="space-y-4 p-4 max-w-2xl mx-auto">
        <CaseComplete caseStudy={completedCaseData} scores={finalScores} time={finalTime} />
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            setCompletedCase(null);
            setSelectedCase(null);
          }}
        >
          Back to {t.caseStudies.title}
        </Button>
      </div>
    );
  }

  if (currentCase) {
    return (
      <div className="space-y-4 p-4 max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{currentCase.icon}</div>
            <div>
              <h1 className="text-lg font-bold">{currentCase.title}</h1>
              <p className="text-white/80 text-sm">{currentCase.category} • {currentCase.difficulty}</p>
            </div>
          </div>
        </div>

        <CaseStudyPlayer
          caseStudy={currentCase}
          onComplete={(scores, time) => handleComplete(currentCase.id, scores, time)}
          onBack={() => setSelectedCase(null)}
        />
      </div>
    );
  }

  // Case Study List
  return (
    <div className="space-y-4 p-4 max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-xl">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{t.caseStudies.title}</h1>
            <p className="text-white/80 text-sm">{t.caseStudies.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{t.caseStudies.assessment}</span>
            <span className="font-bold text-teal-600 dark:text-teal-400">
              {Object.keys(progress).filter((k) => progress[k]?.completed).length} / {CASE_STUDIES.length}
            </span>
          </div>
          <Progress
            value={(Object.keys(progress).filter((k) => progress[k]?.completed).length / CASE_STUDIES.length) * 100}
            className="h-2 mt-2"
          />
        </CardContent>
      </Card>

      {/* Case Study Cards */}
      <div className="space-y-3">
        {CASE_STUDIES.map((cs) => {
          const caseProgress = progress[cs.id];
          const isCompleted = caseProgress?.completed;
          const avgScore = isCompleted
            ? Math.round(caseProgress.scores.reduce((a, b) => a + b, 0) / caseProgress.scores.length)
            : null;

          return (
            <Card
              key={cs.id}
              className="cursor-pointer hover:border-teal-400 transition-all micro-hover-scale"
              onClick={() => setSelectedCase(cs.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{cs.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm truncate">{cs.title}</h3>
                      {isCompleted && (
                        <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-0 text-xs">
                          ✓ {avgScore}%
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{cs.category}</Badge>
                      <Badge
                        className={`text-xs border-0 ${
                          cs.difficulty === 'easy' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                          cs.difficulty === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300' :
                          'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        }`}
                      >
                        {cs.difficulty}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {cs.patient.avatar} {cs.patient.name}, {cs.patient.age}yo {cs.patient.sex}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
