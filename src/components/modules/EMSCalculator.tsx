'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  Calculator,
  Flame,
  Brain,
  Pill,
  Baby,
  Stethoscope,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ArrowRight,
  User,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTranslation } from '@/lib/i18n';

// ==========================================
// Burns - Rule of 9s Calculator
// ==========================================
interface BurnRegion {
  id: string;
  name: string;
  percentage: number;
  view: 'anterior' | 'posterior';
}

const BURN_REGIONS: BurnRegion[] = [
  { id: 'head', name: 'Head', percentage: 9, view: 'anterior' },
  { id: 'right-arm', name: 'Right Arm', percentage: 9, view: 'anterior' },
  { id: 'left-arm', name: 'Left Arm', percentage: 9, view: 'anterior' },
  { id: 'anterior-trunk', name: 'Anterior Trunk', percentage: 18, view: 'anterior' },
  { id: 'right-leg', name: 'Right Leg', percentage: 18, view: 'anterior' },
  { id: 'left-leg', name: 'Left Leg', percentage: 18, view: 'anterior' },
  { id: 'perineum', name: 'Perineum', percentage: 1, view: 'anterior' },
  { id: 'posterior-trunk', name: 'Posterior Trunk', percentage: 18, view: 'posterior' },
];

function BurnsCalculator() {
  const [selectedRegions, setSelectedRegions] = useState<Set<string>>(new Set());
  const [weight, setWeight] = useState('');
  const [view, setView] = useState<'anterior' | 'posterior'>('anterior');

  const tbSA = useMemo(() => {
    return BURN_REGIONS.filter((r) => selectedRegions.has(r.id)).reduce((sum, r) => sum + r.percentage, 0);
  }, [selectedRegions]);

  const toggleRegion = useCallback((id: string) => {
    setSelectedRegions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const parklandTotal = useMemo(() => {
    const w = parseFloat(weight);
    if (!w || !tbSA) return null;
    return 4 * w * tbSA;
  }, [weight, tbSA]);

  const first8h = parklandTotal ? parklandTotal / 2 : null;
  const next16h = parklandTotal ? parklandTotal / 2 : null;

  const getSeverity = () => {
    if (tbSA === 0) return null;
    if (tbSA < 10) return { label: 'Minor', color: 'text-green-600 dark:text-green-400' };
    if (tbSA < 20) return { label: 'Moderate', color: 'text-amber-600 dark:text-amber-400' };
    if (tbSA < 30) return { label: 'Major', color: 'text-orange-600 dark:text-orange-400' };
    return { label: 'Critical', color: 'text-red-600 dark:text-red-400' };
  };

  const severity = getSeverity();

  const reset = () => {
    setSelectedRegions(new Set());
    setWeight('');
  };

  const anteriorRegions = BURN_REGIONS.filter((r) => r.view === 'anterior');
  const posteriorRegions = BURN_REGIONS.filter((r) => r.view === 'posterior');
  const displayedRegions = view === 'anterior' ? anteriorRegions : posteriorRegions;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Tap body regions to calculate TBSA burned</p>
        </div>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="h-3 w-3 mr-1" /> Reset
        </Button>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          size="sm"
          variant={view === 'anterior' ? 'default' : 'outline'}
          onClick={() => setView('anterior')}
          className={view === 'anterior' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' : ''}
        >
          Anterior
        </Button>
        <Button
          size="sm"
          variant={view === 'posterior' ? 'default' : 'outline'}
          onClick={() => setView('posterior')}
          className={view === 'posterior' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' : ''}
        >
          Posterior
        </Button>
      </div>

      {/* Interactive Body Map */}
      <Card className="overflow-hidden">
        <CardContent className="p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {displayedRegions.map((region) => (
              <button
                key={region.id}
                onClick={() => toggleRegion(region.id)}
                className={`p-3 rounded-xl border-2 text-center transition-all duration-200 min-h-[70px] flex flex-col items-center justify-center gap-1 ${
                  selectedRegions.has(region.id)
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 shadow-md'
                    : 'border-muted hover:border-orange-300 hover:bg-orange-50/50 dark:hover:bg-orange-950/20'
                }`}
              >
                <span className="font-semibold text-sm">{region.name}</span>
                <Badge
                  variant={selectedRegions.has(region.id) ? 'destructive' : 'secondary'}
                  className="text-xs"
                >
                  {region.percentage}%
                </Badge>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* TBSA Result */}
      <Card className={`border-2 ${tbSA > 20 ? 'border-red-500' : tbSA > 0 ? 'border-orange-400' : ''}`}>
        <CardContent className="p-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Body Surface Area</p>
            <p className={`text-4xl font-bold ${severity?.color || 'text-foreground'}`}>{tbSA}%</p>
            {severity && (
              <Badge
                className={`mt-2 ${
                  severity.label === 'Minor'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                    : severity.label === 'Moderate'
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300'
                    : severity.label === 'Major'
                    ? 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                    : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                }`}
              >
                {severity.label} Burn
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Parkland Formula */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <ArrowRight className="h-4 w-4 text-teal-500" />
            Parkland Formula for Fluid Resuscitation
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <div className="space-y-3">
            <div>
              <Label htmlFor="burn-weight" className="text-sm">Patient Weight (kg)</Label>
              <Input
                id="burn-weight"
                type="number"
                placeholder="Enter weight in kg"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="mt-1"
              />
            </div>
            <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded-lg">
              Formula: 4 mL × weight(kg) × %TBSA = total volume over 24h
            </div>
            {parklandTotal && (
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-blue-50 dark:bg-blue-950/30 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">24h Total</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">{parklandTotal.toLocaleString()} mL</p>
                </div>
                <div className="bg-teal-50 dark:bg-teal-950/30 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">First 8h</p>
                  <p className="font-bold text-teal-700 dark:text-teal-400">{first8h!.toLocaleString()} mL</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-950/30 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Next 16h</p>
                  <p className="font-bold text-purple-700 dark:text-purple-400">{next16h!.toLocaleString()} mL</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ==========================================
// Glasgow Coma Scale Calculator
// ==========================================
const GCS_EYE_OPTIONS = [
  { value: 4, label: '4 - Spontaneous' },
  { value: 3, label: '3 - To voice' },
  { value: 2, label: '2 - To pain' },
  { value: 1, label: '1 - None' },
];
const GCS_VERBAL_OPTIONS = [
  { value: 5, label: '5 - Oriented' },
  { value: 4, label: '4 - Confused' },
  { value: 3, label: '3 - Inappropriate words' },
  { value: 2, label: '2 - Incomprehensible sounds' },
  { value: 1, label: '1 - None' },
];
const GCS_MOTOR_OPTIONS = [
  { value: 6, label: '6 - Obeys commands' },
  { value: 5, label: '5 - Localizes pain' },
  { value: 4, label: '4 - Withdraws from pain' },
  { value: 3, label: '3 - Abnormal flexion' },
  { value: 2, label: '2 - Extension' },
  { value: 1, label: '1 - None' },
];

function GCSCalculator() {
  const [eye, setEye] = useState('');
  const [verbal, setVerbal] = useState('');
  const [motor, setMotor] = useState('');

  const total = (eye ? parseInt(eye) : 0) + (verbal ? parseInt(verbal) : 0) + (motor ? parseInt(motor) : 0);
  const hasAll = eye && verbal && motor;

  const getSeverity = () => {
    if (!hasAll) return null;
    if (total <= 8) return { label: 'Severe', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-950/30' };
    if (total <= 12) return { label: 'Moderate', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-950/30' };
    return { label: 'Minor', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-950/30' };
  };

  const severity = getSeverity();

  const reset = () => {
    setEye('');
    setVerbal('');
    setMotor('');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Assess eye, verbal, and motor responses</p>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="h-3 w-3 mr-1" /> Reset
        </Button>
      </div>

      <div className="space-y-3">
        {/* Eye Opening */}
        <Card>
          <CardContent className="p-3">
            <Label className="text-sm font-semibold mb-2 block">👁️ Eye Opening (E)</Label>
            <Select value={eye} onValueChange={setEye}>
              <SelectTrigger><SelectValue placeholder="Select eye response" /></SelectTrigger>
              <SelectContent>
                {GCS_EYE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={String(opt.value)}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Verbal Response */}
        <Card>
          <CardContent className="p-3">
            <Label className="text-sm font-semibold mb-2 block">🗣️ Verbal Response (V)</Label>
            <Select value={verbal} onValueChange={setVerbal}>
              <SelectTrigger><SelectValue placeholder="Select verbal response" /></SelectTrigger>
              <SelectContent>
                {GCS_VERBAL_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={String(opt.value)}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Motor Response */}
        <Card>
          <CardContent className="p-3">
            <Label className="text-sm font-semibold mb-2 block">🤚 Motor Response (M)</Label>
            <Select value={motor} onValueChange={setMotor}>
              <SelectTrigger><SelectValue placeholder="Select motor response" /></SelectTrigger>
              <SelectContent>
                {GCS_MOTOR_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={String(opt.value)}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {/* Score Display */}
      {hasAll && (
        <Card className={`border-2 ${severity?.bg}`}>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">GCS Score</p>
            <p className={`text-5xl font-bold ${severity?.color}`}>{total}</p>
            <p className="text-sm text-muted-foreground mt-1">
              E{eye} + V{verbal} + M{motor}
            </p>
            {severity && (
              <Badge className={`mt-2 ${severity.bg} ${severity.color} border-0`}>
                {severity.label} Brain Injury
              </Badge>
            )}
            <div className="mt-3 grid grid-cols-3 gap-1 text-xs text-muted-foreground">
              <span>Severe: 3-8</span>
              <span>Moderate: 9-12</span>
              <span>Minor: 13-15</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ==========================================
// Drug Dose Calculator
// ==========================================
interface DrugInfo {
  name: string;
  dosePerKg: string;
  unit: string;
  minDose?: number;
  maxDose?: number;
  route: string;
  notes: string;
}

const EMS_DRUGS: DrugInfo[] = [
  { name: 'Epinephrine (Cardiac)', dosePerKg: '0.01', unit: 'mg', maxDose: 1, route: 'IV/IO', notes: '1:10,000 concentration. Standard dose: 1mg IV/IO every 3-5 min' },
  { name: 'Epinephrine (Anaphylaxis)', dosePerKg: '0.01', unit: 'mg', maxDose: 0.5, route: 'IM', notes: '1:1,000 concentration. 0.3-0.5mg IM every 5-15 min' },
  { name: 'Amiodarone', dosePerKg: '5', unit: 'mg', maxDose: 300, route: 'IV/IO', notes: 'First dose: 300mg, second dose: 150mg for VF/pVT' },
  { name: 'Lidocaine', dosePerKg: '1', unit: 'mg', maxDose: 100, route: 'IV/IO', notes: '1-1.5 mg/kg. May repeat 0.5-0.75 mg/kg q5-10min, max 3mg/kg' },
  { name: 'Atropine', dosePerKg: '0.02', unit: 'mg', minDose: 0.5, maxDose: 2, route: 'IV', notes: 'For symptomatic bradycardia. Min 0.5mg, max 2mg total' },
  { name: 'Diazepam', dosePerKg: '0.1', unit: 'mg', maxDose: 10, route: 'IV', notes: 'For seizures. May repeat if needed. Onset 1-3 min IV' },
  { name: 'Fentanyl', dosePerKg: '1-2', unit: 'mcg', minDose: 25, maxDose: 200, route: 'IV/IM', notes: 'For pain management. 1-2 mcg/kg IV, may repeat. Monitor respirations' },
];

function DrugDoseCalculator() {
  const [weight, setWeight] = useState('');
  const [selectedDrug, setSelectedDrug] = useState('');

  const drug = EMS_DRUGS.find((d) => d.name === selectedDrug);

  const calculatedDose = useMemo(() => {
    if (!drug || !weight) return null;
    const w = parseFloat(weight);
    if (!w) return null;

    const doseRange = drug.dosePerKg.split('-').map(Number);
    const lowDose = doseRange[0] * w;
    const highDose = doseRange.length > 1 ? doseRange[1] * w : lowDose;

    let finalLow = lowDose;
    let finalHigh = highDose;

    if (drug.minDose) {
      finalLow = Math.max(finalLow, drug.minDose);
      finalHigh = Math.max(finalHigh, drug.minDose);
    }
    if (drug.maxDose) {
      finalLow = Math.min(finalLow, drug.maxDose);
      finalHigh = Math.min(finalHigh, drug.maxDose);
    }

    return { low: finalLow, high: finalHigh };
  }, [drug, weight]);

  const reset = () => {
    setWeight('');
    setSelectedDrug('');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Calculate drug doses by weight</p>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="h-3 w-3 mr-1" /> Reset
        </Button>
      </div>

      <Card>
        <CardContent className="p-4 space-y-3">
          <div>
            <Label htmlFor="drug-weight" className="text-sm font-semibold">Patient Weight (kg)</Label>
            <Input
              id="drug-weight"
              type="number"
              placeholder="Enter weight in kg"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div>
            <Label className="text-sm font-semibold">Select Drug</Label>
            <Select value={selectedDrug} onValueChange={setSelectedDrug}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Choose a drug" /></SelectTrigger>
              <SelectContent>
                {EMS_DRUGS.map((d) => (
                  <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {drug && calculatedDose && (
        <Card className="border-2 border-teal-400">
          <CardContent className="p-4 space-y-3">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">{drug.name}</p>
              <p className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                {calculatedDose.low === calculatedDose.high
                  ? `${calculatedDose.low.toFixed(calculatedDose.low < 1 ? 3 : 1)} ${drug.unit}`
                  : `${calculatedDose.low.toFixed(calculatedDose.low < 1 ? 3 : 1)} - ${calculatedDose.high.toFixed(calculatedDose.high < 1 ? 3 : 1)} ${drug.unit}`}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-muted/50 p-2 rounded-lg">
                <p className="text-xs text-muted-foreground">Route</p>
                <p className="font-semibold">{drug.route}</p>
              </div>
              <div className="bg-muted/50 p-2 rounded-lg">
                <p className="text-xs text-muted-foreground">Dose/kg</p>
                <p className="font-semibold">{drug.dosePerKg} {drug.unit}/kg</p>
              </div>
              {drug.minDose && (
                <div className="bg-muted/50 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Min Dose</p>
                  <p className="font-semibold">{drug.minDose} {drug.unit}</p>
                </div>
              )}
              {drug.maxDose && (
                <div className="bg-muted/50 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Max Dose</p>
                  <p className="font-semibold">{drug.maxDose} {drug.unit}</p>
                </div>
              )}
            </div>
            <div className="bg-amber-50 dark:bg-amber-950/20 p-2 rounded-lg text-xs text-amber-700 dark:text-amber-300">
              ⚠️ {drug.notes}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ==========================================
// APGAR Score Calculator
// ==========================================
interface ApgarCriterion {
  name: string;
  letter: string;
  icon: string;
  options: { score: number; label: string }[];
}

const APGAR_CRITERIA: ApgarCriterion[] = [
  {
    name: 'Appearance',
    letter: 'A',
    icon: '👶',
    options: [
      { score: 2, label: 'Completely pink' },
      { score: 1, label: 'Blue extremities, pink body' },
      { score: 0, label: 'Completely blue/pale' },
    ],
  },
  {
    name: 'Pulse',
    letter: 'P',
    icon: '💓',
    options: [
      { score: 2, label: '>100 bpm' },
      { score: 1, label: '<100 bpm' },
      { score: 0, label: 'Absent' },
    ],
  },
  {
    name: 'Grimace',
    letter: 'G',
    icon: '😊',
    options: [
      { score: 2, label: 'Vigorous cry/cough' },
      { score: 1, label: 'Weak cry/grimace' },
      { score: 0, label: 'No response' },
    ],
  },
  {
    name: 'Activity',
    letter: 'A',
    icon: '🏃',
    options: [
      { score: 2, label: 'Active movement' },
      { score: 1, label: 'Some flexion' },
      { score: 0, label: 'Limp/flaccid' },
    ],
  },
  {
    name: 'Respiration',
    letter: 'R',
    icon: '🫁',
    options: [
      { score: 2, label: 'Strong cry' },
      { score: 1, label: 'Slow/irregular' },
      { score: 0, label: 'Absent' },
    ],
  },
];

function APGARCalculator() {
  const [scores, setScores] = useState<Record<string, number>>({});

  const total = Object.values(scores).reduce((sum, s) => sum + s, 0);
  const isComplete = Object.keys(scores).length === 5;

  const getInterpretation = () => {
    if (!isComplete) return null;
    if (total >= 7) return { label: 'Normal', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-950/30' };
    if (total >= 4) return { label: 'Moderately Depressed', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-950/30' };
    return { label: 'Severely Depressed', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-950/30' };
  };

  const interpretation = getInterpretation();

  const reset = () => setScores({});

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Score each criterion 0-2</p>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="h-3 w-3 mr-1" /> Reset
        </Button>
      </div>

      <div className="space-y-2">
        {APGAR_CRITERIA.map((criterion) => (
          <Card key={criterion.letter + criterion.name}>
            <CardContent className="p-3">
              <p className="font-semibold text-sm mb-2">
                {criterion.icon} {criterion.letter} - {criterion.name}
              </p>
              <div className="grid grid-cols-3 gap-1">
                {criterion.options.map((opt) => (
                  <button
                    key={opt.score}
                    onClick={() => setScores((prev) => ({ ...prev, [criterion.name]: opt.score }))}
                    className={`p-2 rounded-lg text-xs text-center transition-all border ${
                      scores[criterion.name] === opt.score
                        ? opt.score === 2
                          ? 'bg-green-100 border-green-400 text-green-700 dark:bg-green-950/30 dark:text-green-400 dark:border-green-700'
                          : opt.score === 1
                          ? 'bg-amber-100 border-amber-400 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-700'
                          : 'bg-red-100 border-red-400 text-red-700 dark:bg-red-950/30 dark:text-red-400 dark:border-red-700'
                        : 'border-muted hover:border-teal-300 bg-background'
                    }`}
                  >
                    <span className="font-bold">{opt.score}</span>
                    <br />
                    {opt.label}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {isComplete && (
        <Card className={`border-2 ${interpretation?.bg}`}>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-muted-foreground">APGAR Score</p>
            <p className={`text-5xl font-bold ${interpretation?.color}`}>{total}</p>
            <p className="text-sm text-muted-foreground mt-1">out of 10</p>
            {interpretation && (
              <Badge className={`mt-2 ${interpretation.bg} ${interpretation.color} border-0`}>
                {interpretation.label}
              </Badge>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ==========================================
// Pediatric Weight Estimation (Broselow)
// ==========================================
const BROSELOW_DATA = [
  { age: 'Newborn', weight: 3.5, etTube: '3.0-3.5', suction: '6-8Fr', defibPads: 'Infant', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '3 months', weight: 6, etTube: '3.5', suction: '8Fr', defibPads: 'Infant', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '6 months', weight: 7.5, etTube: '3.5-4.0', suction: '8Fr', defibPads: 'Infant', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '1 year', weight: 10, etTube: '4.0-4.5', suction: '8-10Fr', defibPads: 'Infant/Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '2 years', weight: 12, etTube: '4.5', suction: '10Fr', defibPads: 'Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '3 years', weight: 14, etTube: '4.5-5.0', suction: '10Fr', defibPads: 'Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '4 years', weight: 16, etTube: '5.0', suction: '10Fr', defibPads: 'Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '5 years', weight: 18, etTube: '5.0-5.5', suction: '10-12Fr', defibPads: 'Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '6 years', weight: 20, etTube: '5.5', suction: '12Fr', defibPads: 'Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '7 years', weight: 23, etTube: '5.5-6.0', suction: '12Fr', defibPads: 'Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '8 years', weight: 26, etTube: '6.0', suction: '12Fr', defibPads: 'Child', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '9 years', weight: 29, etTube: '6.0-6.5', suction: '12Fr', defibPads: 'Child/Adult', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '10 years', weight: 32, etTube: '6.5', suction: '12Fr', defibPads: 'Child/Adult', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '11 years', weight: 36, etTube: '6.5-7.0', suction: '14Fr', defibPads: 'Adult', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
  { age: '12 years', weight: 40, etTube: '7.0', suction: '14Fr', defibPads: 'Adult', epinephrine: '0.01 mg/kg', amiodarone: '5 mg/kg', atropine: '0.02 mg/kg' },
];

function PediatricWeightEstimator() {
  const [selectedAge, setSelectedAge] = useState('');

  const data = BROSELOW_DATA.find((d) => d.age === selectedAge);

  const calcDoses = useMemo(() => {
    if (!data) return null;
    return {
      epinephrine: (0.01 * data.weight).toFixed(2),
      amiodarone: (5 * data.weight).toFixed(0),
      atropine: Math.max(0.5, 0.02 * data.weight).toFixed(2),
    };
  }, [data]);

  const reset = () => setSelectedAge('');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Broselow tape equivalent — select age</p>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="h-3 w-3 mr-1" /> Reset
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <Label className="text-sm font-semibold">Patient Age</Label>
          <Select value={selectedAge} onValueChange={setSelectedAge}>
            <SelectTrigger className="mt-1"><SelectValue placeholder="Select age group" /></SelectTrigger>
            <SelectContent>
              {BROSELOW_DATA.map((d) => (
                <SelectItem key={d.age} value={d.age}>{d.age}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {data && calcDoses && (
        <>
          <Card className="border-2 border-pink-400">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-muted-foreground">Estimated Weight</p>
              <p className="text-4xl font-bold text-pink-600 dark:text-pink-400">{data.weight} kg</p>
              <p className="text-xs text-muted-foreground mt-1">≈ {(data.weight * 2.2).toFixed(1)} lbs</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-teal-500" /> Equipment Sizes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="bg-muted/50 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">ET Tube</p>
                  <p className="font-bold">{data.etTube} mm</p>
                </div>
                <div className="bg-muted/50 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Suction</p>
                  <p className="font-bold">{data.suction}</p>
                </div>
                <div className="bg-muted/50 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Defib Pads</p>
                  <p className="font-bold">{data.defibPads}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Pill className="h-4 w-4 text-teal-500" /> Calculated Doses
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="bg-red-50 dark:bg-red-950/20 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Epinephrine</p>
                  <p className="font-bold text-red-700 dark:text-red-400">{calcDoses.epinephrine} mg</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/20 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Amiodarone</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">{calcDoses.amiodarone} mg</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-950/20 p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Atropine</p>
                  <p className="font-bold text-purple-700 dark:text-purple-400">{calcDoses.atropine} mg</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

// ==========================================
// START Triage Calculator
// ==========================================
type TriageStep = 'walk' | 'breathing' | 'resp-rate' | 'perfusion' | 'mental' | 'result';
type TriageColor = 'green' | 'yellow' | 'red' | 'black' | null;

function STARTTriageCalculator() {
  const [step, setStep] = useState<TriageStep>('walk');
  const [result, setResult] = useState<TriageColor>(null);

  const reset = () => {
    setStep('walk');
    setResult(null);
  };

  const handleYes = () => {
    if (step === 'walk') {
      setResult('green');
      setStep('result');
    } else if (step === 'breathing') {
      setStep('resp-rate');
    } else if (step === 'resp-rate') {
      setStep('perfusion');
    } else if (step === 'perfusion') {
      setStep('mental');
    } else if (step === 'mental') {
      setResult('yellow');
      setStep('result');
    }
  };

  const handleNo = () => {
    if (step === 'walk') {
      setStep('breathing');
    } else if (step === 'breathing') {
      setResult('black');
      setStep('result');
    } else if (step === 'resp-rate') {
      setResult('red');
      setStep('result');
    } else if (step === 'perfusion') {
      setResult('red');
      setStep('result');
    } else if (step === 'mental') {
      setResult('red');
      setStep('result');
    }
  };

  const stepInfo: Record<TriageStep, { question: string; yesLabel: string; noLabel: string; icon: string }> = {
    walk: { question: 'Can the patient walk to a designated area?', yesLabel: 'Yes — can walk', noLabel: 'No — cannot walk', icon: '🚶' },
    breathing: { question: 'Is the patient breathing?', yesLabel: 'Yes — breathing', noLabel: 'No — not breathing', icon: '🫁' },
    'resp-rate': { question: 'Is the respiratory rate under 30/min?', yesLabel: 'Yes — RR < 30', noLabel: 'No — RR ≥ 30', icon: '💨' },
    perfusion: { question: 'Does the patient have adequate perfusion? (Radial pulse present OR capillary refill < 2 sec)', yesLabel: 'Yes — pulse present', noLabel: 'No — no pulse / CRT ≥ 2s', icon: '💓' },
    mental: { question: 'Can the patient follow simple commands? (AVPU: Alert or Voice)', yesLabel: 'Yes — follows commands', noLabel: 'No — cannot follow commands', icon: '🧠' },
    result: { question: '', yesLabel: '', noLabel: '', icon: '' },
  };

  const colorConfig: Record<string, { label: string; color: string; bg: string; desc: string }> = {
    green: { label: 'MINOR', color: 'text-green-700 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-950/30 border-green-500', desc: 'Walking wounded — can wait for treatment' },
    yellow: { label: 'DELAYED', color: 'text-amber-700 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-950/30 border-amber-500', desc: 'Needs care but can wait — stable injuries' },
    red: { label: 'IMMEDIATE', color: 'text-red-700 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-950/30 border-red-500', desc: 'Life-threatening — needs immediate care' },
    black: { label: 'DECEASED', color: 'text-gray-700 dark:text-gray-400', bg: 'bg-gray-100 dark:bg-gray-950/30 border-gray-500', desc: 'Not breathing after airway repositioning — deceased' },
  };

  const current = stepInfo[step];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Step-by-step triage decision tree</p>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="h-3 w-3 mr-1" /> Reset
        </Button>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-1 text-xs">
        {['walk', 'breathing', 'resp-rate', 'perfusion', 'mental'].map((s, i) => (
          <div key={s} className="flex items-center gap-1">
            <div className={`h-2 w-2 rounded-full ${
              step === s ? 'bg-teal-500' :
              ['walk', 'breathing', 'resp-rate', 'perfusion', 'mental'].indexOf(step) > i || step === 'result' ? 'bg-teal-300' : 'bg-muted-foreground/30'
            }`} />
            {i < 4 && <div className="h-0.5 w-4 bg-muted-foreground/20" />}
          </div>
        ))}
      </div>

      {step !== 'result' ? (
        <Card className="border-2 border-teal-300">
          <CardContent className="p-6 text-center space-y-4">
            <div className="text-5xl">{current.icon}</div>
            <p className="text-lg font-semibold">{current.question}</p>
            <div className="flex gap-3 justify-center">
              <Button
                onClick={handleYes}
                className="bg-green-600 hover:bg-green-700 text-white px-6"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" /> {current.yesLabel}
              </Button>
              <Button
                onClick={handleNo}
                variant="destructive"
                className="px-6"
              >
                <XCircle className="h-4 w-4 mr-2" /> {current.noLabel}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        result && (
          <Card className={`border-2 ${colorConfig[result].bg}`}>
            <CardContent className="p-6 text-center space-y-3">
              <div className="text-5xl">
                {result === 'green' ? '🟢' : result === 'yellow' ? '🟡' : result === 'red' ? '🔴' : '⚫'}
              </div>
              <p className={`text-3xl font-bold ${colorConfig[result].color}`}>
                {colorConfig[result].label}
              </p>
              <p className="text-sm text-muted-foreground">{colorConfig[result].desc}</p>
              <Button onClick={reset} variant="outline" className="mt-2">
                Triage Another Patient
              </Button>
            </CardContent>
          </Card>
        )
      )}

      {/* Reference */}
      <Card>
        <CardContent className="p-3">
          <p className="text-xs font-semibold mb-2">START Triage Categories</p>
          <div className="grid grid-cols-2 gap-1 text-xs">
            <div className="flex items-center gap-1"><span>🟢</span><span><strong>Green:</strong> Minor</span></div>
            <div className="flex items-center gap-1"><span>🟡</span><span><strong>Yellow:</strong> Delayed</span></div>
            <div className="flex items-center gap-1"><span>🔴</span><span><strong>Red:</strong> Immediate</span></div>
            <div className="flex items-center gap-1"><span>⚫</span><span><strong>Black:</strong> Deceased</span></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ==========================================
// Main Component
// ==========================================
const CALC_TABS = [
  { id: 'burns', label: 'Burns', icon: Flame, gradient: 'from-orange-500 to-red-500' },
  { id: 'gcs', label: 'GCS', icon: Brain, gradient: 'from-purple-500 to-indigo-500' },
  { id: 'drugs', label: 'Drug Dose', icon: Pill, gradient: 'from-teal-500 to-cyan-500' },
  { id: 'apgar', label: 'APGAR', icon: Baby, gradient: 'from-pink-500 to-rose-500' },
  { id: 'pediatric', label: 'Pediatric', icon: User, gradient: 'from-emerald-500 to-green-500' },
  { id: 'triage', label: 'START Triage', icon: AlertTriangle, gradient: 'from-amber-500 to-orange-500' },
];

export function EMSCalculator() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('burns');
  const currentTab = CALC_TABS.find((tab) => tab.id === activeTab)!;

  return (
    <div className="space-y-4 p-4 max-w-2xl mx-auto">
      {/* Header */}
      <div className={`bg-gradient-to-r ${currentTab.gradient} rounded-2xl p-6 text-white shadow-lg`}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-xl">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{t.calculator.title}</h1>
            <p className="text-white/80 text-sm">{t.calculator.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full h-auto gap-1 bg-muted/50 p-1">
          {CALC_TABS.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="text-xs py-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white"
            >
              <tab.icon className="h-3 w-3 mr-1" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="burns" className="mt-4">
          <BurnsCalculator />
        </TabsContent>
        <TabsContent value="gcs" className="mt-4">
          <GCSCalculator />
        </TabsContent>
        <TabsContent value="drugs" className="mt-4">
          <DrugDoseCalculator />
        </TabsContent>
        <TabsContent value="apgar" className="mt-4">
          <APGARCalculator />
        </TabsContent>
        <TabsContent value="pediatric" className="mt-4">
          <PediatricWeightEstimator />
        </TabsContent>
        <TabsContent value="triage" className="mt-4">
          <STARTTriageCalculator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
