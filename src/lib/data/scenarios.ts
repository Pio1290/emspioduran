// TESDA EMS NC II Assessment Reviewer - Pre-Hospital Scenarios
// Interactive decision-tree scenarios for practical EMS training

export interface ScenarioChoice {
  text: string;
  nextStepId: string | null; // null = end
  isCorrect: boolean;
  feedback: string;
}

export interface ScenarioStep {
  id: string;
  narrative: string;
  choices: ScenarioChoice[];
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  initialStepId: string;
  steps: Record<string, ScenarioStep>;
  summary: string;
  keyLearningPoints: string[];
}

export const scenarios: Scenario[] = [
  // ==========================================
  // SCENARIO 1: Motor Vehicle Accident with Multiple Patients
  // ==========================================
  {
    id: 'mva-multi-patient',
    title: 'Motor Vehicle Accident – Multiple Casualties',
    description:
      'You respond to a two-vehicle collision on a busy highway. There are multiple patients with varying degrees of injury. Test your triage and patient assessment skills.',
    category: 'Trauma',
    difficulty: 'hard',
    initialStepId: 'mva-step1',
    steps: {
      'mva-step1': {
        id: 'mva-step1',
        narrative:
          'You arrive at the scene of a two-vehicle head-on collision on EDSA. Vehicle 1 has a single driver trapped behind the steering wheel, conscious and moaning. Vehicle 2 has three occupants: the driver is walking around, the front passenger is slumped against the dashboard, and a child in the back seat is crying. Traffic is still moving in adjacent lanes. What is your FIRST action?',
        choices: [
          {
            text: 'Rush to the trapped driver who appears most injured',
            nextStepId: 'mva-step2a',
            isCorrect: false,
            feedback:
              'Never rush into a scene without ensuring safety first. Moving traffic poses a significant hazard to you and your team. Scene safety is ALWAYS the first priority.',
          },
          {
            text: 'Ensure scene safety by requesting traffic control and donning PPE',
            nextStepId: 'mva-step2b',
            isCorrect: true,
            feedback:
              'Correct! Scene safety is always the first priority. Request traffic control, don appropriate PPE, and assess for additional hazards (fluids, fire risk, unstable vehicles) before approaching patients.',
          },
          {
            text: 'Start triaging all patients immediately',
            nextStepId: 'mva-step2a',
            isCorrect: false,
            feedback:
              'While triage is important, you must ensure scene safety first. Moving traffic and potential vehicle hazards must be addressed before patient contact.',
          },
        ],
      },
      'mva-step2a': {
        id: 'mva-step2a',
        narrative:
          'You approach the patients without securing the scene. While assessing the trapped driver, a passing vehicle nearly strikes your team. The situation is dangerous. What should you do now?',
        choices: [
          {
            text: 'Continue treating the trapped driver - he needs immediate help',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This is unsafe. You must secure the scene before providing care. Retreat to a safe area and wait for traffic control. You cannot help patients if you become a patient yourself.',
          },
          {
            text: 'Move your team to safety and request traffic control before continuing',
            nextStepId: 'mva-step2b',
            isCorrect: true,
            feedback:
              'Correct! Move your team to safety first. A dead or injured EMT cannot help anyone. Request traffic control, establish a safe zone, and then proceed with patient assessment.',
          },
        ],
      },
      'mva-step2b': {
        id: 'mva-step2b',
        narrative:
          'Scene is now safe. You have 4 patients: the trapped driver in Vehicle 1 (moaning, visible leg deformity, conscious), the walking driver from Vehicle 2 (minor cuts, walking), the front passenger in Vehicle 2 (slumped, unresponsive), and the child in the back seat (crying, visible bruises). How do you prioritize?',
        choices: [
          {
            text: 'Begin with the unresponsive passenger - use START triage principles',
            nextStepId: 'mva-step3b',
            isCorrect: true,
            feedback:
              'Correct! Using START triage: first separate walking wounded (Vehicle 2 driver → Green/Minor). Then rapidly assess remaining patients. The unresponsive passenger is the highest priority for immediate assessment (potentially Red/Immediate).',
          },
          {
            text: 'Treat the crying child first - children always take priority',
            nextStepId: 'mva-step3a',
            isCorrect: false,
            feedback:
              'While children require special attention, the fact that the child is crying indicates they are breathing and have a patent airway. The unresponsive patient takes priority as they may have life-threatening conditions requiring immediate intervention.',
          },
          {
            text: 'Ask the walking driver to help you triage the other patients',
            nextStepId: 'mva-step3b',
            isCorrect: true,
            feedback:
              'Good thinking! In START triage, the walking wounded (Green/Minor) can be directed to a designated area and can sometimes assist. The walking driver from Vehicle 2 is categorized as Minor (Green). Now rapidly assess the remaining patients.',
          },
        ],
      },
      'mva-step3a': {
        id: 'mva-step3a',
        narrative:
          'You approach the crying child first. The child has bruises but is breathing normally and conscious. Meanwhile, the unresponsive passenger has not been assessed. You realize the unresponsive patient may be deteriorating. What do you do?',
        choices: [
          {
            text: 'Quickly assess the child and move to the unresponsive passenger immediately',
            nextStepId: 'mva-step3b',
            isCorrect: true,
            feedback:
              'Correct! A rapid assessment of the child (who is crying = breathing, conscious) allows you to quickly move to the unresponsive patient who may have life-threatening conditions. The child can be categorized as Yellow (Delayed) or Green (Minor) and reassessed after addressing the critical patient.',
          },
          {
            text: 'Complete a full secondary assessment on the child before moving on',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'In a multiple patient scenario, spending time on a full secondary assessment of a stable patient while an unresponsive patient goes untreated is inappropriate. Rapid triage and moving to the most critical patient is the correct approach.',
          },
        ],
      },
      'mva-step3b': {
        id: 'mva-step3b',
        narrative:
          'You assess the unresponsive front passenger. She is not breathing. You position her airway with a head-tilt/chin-lift and she begins breathing at 8 breaths per minute. She has a weak radial pulse. You note significant facial trauma and suspect cervical spine injury. What is your next action?',
        choices: [
          {
            text: 'Maintain manual in-line stabilization, assist ventilations with BVM, and prepare for rapid extrication',
            nextStepId: 'mva-step4',
            isCorrect: true,
            feedback:
              'Correct! This patient has inadequate respirations (8/min is below normal), facial trauma, and suspected C-spine injury. Maintain manual in-line stabilization, assist ventilations with BVM and oxygen, and prepare for rapid extrication using a long spine board. This is a Red/Immediate patient.',
          },
          {
            text: 'Insert an OPA and apply a cervical collar, then continue triage',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While airway adjuncts and C-spine protection are important, this patient needs ventilatory assistance (only 8 breaths/min) and cannot be left to continue triaging others. This is a critical patient requiring immediate intervention and rapid transport.',
          },
        ],
      },
      'mva-step4': {
        id: 'mva-step4',
        narrative:
          'Your partner is managing the unresponsive passenger. You quickly assess the trapped driver who is conscious with a deformed right femur and the child who has bruises but normal vitals. Additional units arrive. You assign the trapped driver as Red (Immediate - femur fracture with potential hemorrhage) and the child as Green (Minor). What is your next priority?',
        choices: [
          {
            text: 'Begin treating all patients simultaneously',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'With additional units now on scene, coordination through the Incident Command System is essential. Treatment without coordination leads to chaos and missed patients.',
          },
          {
            text: 'Brief the incoming units, ensure ICS is established, and coordinate transport priorities',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Excellent! With additional resources, brief incoming units on the situation, ensure the Incident Commander is designated, and coordinate transport. Priority: 1) Unresponsive passenger (Red), 2) Trapped driver with femur fracture (Red), 3) Child (Green), 4) Walking driver (Green). Proper ICS and communication are essential in MCI management.',
          },
        ],
      },
    },
    summary:
      'This scenario tested scene safety, START triage, and incident command in a multiple casualty incident. Key lessons: always ensure scene safety before patient contact, use systematic triage (START), address life threats immediately, and coordinate through ICS when additional resources arrive.',
    keyLearningPoints: [
      'Scene safety is ALWAYS the first priority - never compromise provider safety',
      'Use START triage: separate walking wounded first (Green), then assess remaining patients',
      'Crying children are breathing children - unresponsive patients take priority',
      'In MCI, rapid triage replaces thorough individual assessments',
      'Establish ICS early and coordinate with incoming units',
      'Maintain C-spine precautions in trauma patients with significant mechanism of injury',
    ],
  },

  // ==========================================
  // SCENARIO 2: Cardiac Arrest in Public Place
  // ==========================================
  {
    id: 'cardiac-arrest-public',
    title: 'Cardiac Arrest in a Shopping Mall',
    description:
      'A middle-aged man collapses in a busy shopping mall. Bystanders are panicking. Test your cardiac arrest management and AED skills.',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    initialStepId: 'ca-step1',
    steps: {
      'ca-step1': {
        id: 'ca-step1',
        narrative:
          'You are off-duty at a shopping mall when you hear someone shout for help. A 55-year-old male has collapsed near the food court. A bystander says he was eating, grabbed his chest, and fell. The patient is unresponsive. What is your first action?',
        choices: [
          {
            text: 'Tap and shout to confirm unresponsiveness, then call for help and an AED',
            nextStepId: 'ca-step2',
            isCorrect: true,
            feedback:
              'Correct! Confirm unresponsiveness by tapping and shouting. Immediately call for help and request an AED. Early CPR and early defibrillation are the most important factors in cardiac arrest survival. Every minute without CPR and defibrillation decreases survival by 7-10%.',
          },
          {
            text: 'Immediately begin chest compressions without checking responsiveness',
            nextStepId: 'ca-step2',
            isCorrect: false,
            feedback:
              'While starting CPR quickly is important, you should first confirm the patient is truly unresponsive. A person who has simply fainted may not need CPR. Tap and shout first, then check for breathing and pulse.',
          },
          {
            text: 'Wait for on-duty EMS to arrive before intervening',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'As a trained EMS provider, you have a duty to act. Waiting for on-duty EMS delays life-saving interventions. Early CPR and defibrillation are critical for survival.',
          },
        ],
      },
      'ca-step2': {
        id: 'ca-step2',
        narrative:
          'The patient is confirmed unresponsive. You ask a bystander to call 911 and locate an AED. You check for breathing and pulse simultaneously for no more than 10 seconds. The patient is not breathing normally (only occasional gasps) and has no pulse. What do you do?',
        choices: [
          {
            text: 'Begin CPR starting with chest compressions (CAB sequence)',
            nextStepId: 'ca-step3',
            isCorrect: true,
            feedback:
              'Correct! This patient is in cardiac arrest. Begin CPR immediately using the CAB sequence (Compressions, Airway, Breathing) at a rate of 100-120 compressions per minute, depth of at least 2 inches for an adult. Agonal gasps do NOT count as normal breathing.',
          },
          {
            text: 'Begin CPR starting with rescue breaths (ABC sequence)',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'For cardiac arrest, the AHA recommends the CAB sequence (Compressions first). Starting with compressions ensures blood flow to the brain and heart immediately. Rescue breaths are important but compressions take priority in the initial sequence.',
          },
          {
            text: 'Give the patient a precordial thump before starting CPR',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'A precordial thump is no longer recommended for routine cardiac arrest management. It was previously considered for witnessed, monitored VF but has not shown consistent effectiveness. Begin CPR immediately instead.',
          },
        ],
      },
      'ca-step3': {
        id: 'ca-step3',
        narrative:
          'You have been performing CPR for about 2 minutes. A security guard arrives with an AED. You have a second rescuer available. What is the correct AED procedure?',
        choices: [
          {
            text: 'Stop CPR, turn on AED, attach pads, clear patient, allow analysis, and follow prompts',
            nextStepId: 'ca-step4',
            isCorrect: true,
            feedback:
              'Correct! The AED sequence: 1) Turn on AED, 2) Attach pads to bare chest, 3) Clear patient, 4) Allow analysis, 5) Follow prompts (shock if advised). Minimize the interruption in CPR while attaching pads.',
          },
          {
            text: 'Continue CPR while someone else sets up the AED, then stop for analysis',
            nextStepId: 'ca-step4',
            isCorrect: true,
            feedback:
              'This is also acceptable! Continue compressions while pads are being applied, then briefly stop for analysis. The key is minimizing hands-off time. The AED cannot analyze while compressions are being performed.',
          },
          {
            text: 'Apply the AED pads over the patient\'s clothing to save time',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'AED pads must be applied to bare, dry skin. Clothing, moisture, or medication patches can interfere with the AED\'s ability to analyze and deliver a shock. Quickly expose the chest.',
          },
        ],
      },
      'ca-step4': {
        id: 'ca-step4',
        narrative:
          'The AED analyzes and advises a shock. You clear the patient and deliver the shock. What is the immediate next step after the shock?',
        choices: [
          {
            text: 'Check for a pulse to see if the shock worked',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do NOT check for a pulse immediately after a shock. The heart needs time to reorganize. Resume CPR immediately for 2 minutes before re-analyzing. Pulse checks delay chest compressions and reduce survival.',
          },
          {
            text: 'Resume CPR immediately for 2 minutes before the AED re-analyzes',
            nextStepId: 'ca-step5',
            isCorrect: true,
            feedback:
              'Correct! After a shock, immediately resume CPR for 2 minutes. The AED will then re-analyze. Even if the shock converted the rhythm, the heart may not be effectively pumping yet, and CPR maintains perfusion.',
          },
          {
            text: 'Wait for the AED to automatically re-analyze without doing anything',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not wait passively. Resume CPR immediately after the shock. The AED is set to re-analyze after 2 minutes of CPR. Every second without chest compressions reduces the chance of survival.',
          },
        ],
      },
      'ca-step5': {
        id: 'ca-step5',
        narrative:
          'After 2 minutes of CPR, the AED re-analyzes and advises "No Shock." You check for a pulse and the patient has a strong pulse. He begins breathing spontaneously. EMS arrives. What should you do now?',
        choices: [
          {
            text: 'Place the patient in recovery position and monitor until EMS takes over',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! After ROSC (Return of Spontaneous Circulation), place the patient in the recovery position if breathing adequately, continue monitoring, and provide a handoff report to arriving EMS. Include: time of collapse, interventions performed, number of shocks delivered, and current patient status.',
          },
          {
            text: 'Continue CPR anyway just to be safe',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do NOT continue CPR on a patient with a pulse and spontaneous breathing. This can cause harm, including rib fractures and organ damage. If the patient has ROSC, monitor and support.',
          },
        ],
      },
    },
    summary:
      'This scenario covered the chain of survival for cardiac arrest: early recognition, early CPR (CAB sequence), early defibrillation (AED), and post-ROSC care. Key learning points include minimizing interruptions in CPR, proper AED use, and the importance of early intervention.',
    keyLearningPoints: [
      'Confirm unresponsiveness and call for help/AED immediately',
      'Begin CPR with compressions first (CAB sequence) at 100-120/min',
      'Agonal gasps are NOT normal breathing - treat as cardiac arrest',
      'Minimize interruptions in chest compressions',
      'After AED shock, resume CPR immediately for 2 minutes',
      'After ROSC, place patient in recovery position and monitor',
      'Every minute without CPR/defibrillation decreases survival by 7-10%',
    ],
  },

  // ==========================================
  // SCENARIO 3: Pediatric Respiratory Distress
  // ==========================================
  {
    id: 'pediatric-respiratory',
    title: 'Pediatric Respiratory Distress',
    description:
      'A 4-year-old child is in severe respiratory distress at home. The mother is frantic. Navigate through pediatric assessment and airway management.',
    category: 'Pediatrics',
    difficulty: 'hard',
    initialStepId: 'ped-step1',
    steps: {
      'ped-step1': {
        id: 'ped-step1',
        narrative:
          'You respond to a home where a 4-year-old child is in respiratory distress. The mother says the child has had a cold for 2 days and woke up tonight with a barking cough, difficulty breathing, and a hoarse voice. The child is sitting upright, leaning forward, with visible retractions and stridor. What condition should you suspect?',
        choices: [
          {
            text: 'Asthma attack',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Asthma typically presents with wheezing (not stridor), prolonged expiration, and a history of recurrent episodes. The barking cough, stridor, and hoarse voice are more characteristic of croup (laryngotracheobronchitis) or epiglottitis.',
          },
          {
            text: 'Croup (laryngotracheobronchitis)',
            nextStepId: 'ped-step2',
            isCorrect: true,
            feedback:
              'Correct! The barking cough, inspiratory stridor, hoarse voice, and retractions are classic signs of croup. However, you must also consider epiglottitis, which is a life-threatening emergency. The tripod position and distress level may suggest a more serious condition.',
          },
          {
            text: 'Foreign body aspiration',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While foreign body aspiration can cause stridor and respiratory distress, the gradual onset over 2 days with preceding cold symptoms makes croup more likely. Foreign body aspiration typically has a sudden onset.',
          },
        ],
      },
      'ped-step2': {
        id: 'ped-step2',
        narrative:
          'The child is in significant distress with severe retractions, nasal flaring, and stridor at rest. The SpO2 is 88%. The child is conscious but lethargic. What is your immediate management?',
        choices: [
          {
            text: 'Administer high-flow oxygen via non-rebreather mask and transport emergently',
            nextStepId: 'ped-step3',
            isCorrect: true,
            feedback:
              'Correct! This child has severe respiratory distress with hypoxemia (SpO2 88%). Administer high-flow oxygen, keep the child in a position of comfort (usually upright with parent), and transport emergently. Do NOT force the child to lie down, as this can worsen airway obstruction.',
          },
          {
            text: 'Use a tongue blade to examine the throat for epiglottitis',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER examine the throat of a child with suspected epiglottitis or severe upper airway obstruction with a tongue blade. This can trigger complete airway obstruction and death. If epiglottitis is suspected, do not agitate the child.',
          },
          {
            text: 'Give the child warm liquids to soothe the throat',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not give anything by mouth to a child in severe respiratory distress. There is a risk of aspiration, and the child\'s airway may be too compromised to swallow safely. Focus on oxygenation and transport.',
          },
        ],
      },
      'ped-step3': {
        id: 'ped-step3',
        narrative:
          'You are transporting the child with high-flow oxygen. The stridor is improving slightly but the child is still working hard to breathe. The mother asks if she can hold the child during transport. How do you respond?',
        choices: [
          {
            text: 'No, the child must be properly secured on the stretcher for safety',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While stretcher safety is important, forcing a distressed child to be separated from their parent can worsen respiratory distress significantly. In pediatrics, keeping the parent close (or holding the child if safely possible) often improves the child\'s respiratory effort by reducing anxiety.',
          },
          {
            text: 'Allow the mother to hold the child on the stretcher with both properly secured, maintaining the child\'s position of comfort',
            nextStepId: 'ped-step4',
            isCorrect: true,
            feedback:
              'Correct! Allow the mother to hold the child while ensuring both are safely secured for transport. The child should remain in their position of comfort (usually upright). Reducing the child\'s anxiety by keeping the parent close can improve respiratory effort. This is a key principle of pediatric EMS care.',
          },
        ],
      },
      'ped-step4': {
        id: 'ped-step4',
        narrative:
          'During transport, the child\'s respiratory status suddenly worsens. The stridor becomes quieter, the child appears more lethargic, and retractions are decreasing despite continued respiratory distress. What does this indicate?',
        choices: [
          {
            text: 'The child is improving - decreased stridor means the airway is opening',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This is a dangerous misinterpretation. Decreasing stridor with worsening mental status and decreasing retractions in the presence of continued distress indicates the child is tiring and the airway is becoming more obstructed, not less. This is a sign of impending respiratory failure.',
          },
          {
            text: 'The child is developing respiratory failure - prepare for BVM ventilation',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Quiet stridor with worsening mental status and decreased effort indicates the child is tiring and developing respiratory failure. The "quieting" of stridor is ominous - it means less air is moving through the narrowed airway. Prepare for BVM ventilation with oxygen and notify the receiving hospital. This child may need advanced airway management.',
          },
        ],
      },
    },
    summary:
      'This scenario covered pediatric respiratory emergencies, specifically croup vs. epiglottitis. Key learning points include recognizing signs of respiratory distress in children, appropriate oxygen delivery, allowing the parent to comfort the child, and recognizing the ominous sign of "quieting" respiratory distress indicating impending failure.',
    keyLearningPoints: [
      'Croup presents with barking cough, stridor, and hoarse voice',
      'Never examine the throat of a child with suspected epiglottitis',
      'Keep pediatric patients in their position of comfort (usually upright)',
      'Allow parents to stay with children to reduce anxiety and improve respiratory effort',
      'Decreasing stridor with worsening status = impending respiratory failure',
      '"Quieting" of respiratory sounds is an ominous sign, not improvement',
      'High-flow oxygen and rapid transport are priorities in severe pediatric respiratory distress',
    ],
  },

  // ==========================================
  // SCENARIO 4: Fall from Height with Suspected Spinal Injury
  // ==========================================
  {
    id: 'fall-spinal-injury',
    title: 'Fall from Height – Suspected Spinal Injury',
    description:
      'A worker has fallen from a construction scaffold. Navigate through spinal immobilization and trauma assessment in a suspected spinal cord injury.',
    category: 'Trauma',
    difficulty: 'medium',
    initialStepId: 'fall-step1',
    steps: {
      'fall-step1': {
        id: 'fall-step1',
        narrative:
          'You respond to a construction site where a 35-year-old male worker has fallen approximately 4 meters from a scaffold. He is lying supine on the ground, conscious and complaining of severe neck and back pain. He says he cannot feel or move his legs. Coworkers are gathered around. What is your first action after ensuring scene safety?',
        choices: [
          {
            text: 'Immediately apply a cervical collar and assess the patient',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Before applying a cervical collar, you must first manually stabilize the head and neck. Manual in-line stabilization should be the very first intervention for a patient with suspected spinal injury, before any collar or device is applied.',
          },
          {
            text: 'Manually stabilize the head and neck in a neutral position while your partner assesses ABCs',
            nextStepId: 'fall-step2',
            isCorrect: true,
            feedback:
              'Correct! Manual in-line stabilization is the first intervention for suspected spinal injury. Maintain stabilization while your partner assesses the patient\'s ABCs. Do not apply traction—just prevent movement. A cervical collar will be applied after initial assessment.',
          },
          {
            text: 'Log roll the patient onto a long spine board immediately',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Log rolling and spinal immobilization should not be done before completing the primary assessment. Manual stabilization first, then assess ABCs, then immobilize. Premature movement could worsen the injury.',
          },
        ],
      },
      'fall-step2': {
        id: 'fall-step2',
        narrative:
          'While maintaining manual in-line stabilization, your partner reports: the patient is alert and oriented, breathing at 16 breaths/min, radial pulse is 90 bpm and strong, BP is 110/70 mmHg. The patient complains of neck pain (7/10), mid-back pain (8/10), and cannot move or feel his legs. What is your next step?',
        choices: [
          {
            text: 'Apply a cervical collar and complete a rapid trauma assessment',
            nextStepId: 'fall-step3',
            isCorrect: true,
            feedback:
              'Correct! With ABCs stable, apply a properly sized cervical collar while maintaining manual stabilization. Then perform a rapid trauma assessment (head-to-toe) looking for DCAP-BTLS. The inability to move or feel the legs suggests spinal cord injury, making thorough assessment and proper immobilization critical.',
          },
          {
            text: 'Skip the cervical collar since manual stabilization is sufficient',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Manual stabilization alone is not sufficient for transport. A cervical collar must be applied to provide continued stabilization, especially during movement and transport. However, manual stabilization must be maintained until the collar is fully secured.',
          },
          {
            text: 'Focus only on the neck and back since that is the chief complaint',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'A fall from 4 meters is a significant mechanism of injury. You must perform a complete rapid trauma assessment (head-to-toe). The patient may have additional injuries (internal bleeding, fractures, organ damage) that are not immediately apparent due to the spinal cord injury masking pain.',
          },
        ],
      },
      'fall-step3': {
        id: 'fall-step3',
        narrative:
          'During the rapid trauma assessment, you find: deformity and tenderness at T12-L1, loss of sensation below the waist, absent motor function in both legs, and a rigid abdomen. BP is now 90/60 mmHg with a heart rate of 56 bpm. What type of shock is this patient developing?',
        choices: [
          {
            text: 'Hypovolemic shock from internal bleeding',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While internal bleeding should always be considered in trauma, the combination of bradycardia (HR 56) with hypotension is characteristic of neurogenic shock, not hypovolemic shock. Hypovolemic shock typically presents with tachycardia, not bradycardia.',
          },
          {
            text: 'Neurogenic shock due to loss of sympathetic tone from spinal cord injury',
            nextStepId: 'fall-step4',
            isCorrect: true,
            feedback:
              'Correct! Neurogenic shock presents with hypotension, bradycardia, and warm/dry skin below the level of injury due to loss of sympathetic nervous system tone. The vasodilation causes relative hypovolemia. The rigid abdomen could also indicate internal injury, so both neurogenic and hemorrhagic shock must be considered.',
          },
          {
            text: 'Cardiogenic shock from cardiac contusion',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While a fall from height could cause cardiac contusion, the clinical picture (spinal cord injury signs, bradycardia, warm skin) is more consistent with neurogenic shock. Cardiac contusion would typically present with arrhythmias and elevated cardiac enzymes.',
          },
        ],
      },
      'fall-step4': {
        id: 'fall-step4',
        narrative:
          'You suspect neurogenic shock with possible concurrent hemorrhagic shock. How should you manage this patient during transport?',
        choices: [
          {
            text: 'Immobilize on a long spine board, initiate IV fluids cautiously, and transport to a trauma center',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Immobilize the patient on a long spine board with full spinal motion restriction. Initiate IV access and administer fluids cautiously—enough to maintain perfusion but avoid over-resuscitation. Transport emergently to a trauma center with neurosurgical capability. Monitor vital signs frequently. Consider that both neurogenic and hemorrhagic shock may coexist.',
          },
          {
            text: 'Administer large volumes of IV fluids to aggressively raise blood pressure',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Aggressive fluid resuscitation is not appropriate in neurogenic shock. While some fluid is needed, excessive fluids can worsen spinal cord edema and do not address the underlying problem (loss of sympathetic tone). Vasopressors may be needed in the hospital setting. Careful fluid titration is key.',
          },
        ],
      },
    },
    summary:
      'This scenario covered spinal injury management from a fall, including manual in-line stabilization, cervical collar application, recognition of neurogenic shock, and appropriate transport decisions. The key is maintaining spinal precautions throughout while recognizing the unique presentation of neurogenic shock.',
    keyLearningPoints: [
      'Manual in-line stabilization is the FIRST intervention for suspected spinal injury',
      'Maintain manual stabilization until a cervical collar is fully applied and secured',
      'Fall from height = significant mechanism requiring full trauma assessment',
      'Neurogenic shock: hypotension + bradycardia + warm/dry skin (loss of sympathetic tone)',
      'Hypovolemic shock: hypotension + tachycardia (differentiate from neurogenic)',
      'Both neurogenic and hemorrhagic shock can coexist in trauma patients',
      'Administer IV fluids cautiously in neurogenic shock—avoid over-resuscitation',
      'Transport to a trauma center with neurosurgical capability',
    ],
  },

  // ==========================================
  // SCENARIO 5: Diabetic Emergency
  // ==========================================
  {
    id: 'diabetic-emergency',
    title: 'Diabetic Emergency at Home',
    description:
      'An elderly diabetic patient is found confused at home. Navigate through diabetic emergency assessment and management.',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    initialStepId: 'diab-step1',
    steps: {
      'diab-step1': {
        id: 'diab-step1',
        narrative:
          'You respond to the home of a 68-year-old female with a history of diabetes. Her husband called 911 because she woke up confused and agitated this morning. She is diaphoretic, tremulous, and cannot follow simple commands. Her husband says she took her usual insulin dose last night but did not eat dinner because she felt nauseous. What is the most likely diagnosis?',
        choices: [
          {
            text: 'Hyperglycemia (high blood sugar)',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The rapid onset of confusion, diaphoresis, and tremors, combined with insulin use without eating, is classic for hypoglycemia, not hyperglycemia. Hyperglycemia typically has a more gradual onset with polyuria, polydipsia, and Kussmaul respirations.',
          },
          {
            text: 'Hypoglycemia (low blood sugar)',
            nextStepId: 'diab-step2',
            isCorrect: true,
            feedback:
              'Correct! The combination of altered mental status, diaphoresis, tremors, and the history of insulin without food intake strongly suggests hypoglycemia. This is a medical emergency that requires immediate treatment. Blood glucose should be checked to confirm.',
          },
          {
            text: 'Stroke',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While stroke can cause altered mental status, the diaphoresis, tremors, and the clear precipitating factor (insulin without food) make hypoglycemia much more likely. However, stroke should remain in the differential diagnosis until hypoglycemia is confirmed and treated.',
          },
        ],
      },
      'diab-step2': {
        id: 'diab-step2',
        narrative:
          'You confirm the blood glucose is 38 mg/dL. The patient is conscious but confused and cannot swallow safely. What is the appropriate treatment?',
        choices: [
          {
            text: 'Administer oral glucose gel applied to the buccal mucosa',
            nextStepId: 'diab-step3',
            isCorrect: true,
            feedback:
              'Correct! For a patient with altered mental status who cannot safely swallow, oral glucose gel can be applied to the buccal mucosa (between the cheek and gum) where it can be absorbed. Do NOT give oral liquids or food to a patient who cannot protect their airway. If IV access is available, D50 (25g dextrose) should be administered IV.',
          },
          {
            text: 'Give her a glass of orange juice to drink',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This patient cannot swallow safely (confused, cannot follow commands). Giving oral liquids to a patient who cannot protect their airway risks aspiration, which can be fatal. Use buccal glucose gel or IV dextrose instead.',
          },
          {
            text: 'Administer insulin to counteract the high blood sugar',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The blood glucose is 38 mg/dL—this is severely LOW, not high. Insulin would further lower blood sugar and could be fatal. This is a hypoglycemic emergency requiring glucose/dextrose, not insulin.',
          },
        ],
      },
      'diab-step3': {
        id: 'diab-step3',
        narrative:
          'After buccal glucose and IV dextrose administration, the patient\'s mental status improves. She is now alert and oriented, and her blood glucose is 92 mg/dL. She says she feels much better. What should you do now?',
        choices: [
          {
            text: 'Let her stay home since she feels better now',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Even though the patient has improved, she should be strongly encouraged to go to the hospital. The underlying cause of the hypoglycemic episode needs to be evaluated, her insulin regimen may need adjustment, and there is a risk of recurrence. She also needs to eat a meal to maintain her blood sugar.',
          },
          {
            text: 'Encourage transport to the hospital for evaluation, have her eat if possible, and advise follow-up',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Even after improvement, encourage hospital evaluation to determine the cause, adjust medications if needed, and prevent recurrence. Have the patient eat a complex carbohydrate meal. Document the event, including the blood glucose reading, treatment given, and patient response. Advise the husband on recognizing hypoglycemia signs.',
          },
        ],
      },
    },
    summary:
      'This scenario covered hypoglycemia recognition and management. The classic presentation of altered mental status, diaphoresis, and tremors with a history of insulin use without food intake should immediately raise suspicion for hypoglycemia. Always check blood glucose and treat accordingly. Patients who improve after treatment still need hospital evaluation.',
    keyLearningPoints: [
      'Hypoglycemia presents with rapid onset: confusion, diaphoresis, tremors, tachycardia',
      'Blood glucose <60 mg/dL = hypoglycemia requiring treatment',
      'Never give oral substances to patients who cannot swallow safely',
      'Buccal glucose gel or IV dextrose (D50) for patients who cannot swallow',
      'Insulin without food intake is a common cause of hypoglycemia',
      'Even after improvement, patients need hospital evaluation and dietary intake',
      'Document blood glucose, treatment given, and patient response',
    ],
  },

  // ==========================================
  // SCENARIO 6: Heat Stroke During Outdoor Event
  // ==========================================
  {
    id: 'heat-stroke-event',
    title: 'Heat Stroke During an Outdoor Festival',
    description:
      'During a hot summer festival in Manila, a participant collapses. Navigate through heat emergency assessment and differentiate heat exhaustion from heat stroke.',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    initialStepId: 'heat-step1',
    steps: {
      'heat-step1': {
        id: 'heat-step1',
        narrative:
          'You are providing medical standby at the "Pista sa Nayon" festival in Quezon City. The temperature is 38°C (100°F) with high humidity. A 22-year-old male participant collapses near the stage. He is confused, his skin is hot and dry, and he is not sweating despite the heat. His pulse is rapid. What condition should you suspect?',
        choices: [
          {
            text: 'Heat exhaustion – he needs rest and cool fluids',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Heat exhaustion typically presents with profuse sweating, weakness, nausea, and normal mental status. The absence of sweating (anhidrosis) with confusion and hot/dry skin is the hallmark of heat STROKE, which is far more dangerous and requires aggressive treatment.',
          },
          {
            text: 'Heat stroke – this is a life-threatening emergency',
            nextStepId: 'heat-step2',
            isCorrect: true,
            feedback:
              'Correct! Hot, dry skin with altered mental status in a hot environment is heat stroke until proven otherwise. Heat stroke is life-threatening with a mortality rate that can exceed 50% if not treated promptly. The body\'s thermoregulatory system has failed.',
          },
          {
            text: 'Heat cramps – he needs salt and water',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Heat cramps present with painful muscle spasms (usually in the legs or abdomen) in a person who is otherwise alert and sweating normally. Altered mental status and hot/dry skin indicate heat stroke, not cramps.',
          },
        ],
      },
      'heat-step2': {
        id: 'heat-step2',
        narrative:
          'You suspect heat stroke. His rectal temperature reads 41.5°C (107°F). He is confused but breathing adequately. What is your immediate treatment priority?',
        choices: [
          {
            text: 'Move him to shade, remove clothing, and begin aggressive cooling immediately',
            nextStepId: 'heat-step3',
            isCorrect: true,
            feedback:
              'Correct! Immediate aggressive cooling is the most important treatment for heat stroke. Move to a cool area, remove clothing, and initiate cold water immersion if available (gold standard). If immersion is not available, apply cold wet sheets with fanning, and place ice packs on the neck, axillae, and groin. Cool as rapidly as possible—every minute counts.',
          },
          {
            text: 'Give him cold water to drink to cool from the inside',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This patient is confused and may aspirate if given oral fluids. Never give oral fluids to a patient with altered mental status. External cooling is the priority. IV fluids can be administered for hydration.',
          },
          {
            text: 'Wait for the ambulance to arrive before starting treatment',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Delay in cooling increases mortality significantly. Begin cooling immediately while waiting for transport. The "golden hour" for heat stroke cooling starts at the time of collapse. Every minute of delay worsens outcomes.',
          },
        ],
      },
      'heat-step3': {
        id: 'heat-step3',
        narrative:
          'You are actively cooling the patient with cold wet sheets, ice packs, and fanning. His mental status is slowly improving. IV access has been established and NS is running. During transport, his temperature drops to 38.5°C (101°F). What should you do now?',
        choices: [
          {
            text: 'Continue aggressive cooling until his temperature is normal (37°C)',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not over-cool! Stop active cooling measures when the core temperature reaches approximately 38-39°C (100-102°F) to prevent hypothermia. Continued cooling below this point can cause shivering, vasoconstriction, and dangerous hypothermia.',
          },
          {
            text: 'Reduce cooling measures and monitor temperature to prevent hypothermia',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! When core temperature reaches 38-39°C, reduce or stop active cooling to prevent overshoot hypothermia. Continue monitoring vital signs, maintain IV fluids, and reassess frequently. The patient still needs hospital evaluation for potential organ damage from heat stroke (rhabdomyolysis, renal failure, liver damage, DIC).',
          },
        ],
      },
    },
    summary:
      'This scenario covered heat emergency management, focusing on differentiating heat exhaustion from heat stroke. Heat stroke is characterized by hot/dry skin and altered mental status with core temperature >40°C. Aggressive cooling is the most important intervention, and cooling should be stopped at 38-39°C to prevent hypothermia.',
    keyLearningPoints: [
      'Heat stroke = hot/dry skin + altered mental status + core temp >40°C',
      'Heat exhaustion = profuse sweating + normal mental status',
      'Cold water immersion is the gold standard for heat stroke cooling',
      'Never give oral fluids to patients with altered mental status',
      'Begin cooling immediately—do not wait for transport',
      'Stop active cooling at 38-39°C to prevent hypothermia',
      'Heat stroke can cause multi-organ damage (rhabdomyolysis, renal failure, DIC)',
      'In the Philippines, heat emergencies are common during summer (March-May)',
    ],
  },

  // ==========================================
  // SCENARIO 7: Choking at a Restaurant
  // ==========================================
  {
    id: 'choking-restaurant',
    title: 'Choking Emergency at a Restaurant',
    description:
      'A patron at a restaurant is choking on food. Navigate through the assessment and management of a foreign body airway obstruction.',
    category: 'Airway Management',
    difficulty: 'easy',
    initialStepId: 'choke-step1',
    steps: {
      'choke-step1': {
        id: 'choke-step1',
        narrative:
          'You are having dinner at a restaurant when a woman at a nearby table suddenly stands up, clutches her throat, and appears distressed. She cannot speak or cough effectively. What should you do?',
        choices: [
          {
            text: 'Ask her "Are you choking?" and if she nods, ask "Can you speak?"',
            nextStepId: 'choke-step2',
            isCorrect: true,
            feedback:
              'Correct! First confirm the emergency. If the patient can speak or cough forcefully, encourage them to continue coughing. If they cannot speak, cough, or breathe, this is a severe airway obstruction requiring immediate intervention.',
          },
          {
            text: 'Give her a glass of water to help wash down the food',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Never give water or fluids to someone who is choking. This can worsen the obstruction by pushing the foreign body deeper or causing aspiration. Water does not dissolve food obstructing the airway.',
          },
          {
            text: 'Perform a blind finger sweep of her mouth',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Never perform a blind finger sweep. You could push the foreign body deeper into the airway. Finger sweeps are only performed if you can see the object and can safely remove it.',
          },
        ],
      },
      'choke-step2': {
        id: 'choke-step2',
        narrative:
          'The woman confirms she is choking by nodding but cannot speak or make sounds. She is conscious but becoming increasingly distressed. What is the correct intervention?',
        choices: [
          {
            text: 'Perform abdominal thrusts (Heimlich maneuver)',
            nextStepId: 'choke-step3',
            isCorrect: true,
            feedback:
              'Correct! For a conscious adult with severe airway obstruction, perform abdominal thrusts (Heimlich maneuver). Stand behind the patient, place your fist just above the navel (thumb side in), grasp with the other hand, and deliver quick upward thrusts. Continue until the object is expelled or the patient becomes unconscious.',
          },
          {
            text: 'Perform back blows first, then abdominal thrusts',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Back blows are recommended for infants (5 back blows alternating with 5 chest thrusts), but for conscious adults, abdominal thrusts (Heimlich maneuver) are the standard intervention. Some guidelines do suggest alternating back blows and abdominal thrusts, but abdominal thrusts are the primary technique for adults.',
          },
          {
            text: 'Lay her down and begin CPR',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'CPR is not indicated for a conscious patient. The patient is still conscious and abdominal thrusts can be effective. CPR is initiated only if the patient becomes unconscious.',
          },
        ],
      },
      'choke-step3': {
        id: 'choke-step3',
        narrative:
          'After several abdominal thrusts, the piece of food is dislodged and the woman can breathe again. She is coughing but breathing normally. She appears shaken but is now speaking. What should you do now?',
        choices: [
          {
            text: 'Encourage her to seek medical evaluation to ensure no complications',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Even after a successful choking resolution, the patient should be evaluated by medical professionals. Complications from abdominal thrusts can include rib fractures, gastric or esophageal rupture, and internal organ damage. Additionally, foreign body fragments may remain in the airway. Encourage EMS evaluation or ED visit.',
          },
          {
            text: 'Tell her she is fine and does not need further care',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Abdominal thrusts can cause serious internal injuries (rib fractures, organ damage). A medical evaluation is recommended to rule out complications. Additionally, there may be residual foreign body material in the airway.',
          },
        ],
      },
    },
    summary:
      'This scenario covered the management of foreign body airway obstruction (choking). Key steps include recognizing the universal choking sign, distinguishing between mild and severe obstruction, performing abdominal thrusts for conscious adults, and recommending medical evaluation after resolution.',
    keyLearningPoints: [
      'Universal choking sign: clutching the throat',
      'Mild obstruction: patient can cough/speak → encourage coughing',
      'Severe obstruction: patient cannot speak/cough → abdominal thrusts',
      'Abdominal thrusts: fist above navel, quick upward thrusts',
      'If patient becomes unconscious: begin CPR (check mouth before giving breaths)',
      'Never give fluids to a choking person',
      'Never perform blind finger sweeps',
      'Recommend medical evaluation after resolution (risk of internal injury)',
    ],
  },

  // ==========================================
  // SCENARIO 8: Severe Allergic Reaction (Anaphylaxis)
  // ==========================================
  {
    id: 'anaphylaxis-severe',
    title: 'Severe Allergic Reaction – Anaphylaxis',
    description:
      'A person at a picnic develops a severe allergic reaction after a bee sting. Navigate through anaphylaxis recognition and management.',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    initialStepId: 'ana-step1',
    steps: {
      'ana-step1': {
        id: 'ana-step1',
        narrative:
          'You are at a company picnic when a coworker is stung by a bee on the arm. Within minutes, she develops widespread hives, complains of throat tightness, and begins wheezing. She says she is allergic to bee stings but left her EpiPen at home. Her breathing is becoming increasingly labored. What condition is this?',
        choices: [
          {
            text: 'Mild allergic reaction – give antihistamines and observe',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This is NOT a mild reaction. The combination of skin involvement (hives), respiratory compromise (throat tightness, wheezing), and a known allergy indicates anaphylaxis—a severe, life-threatening allergic reaction involving multiple organ systems. This requires immediate treatment with epinephrine.',
          },
          {
            text: 'Anaphylaxis – this requires immediate epinephrine administration',
            nextStepId: 'ana-step2',
            isCorrect: true,
            feedback:
              'Correct! This is anaphylaxis: a severe allergic reaction with skin (hives), respiratory (throat tightness, wheezing), and potentially cardiovascular involvement. Epinephrine is the FIRST-LINE treatment and must be administered immediately. Delay in epinephrine administration is associated with fatal outcomes.',
          },
          {
            text: 'Asthma attack triggered by the bee sting',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While the wheezing could suggest asthma, the combination of hives, throat tightness, and bee sting exposure in a known allergic individual is classic for anaphylaxis. Anaphylaxis must be treated first with epinephrine, which also treats the bronchospasm.',
          },
        ],
      },
      'ana-step2': {
        id: 'ana-step2',
        narrative:
          'You recognize this as anaphylaxis. You have an EpiPen available from the first aid kit. What is the correct way to administer epinephrine via auto-injector?',
        choices: [
          {
            text: 'Inject into the deltoid muscle of the arm',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While the deltoid is a common injection site, the anterolateral thigh (vastus lateralis) is the recommended site for epinephrine auto-injector administration. The thigh muscle provides faster and more consistent absorption.',
          },
          {
            text: 'Inject into the anterolateral thigh, press firmly for 3-10 seconds, then massage the site',
            nextStepId: 'ana-step3',
            isCorrect: true,
            feedback:
              'Correct! The EpiPen should be injected into the anterolateral thigh (can be done through clothing if necessary). Press firmly until the auto-injector activates (click), hold for 3-10 seconds (per manufacturer instructions), then remove and massage the injection site for 10 seconds to enhance absorption.',
          },
          {
            text: 'Inject into the buttock muscle for deepest penetration',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The buttock is not recommended for epinephrine auto-injector use. The anterolateral thigh is the preferred site due to consistent absorption and ease of access.',
          },
        ],
      },
      'ana-step3': {
        id: 'ana-step3',
        narrative:
          'You administer the epinephrine. After a few minutes, the patient\'s breathing has somewhat improved but she still has significant wheezing, throat tightness, and hives. Her BP is 88/54 mmHg. What is your next action?',
        choices: [
          {
            text: 'Administer a second dose of epinephrine and call for immediate transport',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! If symptoms do not improve significantly within 5-15 minutes, a second dose of epinephrine may be administered. The hypotension (BP 88/54) and persistent respiratory symptoms indicate ongoing anaphylaxis. Also place the patient supine with legs elevated (for shock), administer supplemental oxygen, and arrange immediate transport to the ED.',
          },
          {
            text: 'Wait longer for the epinephrine to take full effect',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The patient has persistent anaphylaxis with hypotension and respiratory compromise. While epinephrine takes effect within minutes, the ongoing severe symptoms and low blood pressure warrant a second dose and immediate transport. Do not delay further treatment.',
          },
          {
            text: 'Give her an antihistamine instead of more epinephrine',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Antihistamines (like diphenhydramine) are a SECOND-LINE treatment for anaphylaxis, not a replacement for epinephrine. Epinephrine is the only first-line treatment and the only medication proven to prevent fatal anaphylaxis. Antihistamines can be given as adjunctive therapy but never replace epinephrine.',
          },
        ],
      },
    },
    summary:
      'This scenario covered anaphylaxis recognition and management. Anaphylaxis involves multiple organ systems and requires immediate epinephrine as first-line treatment. A second dose may be needed if symptoms persist. Key steps: epinephrine IM → supine position with leg elevation → oxygen → second epinephrine if needed → rapid transport.',
    keyLearningPoints: [
      'Anaphylaxis = multi-organ allergic reaction (skin + respiratory ± cardiovascular)',
      'Epinephrine is the ONLY first-line treatment for anaphylaxis',
      'Administer epinephrine IM into the anterolateral thigh',
      'Auto-injector: press firmly, hold 3-10 seconds, massage site',
      'Can give a second dose of epinephrine if symptoms persist after 5-15 minutes',
      'Place patient supine with legs elevated for shock',
      'Antihistamines are adjunctive, not a replacement for epinephrine',
      'Known allergy + exposure + symptoms = treat immediately, don\'t delay',
    ],
  },

  // ==========================================
  // SCENARIO 9: Active Seizure Management
  // ==========================================
  {
    id: 'active-seizure',
    title: 'Active Seizure Management',
    description:
      'A student has an active seizure in a classroom. Navigate through seizure assessment and post-seizure management.',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    initialStepId: 'seiz-step1',
    steps: {
      'seiz-step1': {
        id: 'seiz-step1',
        narrative:
          'You respond to a school where a 16-year-old student is actively seizing in a classroom. The teacher says the student has a history of epilepsy but this seizure is lasting longer than usual—over 4 minutes. The student is on the floor with tonic-clonic activity, cyanotic around the lips, and has bitten his tongue. What is your FIRST priority?',
        choices: [
          {
            text: 'Try to restrain the student to prevent injury',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER restrain a seizing patient. This can cause fractures, dislocations, and muscle/tendon injuries. Protect the patient from injury by moving dangerous objects away and cushioning the head, but do not restrain.',
          },
          {
            text: 'Place a bite block or wallet in the mouth to prevent tongue biting',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER place anything in the mouth of a seizing patient. This outdated practice can cause broken teeth, airway obstruction, and injury to the provider. The tongue may already be bitten—further intervention to the mouth is dangerous.',
          },
          {
            text: 'Protect the patient from injury, position to maintain airway, and note the time',
            nextStepId: 'seiz-step2',
            isCorrect: true,
            feedback:
              'Correct! During an active seizure: 1) Protect from injury (move objects, cushion head), 2) Position on side if possible (to allow drainage and maintain airway), 3) Note the time the seizure started and its characteristics. Do NOT restrain or place anything in the mouth. This seizure lasting >5 minutes is status epilepticus, a life-threatening emergency.',
          },
        ],
      },
      'seiz-step2': {
        id: 'seiz-step2',
        narrative:
          'The seizure has been ongoing for over 5 minutes. The student is still having tonic-clonic activity and remains cyanotic. The teacher says his usual seizures last 1-2 minutes. What condition is this and what is the treatment priority?',
        choices: [
          {
            text: 'Status epilepticus – this requires immediate transport and benzodiazepine administration if available',
            nextStepId: 'seiz-step3',
            isCorrect: true,
            feedback:
              'Correct! Status epilepticus is defined as a seizure lasting >5 minutes or two or more seizures without full recovery between them. It is life-threatening and requires immediate treatment. Benzodiazepines (diazepam, midazolam, lorazepam) are the first-line treatment. High-flow oxygen should be administered and airway maintained. Rapid transport is essential.',
          },
          {
            text: 'This is just a longer-than-usual seizure – continue observing',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'A seizure lasting over 5 minutes is status epilepticus and is a medical emergency. Continued seizure activity causes brain damage from hypoxia, excitotoxicity, and metabolic derangement. This requires immediate intervention, not observation.',
          },
        ],
      },
      'seiz-step3': {
        id: 'seiz-step3',
        narrative:
          'The seizure activity has stopped. The student is now in the postictal phase—unresponsive, breathing shallowly at 8 breaths/min, and has frothy secretions in the mouth. What should you do?',
        choices: [
          {
            text: 'Place in recovery position, suction secretions, assist ventilations with BVM if needed, and transport',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! In the postictal phase: place the patient in the recovery position (left lateral), suction secretions to clear the airway, assist ventilations with BVM if respiratory effort is inadequate, administer high-flow oxygen, and transport to the hospital. Monitor closely as recurrent seizures are possible. Perform a full assessment to identify the cause.',
          },
          {
            text: 'Wake the patient up by shaking them vigorously',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not attempt to forcefully wake a postictal patient. They will gradually regain consciousness. Focus on airway management and ventilation support. Vigorous shaking could cause injury and does not help the patient recover faster.',
          },
        ],
      },
    },
    summary:
      'This scenario covered seizure management including: protecting the patient during active seizure, recognizing status epilepticus (>5 minutes), and managing the postictal phase. Never restrain or place objects in the mouth of a seizing patient. Status epilepticus requires immediate treatment with benzodiazepines and rapid transport.',
    keyLearningPoints: [
      'During active seizure: protect from injury, position on side, note time',
      'NEVER restrain a seizing patient',
      'NEVER place anything in the mouth during a seizure',
      'Status epilepticus = seizure >5 minutes (life-threatening emergency)',
      'Benzodiazepines are first-line treatment for status epilepticus',
      'Postictal phase: recovery position, suction, assist ventilation if needed',
      'Monitor for recurrent seizures',
      'Document seizure characteristics (type, duration, body parts involved)',
    ],
  },

  // ==========================================
  // SCENARIO 10: Childbirth Emergency
  // ==========================================
  {
    id: 'childbirth-emergency',
    title: 'Emergency Childbirth in the Field',
    description:
      'A pregnant woman in active labor is about to deliver. Navigate through emergency childbirth management in the pre-hospital setting.',
    category: 'Obstetric Emergencies',
    difficulty: 'hard',
    initialStepId: 'birth-step1',
    steps: {
      'birth-step1': {
        id: 'birth-step1',
        narrative:
          'You respond to the home of a 29-year-old woman who is 39 weeks pregnant and in active labor. Her husband called 911 because the baby is coming fast. Upon arrival, you see the baby\'s head crowning at the vaginal opening. The mother is in severe pain with contractions every 2 minutes. What is your immediate action?',
        choices: [
          {
            text: 'Attempt to delay delivery until the ambulance arrives with more equipment',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do NOT attempt to delay delivery when the head is crowning. Delivery is imminent and cannot be stopped. Attempting to delay can cause injury to the mother and baby. Prepare for delivery with the equipment you have.',
          },
          {
            text: 'Prepare for delivery: position the mother, create a clean field, and support the perineum',
            nextStepId: 'birth-step2',
            isCorrect: true,
            feedback:
              'Correct! When the head is crowning, delivery is imminent. Position the mother on her back with knees bent and legs apart. Create a clean field with sterile drapes if available. Support the perineum with gentle pressure to slow delivery and reduce tearing. Prepare your delivery kit.',
          },
          {
            text: 'Try to push the baby back in until you reach the hospital',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER attempt to push the baby back in. This can cause serious injury to both mother and baby, including umbilical cord prolapse, head trauma, and hemorrhage. Allow the delivery to proceed naturally while providing support.',
          },
        ],
      },
      'birth-step2': {
        id: 'birth-step2',
        narrative:
          'The baby\'s head delivers. You note the umbilical cord is NOT wrapped around the neck. What is your next immediate action?',
        choices: [
          {
            text: 'Suction the baby\'s mouth and nose, then check for nuchal cord',
            nextStepId: 'birth-step3',
            isCorrect: true,
            feedback:
              'Correct! After the head delivers: 1) Check for umbilical cord around the neck (nuchal cord) – slip it over the head if present. 2) Suction the mouth first, then the nose (to clear secretions before the first breath). 3) Then guide delivery of the shoulders. The anterior shoulder delivers with gentle downward traction, then upward traction for the posterior shoulder.',
          },
          {
            text: 'Immediately pull the baby out by the head',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Never pull the baby out. Gentle guidance is needed, not forceful extraction. Aggressive traction can cause brachial plexus injury, clavicle fracture, or neck injury. Allow the shoulders to deliver with gentle guidance.',
          },
          {
            text: 'Clamp and cut the umbilical cord immediately',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The umbilical cord should not be cut immediately after the head delivers. The baby must be fully delivered first. Also, delayed cord clamping (1-3 minutes) is recommended to allow additional blood flow to the baby.',
          },
        ],
      },
      'birth-step3': {
        id: 'birth-step3',
        narrative:
          'The baby is delivered. You dry and stimulate the baby. The baby is crying vigorously, has good muscle tone, and is pink with blue extremities (APGAR considerations). The cord is still pulsating. What do you do next?',
        choices: [
          {
            text: 'Clamp and cut the cord immediately, then focus on the mother',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Delayed cord clamping is recommended. Wait 1-3 minutes for the cord to stop pulsating before clamping. This allows additional blood transfusion to the baby, improving iron stores. While waiting, keep the baby warm and at the level of the placenta.',
          },
          {
            text: 'Keep the baby warm, delay cord clamping for 1-3 minutes, and monitor the mother for placental delivery',
            nextStepId: 'birth-step4',
            isCorrect: true,
            feedback:
              'Correct! After delivery: 1) Dry and warm the baby, 2) Keep the baby at the level of the placenta, 3) Delay cord clamping 1-3 minutes, 4) Monitor the mother for signs of placental separation (gush of blood, cord lengthening, uterine firming). Never pull on the cord to deliver the placenta—allow it to deliver naturally.',
          },
        ],
      },
      'birth-step4': {
        id: 'birth-step4',
        narrative:
          'The placenta delivers approximately 10 minutes after the baby. You notice moderate bleeding from the vagina. The mother\'s uterus feels soft and boggy. What should you do?',
        choices: [
          {
            text: 'Perform uterine massage to encourage contraction and reduce bleeding',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! A soft, boggy uterus with bleeding indicates uterine atony—the most common cause of postpartum hemorrhage. Firm uterine massage (rub the fundus in a circular motion) stimulates contraction and reduces bleeding. Place the baby at the breast (nursing stimulates oxytocin release and uterine contraction). Monitor for excessive bleeding and transport promptly.',
          },
          {
            text: 'Apply direct pressure to the vagina to stop the bleeding',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Direct pressure on the vagina is not the appropriate treatment for uterine atony. The bleeding is coming from the uterus, not an external wound. Uterine massage is the correct first intervention. If bleeding continues despite massage, IV fluids and rapid transport are needed.',
          },
        ],
      },
    },
    summary:
      'This scenario covered emergency childbirth management: preparing for delivery, managing the delivery of the head (checking for nuchal cord, suctioning), gentle shoulder delivery, newborn care (delayed cord clamping, warming), and managing postpartum hemorrhage with uterine massage.',
    keyLearningPoints: [
      'When the head is crowning, delivery cannot be stopped—prepare for it',
      'After head delivers: check for nuchal cord, suction mouth then nose',
      'Gentle downward traction for anterior shoulder, upward for posterior',
      'Never pull the baby out forcefully—gentle guidance only',
      'Delayed cord clamping (1-3 minutes) improves neonatal outcomes',
      'Dry and warm the baby immediately after delivery',
      'Uterine atony (soft, boggy uterus) is the most common cause of postpartum hemorrhage',
      'Uterine massage and breastfeeding stimulate oxytocin and reduce bleeding',
      'Never pull the cord to deliver the placenta—allow natural delivery',
    ],
  },
];
