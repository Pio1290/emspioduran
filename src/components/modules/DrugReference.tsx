'use client';

import { useState, useMemo, useSyncExternalStore } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Pill,
  Search,
  LayoutGrid,
  List,
  Heart,
  Bookmark,
  BookmarkCheck,
  AlertCircle,
  Info,
  Stethoscope,
  ChevronDown,
} from 'lucide-react';

type DrugCategory = 'Cardiac' | 'Respiratory' | 'Analgesic' | 'Neurological' | 'Antidote' | 'Other';

interface DrugEntry {
  name: string;
  genericName: string;
  brandNames: string;
  classification: string;
  category: DrugCategory;
  indications: string[];
  contraindications: string[];
  route: string;
  adultDose: string;
  pediatricDose: string;
  sideEffects: string[];
  specialNotes: string;
}

const DRUGS: DrugEntry[] = [
  {
    name: 'Epinephrine',
    genericName: 'Epinephrine',
    brandNames: 'Adrenalin, EpiPen',
    classification: 'Sympathomimetic / Vasopressor',
    category: 'Cardiac',
    indications: ['Cardiac arrest (VF/pVT/asystole)', 'Anaphylaxis', 'Severe asthma (not responding to albuterol)', 'Symptomatic bradycardia'],
    contraindications: ['No absolute contraindications in cardiac arrest', 'Use caution in hypertension', 'Do not use with MAO inhibitors'],
    route: 'IV/IO, IM, Subcutaneous, Endotracheal',
    adultDose: 'Cardiac arrest: 1 mg IV/IO every 3-5 min; Anaphylaxis: 0.3-0.5 mg IM',
    pediatricDose: 'Cardiac arrest: 0.01 mg/kg IV/IO; Anaphylaxis: 0.01 mg/kg IM (max 0.5 mg)',
    sideEffects: ['Tachycardia', 'Hypertension', 'Palpitations', 'Anxiety', 'Tremor', 'Headache'],
    specialNotes: 'First-line for anaphylaxis. IM injection preferred for anaphylaxis (anterolateral thigh). High-dose epinephrine is no longer recommended.',
  },
  {
    name: 'Naloxone (Narcan)',
    genericName: 'Naloxone Hydrochloride',
    brandNames: 'Narcan',
    classification: 'Opioid Antagonist',
    category: 'Antidote',
    indications: ['Suspected opioid overdose', 'Respiratory depression from opioids', 'Altered mental status with suspected opioid use'],
    contraindications: ['Known hypersensitivity to naloxone'],
    route: 'IV, IM, Intranasal, IO, Endotracheal',
    adultDose: '0.4-2 mg IV/IM/IN; may repeat every 2-3 min; titrate to respiratory effort',
    pediatricDose: '0.1 mg/kg IV/IO/IM; may repeat as needed',
    sideEffects: ['Opioid withdrawal symptoms', 'Agitation', 'Nausea/vomiting', 'Tachycardia', 'Hypertension'],
    specialNotes: 'Always titrate to respiratory effort, not consciousness. Patient may relapse into respiratory depression. Half-life shorter than many opioids.',
  },
  {
    name: 'Nitroglycerin',
    genericName: 'Nitroglycerin',
    brandNames: 'Nitrostat, Nitro-Bid',
    classification: 'Vasodilator / Antianginal',
    category: 'Cardiac',
    indications: ['Chest pain (suspected angina/MI)', 'Pulmonary edema associated with CHF'],
    contraindications: ['Systolic BP < 90 mmHg', 'Recent PDE5 inhibitor use (Viagra, Cialis — within 24-48 hrs)', 'Right ventricular infarction', 'Severe aortic stenosis'],
    route: 'Sublingual (tablet or spray)',
    adultDose: '0.4 mg SL every 5 min up to 3 doses; reassess BP before each dose',
    pediatricDose: 'Not typically used in pediatrics',
    sideEffects: ['Hypotension', 'Headache', 'Dizziness', 'Flushing', 'Reflex tachycardia'],
    specialNotes: 'Always check BP before administration. Keep patient supine. Can cause severe hypotension if given with PDE5 inhibitors.',
  },
  {
    name: 'Aspirin',
    genericName: 'Acetylsalicylic Acid',
    brandNames: 'Bayer, Ecotrin',
    classification: 'Antiplatelet / NSAID',
    category: 'Cardiac',
    indications: ['Suspected acute coronary syndrome (ACS)', 'Chest pain of cardiac origin'],
    contraindications: ['Known aspirin allergy', 'Active GI bleeding', 'Children with viral illness (Reye syndrome risk)'],
    route: 'Oral (chewed)',
    adultDose: '162-325 mg chewed (non-enteric coated preferred)',
    pediatricDose: 'Not routinely used in EMS pediatrics for cardiac indications',
    sideEffects: ['GI upset', 'Bleeding', 'Allergic reaction', 'Nausea'],
    specialNotes: 'Should be given early in suspected MI. Chewed, not swallowed whole. Enteric-coated is less effective in acute settings.',
  },
  {
    name: 'Albuterol',
    genericName: 'Albuterol Sulfate',
    brandNames: 'ProAir, Proventil, Ventolin',
    classification: 'Bronchodilator (Beta-2 Agonist)',
    category: 'Respiratory',
    indications: ['Bronchospasm / Asthma', 'COPD exacerbation', 'Hyperkalemia (adjunct)', 'Anaphylaxis with respiratory symptoms'],
    contraindications: ['Known hypersensitivity'],
    route: 'Nebulized, MDI with spacer',
    adultDose: '2.5-5 mg via nebulizer; 4-8 puffs via MDI with spacer; may repeat continuously',
    pediatricDose: '2.5 mg via nebulizer; 4-8 puffs via MDI with spacer',
    sideEffects: ['Tachycardia', 'Tremor', 'Nervousness', 'Headache', 'Hypokalemia', 'Palpitations'],
    specialNotes: 'Can be given continuously for severe bronchospasm. Monitor heart rate. May cause hypokalemia with repeated doses.',
  },
  {
    name: 'Glucose (Oral)',
    genericName: 'Dextrose (Oral)',
    brandNames: 'Glutose, Insta-Glucose',
    classification: 'Antihypoglycemic',
    category: 'Other',
    indications: ['Hypoglycemia (blood glucose < 60 mg/dL)', 'Altered mental status with suspected hypoglycemia'],
    contraindications: ['Unconscious patient (aspiration risk)', 'Inability to swallow'],
    route: 'Oral',
    adultDose: '15-20 g oral glucose; recheck blood sugar in 15 min; repeat if needed',
    pediatricDose: '15 g oral glucose (if conscious and able to swallow)',
    sideEffects: ['Nausea', 'Choking risk if unable to swallow'],
    specialNotes: 'ONLY for conscious patients who can protect their airway. For unconscious patients, use IV dextrose or IM glucagon.',
  },
  {
    name: 'Activated Charcoal',
    genericName: 'Activated Charcoal',
    brandNames: 'Actidose-Aqua, CharcoAid',
    classification: 'GI Decontaminant',
    category: 'Antidote',
    indications: ['Ingestion of certain poisons (within 1 hour of ingestion)', 'Drug overdose'],
    contraindications: ['Altered mental status (aspiration risk)', 'Caustic ingestion (acids/alkalis)', 'Hydrocarbon ingestion', 'Patients unable to protect airway'],
    route: 'Oral (via NG tube if necessary)',
    adultDose: '25-100 g orally',
    pediatricDose: '1 g/kg orally (max 50 g)',
    sideEffects: ['Nausea', 'Vomiting', 'Constipation', 'Black stools', 'Aspiration (dangerous)'],
    specialNotes: 'Most effective within 1 hour of ingestion. Not all substances bind to charcoal. Airway protection is the priority. Not routinely recommended anymore.',
  },
  {
    name: 'Nitrous Oxide',
    genericName: 'Nitrous Oxide',
    brandNames: 'Entonox (50% N2O/50% O2)',
    classification: 'Analgesic / Anxiolytic',
    category: 'Analgesic',
    indications: ['Moderate pain management', 'Musculoskeletal pain', 'Burn pain', 'Labor pain'],
    contraindications: ['Pneumothorax', 'Bowel obstruction', 'Middle ear barotrauma', 'Head injury with increased ICP', 'Decompression sickness'],
    route: 'Inhalation (self-administered)',
    adultDose: 'Self-administered via demand-valve mask; 50% N2O / 50% O2 mixture',
    pediatricDose: 'Self-administered; same mixture; child must be able to hold mask',
    sideEffects: ['Dizziness', 'Nausea', 'Vomiting', 'Sedation', 'Diffusion hypoxia'],
    specialNotes: 'Patient self-administers — if they become too sedated, they drop the mask. Always use with at least 50% oxygen. Must be able to follow instructions.',
  },
  {
    name: 'Oxygen',
    genericName: 'Oxygen',
    brandNames: 'Medical Oxygen',
    classification: 'Gas / Supplemental',
    category: 'Respiratory',
    indications: ['Hypoxemia', 'Respiratory distress', 'Shock', 'Trauma', 'Carbon monoxide poisoning', 'Cardiac emergencies'],
    contraindications: ['No absolute contraindications in emergency settings', 'Use caution in COPD patients (risk of CO2 retention)'],
    route: 'Nasal cannula, Simple mask, Non-rebreather, Bag-valve mask',
    adultDose: 'Nasal cannula: 1-6 L/min (24-44%); Simple mask: 6-10 L/min (40-60%); NRB: 10-15 L/min (80-95%)',
    pediatricDose: 'Same flow rates; use pediatric masks; blow-by for infants who cannot tolerate mask',
    sideEffects: ['Drying of mucous membranes', 'CO2 retention in COPD', 'Oxygen toxicity (prolonged high flow)'],
    specialNotes: 'Always humidify when possible. NRB mask is the best option for high-concentration delivery. Titrate to SpO2 ≥ 94%.',
  },
  {
    name: 'Diphenhydramine (Benadryl)',
    genericName: 'Diphenhydramine HCl',
    brandNames: 'Benadryl',
    classification: 'Antihistamine (H1 Blocker)',
    category: 'Other',
    indications: ['Allergic reactions', 'Anaphylaxis (adjunct to epinephrine)', 'Dystonic reactions', 'Motion sickness', 'Mild sedation'],
    contraindications: ['Known hypersensitivity', 'Narrow-angle glaucoma', 'Urinary retention', 'MAO inhibitor use'],
    route: 'IV, IM, Oral',
    adultDose: '25-50 mg IV/IM; may repeat every 4-6 hours',
    pediatricDose: '1 mg/kg IV/IM (max 50 mg)',
    sideEffects: ['Drowsiness', 'Dry mouth', 'Dizziness', 'Blurred vision', 'Urinary retention', 'Paradoxical excitation in children'],
    specialNotes: 'Second-line for anaphylaxis after epinephrine. Does NOT replace epinephrine. May cause significant drowsiness.',
  },
  {
    name: 'Atropine',
    genericName: 'Atropine Sulfate',
    brandNames: 'AtroPen',
    classification: 'Anticholinergic / Parasympatholytic',
    category: 'Cardiac',
    indications: ['Symptomatic bradycardia', 'Organophosphate poisoning', 'Nerve agent exposure'],
    contraindications: ['Glaucoma', 'Obstructive uropathy', 'GI obstruction'],
    route: 'IV, IO, IM, Endotracheal',
    adultDose: 'Bradycardia: 1 mg IV; repeat every 3-5 min (max 3 mg); Organophosphate: 2-4 mg IV',
    pediatricDose: 'Bradycardia: 0.02 mg/kg IV/IO (min 0.1 mg, max 0.5 mg single dose)',
    sideEffects: ['Tachycardia', 'Dry mouth', 'Dilated pupils', 'Urinary retention', 'Confusion', 'Fever'],
    specialNotes: 'No longer recommended for routine use in PEA/asystole. Doses < 0.1 mg in children can cause paradoxical bradycardia.',
  },
  {
    name: 'Amiodarone',
    genericName: 'Amiodarone HCl',
    brandNames: 'Cordarone, Nexterone',
    classification: 'Antiarrhythmic (Class III)',
    category: 'Cardiac',
    indications: ['Ventricular fibrillation (VF)', 'Pulseless ventricular tachycardia (pVT)', 'Wide-complex tachycardia with pulse'],
    contraindications: ['Cardiac arrest — no absolute contraindications', 'With pulse: 2nd/3rd degree AV block', 'Sinus bradycardia', 'Iodine allergy'],
    route: 'IV, IO',
    adultDose: 'Cardiac arrest: 300 mg IV/IO first dose, 150 mg second dose; With pulse: 150 mg IV over 10 min',
    pediatricDose: '5 mg/kg IV/IO bolus for VF/pVT (max 300 mg)',
    sideEffects: ['Hypotension', 'Bradycardia', 'Prolonged QT', 'Heart block', 'Phlebitis', 'Nausea'],
    specialNotes: 'First-line antiarrhythmic for VF/pVT per ACLS. Dilute for peripheral administration. Can cause significant hypotension.',
  },
  {
    name: 'Adenosine',
    genericName: 'Adenosine',
    brandNames: 'Adenocard',
    classification: 'Antiarrhythmic',
    category: 'Cardiac',
    indications: ['Stable narrow-complex regular tachycardia (SVT)', 'Regular wide-complex tachycardia (unknown origin)'],
    contraindications: ['2nd or 3rd degree AV block', 'Sick sinus syndrome', 'Atrial fibrillation/flutter', 'Asthma (relative)'],
    route: 'IV (rapid push)',
    adultDose: '6 mg rapid IV push; if no response in 2 min: 12 mg rapid IV push; may repeat 12 mg once',
    pediatricDose: '0.1 mg/kg rapid IV push (max 6 mg first dose); second dose 0.2 mg/kg (max 12 mg)',
    sideEffects: ['Transient asystole (expected)', 'Flushing', 'Chest discomfort', 'Dyspnea', 'Lightheadedness'],
    specialNotes: 'Must be given as RAPID IV push followed by immediate 20 mL saline flush. Very short half-life (<10 seconds). Warn patient about brief discomfort.',
  },
  {
    name: 'Lidocaine',
    genericName: 'Lidocaine HCl',
    brandNames: 'Xylocaine',
    classification: 'Antiarrhythmic (Class IB) / Local Anesthetic',
    category: 'Cardiac',
    indications: ['VF/pVT (alternative to amiodarone)', 'Local anesthesia for procedures'],
    contraindications: ['2nd/3rd degree AV block without pacemaker', 'Adams-Stokes syndrome', 'Hypersensitivity to amide anesthetics'],
    route: 'IV, IO, Local infiltration',
    adultDose: 'Cardiac arrest: 1-1.5 mg/kg IV; repeat 0.5-0.75 mg/kg every 5-10 min (max 3 mg/kg)',
    pediatricDose: '1 mg/kg IV/IO; repeat as needed',
    sideEffects: ['CNS toxicity (seizures, confusion)', 'Hypotension', 'Bradycardia', 'Numbness/tingling', 'Tremor'],
    specialNotes: 'Alternative to amiodarone for VF/pVT. Reduce dose in elderly and patients with liver disease. Watch for CNS toxicity signs.',
  },
  {
    name: 'Fentanyl',
    genericName: 'Fentanyl Citrate',
    brandNames: 'Sublimaze',
    classification: 'Opioid Analgesic',
    category: 'Analgesic',
    indications: ['Severe acute pain', 'Chest pain (if morphine contraindicated)', 'Procedural sedation (adjunct)', 'Trauma pain management'],
    contraindications: ['Hypotension', 'Respiratory depression', 'Known hypersensitivity', 'MAO inhibitor use within 14 days'],
    route: 'IV, IM, Intranasal, Transdermal',
    adultDose: '25-100 mcg IV; titrate to effect; may repeat every 5-10 min',
    pediatricDose: '1-2 mcg/kg IV; titrate to effect',
    sideEffects: ['Respiratory depression', 'Hypotension', 'Sedation', 'Nausea/vomiting', 'Chest wall rigidity (high doses, rapid push)', 'Bradycardia'],
    specialNotes: 'Less histamine release than morphine (less hypotension). Chest wall rigidity risk with rapid high-dose IV push. Have naloxone readily available.',
  },
  {
    name: 'Morphine',
    genericName: 'Morphine Sulfate',
    brandNames: 'MS Contin, Duramorph',
    classification: 'Opioid Analgesic',
    category: 'Analgesic',
    indications: ['Severe pain', 'Chest pain (unresponsive to nitroglycerin)', 'Acute pulmonary edema (CHF)'],
    contraindications: ['Hypotension', 'Respiratory depression', 'Head injury with increased ICP', 'Known hypersensitivity', 'MAO inhibitor use'],
    route: 'IV, IM',
    adultDose: '2-4 mg IV; titrate to effect; may repeat every 5-15 min',
    pediatricDose: '0.05-0.1 mg/kg IV; titrate to effect',
    sideEffects: ['Respiratory depression', 'Hypotension', 'Sedation', 'Nausea/vomiting', 'Histamine release (flushing, itching)', 'Constipation'],
    specialNotes: 'Causes histamine release which can worsen hypotension. Always check BP before and after administration. Have naloxone available.',
  },
  {
    name: 'Midazolam (Versed)',
    genericName: 'Midazolam HCl',
    brandNames: 'Versed',
    classification: 'Benzodiazepine',
    category: 'Neurological',
    indications: ['Status epilepticus / Seizures', 'Procedural sedation', 'Chemical restraint (agitation)', 'Anxiety'],
    contraindications: ['Known hypersensitivity', 'Acute narrow-angle glaucoma', 'Severe respiratory depression', 'Shock'],
    route: 'IV, IM, Intranasal, Rectal',
    adultDose: 'Seizures: 2.5-5 mg IV; Sedation: 1-2 mg IV; IM: 5 mg',
    pediatricDose: '0.05-0.1 mg/kg IV (max 2 mg); IM: 0.1-0.15 mg/kg (max 5 mg); Intranasal: 0.2 mg/kg',
    sideEffects: ['Respiratory depression', 'Sedation', 'Hypotension', 'Amnesia', 'Paradoxical agitation', 'Hiccups'],
    specialNotes: 'Short-acting benzodiazepine. May cause significant respiratory depression, especially when combined with opioids. Have reversal agent (flumazenil) available.',
  },
  {
    name: 'Diazepam (Valium)',
    genericName: 'Diazepam',
    brandNames: 'Valium, Diastat',
    classification: 'Benzodiazepine',
    category: 'Neurological',
    indications: ['Status epilepticus / Seizures', 'Muscle spasms', 'Anxiety', 'Alcohol withdrawal', 'Sedation'],
    contraindications: ['Known hypersensitivity', 'Severe respiratory depression', 'Acute narrow-angle glaucoma', 'Myasthenia gravis'],
    route: 'IV, IM, Rectal, Oral',
    adultDose: 'Seizures: 5-10 mg IV; may repeat every 10-15 min (max 30 mg)',
    pediatricDose: '0.1-0.3 mg/kg IV (max 5 mg per dose); Rectal: 0.5 mg/kg',
    sideEffects: ['Sedation', 'Respiratory depression', 'Hypotension', 'Dizziness', 'Amnesia', 'Dependence'],
    specialNotes: 'Longer acting than midazolam. IM absorption is erratic and unreliable. Rectal route (Diastat) useful for seizures in children when IV not available.',
  },
  {
    name: 'Ondansetron (Zofran)',
    genericName: 'Ondansetron HCl',
    brandNames: 'Zofran',
    classification: 'Anti-emetic (5-HT3 Antagonist)',
    category: 'Other',
    indications: ['Nausea and vomiting', 'Prevention of chemotherapy-induced emesis', 'Motion sickness'],
    contraindications: ['Known hypersensitivity', 'Prolonged QT interval', 'Use with apomorphine'],
    route: 'IV, IM, Oral (dissolving tablet)',
    adultDose: '4 mg IV/IM; may repeat once; ODT: 4-8 mg',
    pediatricDose: '0.1 mg/kg IV (max 4 mg)',
    sideEffects: ['Headache', 'Dizziness', 'Constipation', 'Prolonged QT interval', 'Drowsiness'],
    specialNotes: 'Excellent anti-emetic with minimal sedation. Can cause QT prolongation — avoid in patients with known prolonged QT. ODT form dissolves on tongue.',
  },
  {
    name: 'Ibuprofen',
    genericName: 'Ibuprofen',
    brandNames: 'Advil, Motrin',
    classification: 'NSAID',
    category: 'Analgesic',
    indications: ['Mild to moderate pain', 'Fever', 'Inflammation', 'Musculoskeletal pain'],
    contraindications: ['Active GI bleeding', 'Renal impairment', 'Third trimester pregnancy', 'Known hypersensitivity to NSAIDs', 'Aspirin-sensitive asthma'],
    route: 'Oral',
    adultDose: '200-800 mg orally every 6-8 hours (max 1200 mg/day OTC)',
    pediatricDose: '5-10 mg/kg orally every 6-8 hours (max 40 mg/kg/day)',
    sideEffects: ['GI upset', 'GI bleeding', 'Renal impairment', 'Dizziness', 'Rash', 'Fluid retention'],
    specialNotes: 'Take with food to reduce GI upset. Not for patients with active bleeding or renal problems. Anti-inflammatory in addition to analgesic.',
  },
  {
    name: 'Acetaminophen',
    genericName: 'Acetaminophen',
    brandNames: 'Tylenol',
    classification: 'Analgesic / Antipyretic',
    category: 'Analgesic',
    indications: ['Mild to moderate pain', 'Fever', 'Headache', 'Non-inflammatory pain'],
    contraindications: ['Known hypersensitivity', 'Severe hepatic impairment', 'Chronic alcohol use (relative)'],
    route: 'Oral, Rectal',
    adultDose: '325-1000 mg every 4-6 hours (max 4 g/day; 3 g/day in elderly)',
    pediatricDose: '10-15 mg/kg every 4-6 hours (max 75 mg/kg/day, 5 doses/day)',
    sideEffects: ['Hepatotoxicity (overdose)', 'Rash (rare)', 'GI upset (rare)'],
    specialNotes: 'Safer on the stomach than NSAIDs. Overdose can cause fatal hepatic necrosis. No anti-inflammatory properties. Most common drug involved in overdose.',
  },
];

const CATEGORY_COLORS: Record<DrugCategory, { bg: string; text: string; border: string; badge: string }> = {
  Cardiac: {
    bg: 'bg-rose-50 dark:bg-rose-900/10',
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-300 dark:border-rose-700',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  },
  Respiratory: {
    bg: 'bg-blue-50 dark:bg-blue-900/10',
    text: 'text-blue-700 dark:text-blue-400',
    border: 'border-blue-300 dark:border-blue-700',
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  },
  Analgesic: {
    bg: 'bg-green-50 dark:bg-green-900/10',
    text: 'text-green-700 dark:text-green-400',
    border: 'border-green-300 dark:border-green-700',
    badge: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  },
  Neurological: {
    bg: 'bg-purple-50 dark:bg-purple-900/10',
    text: 'text-purple-700 dark:text-purple-400',
    border: 'border-purple-300 dark:border-purple-700',
    badge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  },
  Antidote: {
    bg: 'bg-amber-50 dark:bg-amber-900/10',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-300 dark:border-amber-700',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  },
  Other: {
    bg: 'bg-teal-50 dark:bg-teal-900/10',
    text: 'text-teal-700 dark:text-teal-400',
    border: 'border-teal-300 dark:border-teal-700',
    badge: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
  },
};

const CATEGORIES: DrugCategory[] = ['Cardiac', 'Respiratory', 'Analgesic', 'Neurological', 'Antidote', 'Other'];

const BOOKMARKS_KEY = 'ems-drug-bookmarks';

function loadBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(BOOKMARKS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveBookmarks(bookmarks: string[]) {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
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

export function DrugReference() {
  const mounted = useMounted();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DrugCategory | 'All'>('All');
  const [viewMode, setViewMode] = useState<'detailed' | 'quick'>('detailed');
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadBookmarks();
  });
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const toggleBookmark = (drugName: string) => {
    setBookmarks((prev) => {
      const newBookmarks = prev.includes(drugName)
        ? prev.filter((n) => n !== drugName)
        : [...prev, drugName];
      saveBookmarks(newBookmarks);
      return newBookmarks;
    });
  };

  const filteredDrugs = useMemo(() => {
    let drugs = DRUGS;

    if (showBookmarksOnly) {
      drugs = drugs.filter((d) => bookmarks.includes(d.name));
    }

    if (selectedCategory !== 'All') {
      drugs = drugs.filter((d) => d.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      drugs = drugs.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.genericName.toLowerCase().includes(q) ||
          d.brandNames.toLowerCase().includes(q) ||
          d.classification.toLowerCase().includes(q)
      );
    }

    return drugs;
  }, [searchQuery, selectedCategory, showBookmarksOnly, bookmarks]);

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 shadow-lg shadow-teal-500/30">
          <Pill className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-700 bg-clip-text text-transparent">
          EMS Drug Reference
        </h1>
        <p className="text-muted-foreground text-sm">
          Quick reference for {DRUGS.length} essential EMS medications
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, brand, or classification..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 ems-search-glow"
        />
      </div>

      {/* Category Filter Tabs */}
      <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as DrugCategory | 'All')}>
        <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/50 p-1">
          <TabsTrigger value="All" className="text-xs flex-1 min-w-[50px]">All</TabsTrigger>
          {CATEGORIES.map((cat) => {
            const colors = CATEGORY_COLORS[cat];
            return (
              <TabsTrigger
                key={cat}
                value={cat}
                className="text-xs flex-1 min-w-[50px]"
              >
                {cat}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>

      {/* View Mode & Bookmarks Toggle */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'detailed' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('detailed')}
            className={viewMode === 'detailed' ? 'bg-gradient-to-r from-teal-600 to-emerald-700 text-white' : ''}
          >
            <List className="h-4 w-4 mr-1" /> Detailed
          </Button>
          <Button
            variant={viewMode === 'quick' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('quick')}
            className={viewMode === 'quick' ? 'bg-gradient-to-r from-teal-600 to-emerald-700 text-white' : ''}
          >
            <LayoutGrid className="h-4 w-4 mr-1" /> Quick Dose
          </Button>
        </div>
        <Button
          variant={showBookmarksOnly ? 'default' : 'outline'}
          size="sm"
          onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
          className={showBookmarksOnly ? 'bg-amber-500 text-white' : ''}
        >
          {showBookmarksOnly ? <BookmarkCheck className="h-4 w-4 mr-1" /> : <Bookmark className="h-4 w-4 mr-1" />}
          {showBookmarksOnly ? `Bookmarked (${bookmarks.length})` : 'Bookmarks'}
        </Button>
      </div>

      {/* Quick Dose View */}
      {viewMode === 'quick' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredDrugs.length === 0 ? (
            <div className="col-span-full text-center py-8">
              <Pill className="h-12 w-12 mx-auto text-muted-foreground/30 mb-2" />
              <p className="text-muted-foreground text-sm">No medications found</p>
              <p className="text-muted-foreground/60 text-xs mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredDrugs.map((drug) => {
              const colors = CATEGORY_COLORS[drug.category];
              return (
                <Card
                  key={drug.name}
                  className={`border ${colors.border} ${colors.bg} ems-card-hover-lift cursor-pointer relative overflow-hidden`}
                  onClick={() => setViewMode('detailed')}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-sm">{drug.name}</span>
                          <Badge className={`text-[10px] ${colors.badge}`}>{drug.category}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{drug.brandNames}</p>
                      </div>
                      <div
                        onClick={(e) => { e.stopPropagation(); toggleBookmark(drug.name); }}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); toggleBookmark(drug.name); } }}
                        role="button"
                        tabIndex={0}
                        className="flex-shrink-0 p-1 cursor-pointer hover:bg-muted/30 rounded-md transition-colors"
                      >
                        {bookmarks.includes(drug.name) ? (
                          <BookmarkCheck className="h-4 w-4 text-amber-500" />
                        ) : (
                          <Bookmark className="h-4 w-4 text-muted-foreground/40" />
                        )}
                      </div>
                    </div>
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs">
                        <Stethoscope className="h-3 w-3 text-teal-500 flex-shrink-0" />
                        <span className="truncate"><span className="font-medium">Route:</span> {drug.route}</span>
                      </div>
                      <div className="flex items-start gap-1.5 text-xs">
                        <span className="text-teal-500 font-bold flex-shrink-0">A:</span>
                        <span className="line-clamp-2">{drug.adultDose}</span>
                      </div>
                      <div className="flex items-start gap-1.5 text-xs">
                        <span className="text-emerald-500 font-bold flex-shrink-0">P:</span>
                        <span className="line-clamp-2">{drug.pediatricDose}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      )}

      {/* Detailed View */}
      {viewMode === 'detailed' && (
        <div className="space-y-2">
          {filteredDrugs.length === 0 ? (
            <div className="text-center py-8">
              <Pill className="h-12 w-12 mx-auto text-muted-foreground/30 mb-2" />
              <p className="text-muted-foreground text-sm">No medications found</p>
              <p className="text-muted-foreground/60 text-xs mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <Accordion type="multiple" className="space-y-2">
              {filteredDrugs.map((drug) => {
                const colors = CATEGORY_COLORS[drug.category];
                return (
                  <AccordionItem
                    key={drug.name}
                    value={drug.name}
                    className={`border rounded-xl ${colors.border} overflow-hidden`}
                  >
                    <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30">
                      <div className="flex items-center gap-3 text-left flex-1 min-w-0">
                        <div className={`p-2 rounded-lg ${colors.badge} flex-shrink-0`}>
                          <Pill className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm">{drug.name}</span>
                            <Badge className={`text-[10px] ${colors.badge}`}>{drug.category}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{drug.brandNames} — {drug.classification}</p>
                        </div>
                        <div
                          onClick={(e) => { e.stopPropagation(); toggleBookmark(drug.name); }}
                          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); toggleBookmark(drug.name); } }}
                          role="button"
                          tabIndex={0}
                          className="flex-shrink-0 p-1.5 cursor-pointer hover:bg-muted/30 rounded-md transition-colors"
                        >
                          {bookmarks.includes(drug.name) ? (
                            <BookmarkCheck className="h-5 w-5 text-amber-500" />
                          ) : (
                            <Bookmark className="h-5 w-5 text-muted-foreground/40" />
                          )}
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4 space-y-3">
                      {/* Generic / Brand */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 rounded-lg bg-muted/30">
                          <p className="text-xs text-muted-foreground font-medium">Generic Name</p>
                          <p className="text-sm">{drug.genericName}</p>
                        </div>
                        <div className="p-2 rounded-lg bg-muted/30">
                          <p className="text-xs text-muted-foreground font-medium">Brand Names</p>
                          <p className="text-sm">{drug.brandNames}</p>
                        </div>
                      </div>

                      {/* Classification */}
                      <div className="p-2 rounded-lg bg-muted/30">
                        <p className="text-xs text-muted-foreground font-medium">Classification</p>
                        <p className="text-sm">{drug.classification}</p>
                      </div>

                      {/* Indications */}
                      <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/10">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Heart className="h-3.5 w-3.5 text-emerald-500" />
                          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Indications</p>
                        </div>
                        <ul className="space-y-0.5">
                          {drug.indications.map((ind, i) => (
                            <li key={i} className="text-sm flex items-start gap-1.5">
                              <span className="text-emerald-500 mt-1">•</span>
                              {ind}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Contraindications */}
                      <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-900/10">
                        <div className="flex items-center gap-1.5 mb-1">
                          <AlertCircle className="h-3.5 w-3.5 text-rose-500" />
                          <p className="text-xs font-medium text-rose-700 dark:text-rose-400">Contraindications</p>
                        </div>
                        <ul className="space-y-0.5">
                          {drug.contraindications.map((con, i) => (
                            <li key={i} className="text-sm flex items-start gap-1.5">
                              <span className="text-rose-500 mt-1">•</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Route & Dosing */}
                      <div className="space-y-2">
                        <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-900/10">
                          <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-0.5">Route</p>
                          <p className="text-sm">{drug.route}</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-900/10 border border-teal-200 dark:border-teal-800">
                            <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-0.5">
                              <span className="font-bold">Adult Dose</span>
                            </p>
                            <p className="text-sm">{drug.adultDose}</p>
                          </div>
                          <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800">
                            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mb-0.5">
                              <span className="font-bold">Pediatric Dose</span>
                            </p>
                            <p className="text-sm">{drug.pediatricDose}</p>
                          </div>
                        </div>
                      </div>

                      {/* Side Effects */}
                      <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/10">
                        <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1">Side Effects</p>
                        <div className="flex flex-wrap gap-1.5">
                          {(drug.sideEffects ?? []).map((se, i) => (
                            <Badge key={i} variant="outline" className="text-xs bg-amber-100/50 dark:bg-amber-900/20">
                              {se}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Special Notes */}
                      {drug.specialNotes && (
                        <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/10">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Info className="h-3.5 w-3.5 text-blue-500" />
                            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Special Notes</p>
                          </div>
                          <p className="text-sm">{drug.specialNotes}</p>
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          )}
        </div>
      )}
    </div>
  );
}
