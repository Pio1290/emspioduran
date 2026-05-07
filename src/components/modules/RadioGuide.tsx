'use client';

import { useState, useMemo, useCallback, useRef } from 'react';
import { radioCommsData } from '@/lib/data';
import type { RadioProtocol, RadioTerminology, RadioExample } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Radio, BookOpen, MessageSquare, ListChecks, Search, Phone, CheckCircle2, RadioTower, Signal, Volume2, VolumeX, Pause } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

const protocolCategoryColors: Record<string, string> = {
  general: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
  medical: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  trauma: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  priority: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  hospital: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
  cardiac: 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200',
};

// Left border color by protocol category
const protocolBorderClass: Record<string, string> = {
  general: 'protocol-border-general',
  medical: 'protocol-border-medical',
  trauma: 'protocol-border-trauma',
  priority: 'protocol-border-priority',
  hospital: 'protocol-border-hospital',
  cardiac: 'protocol-border-cardiac',
};

const priorityCodeColors: Record<string, string> = {
  red: 'bg-red-500 text-white',
  yellow: 'bg-yellow-500 text-white',
  green: 'bg-green-500 text-white',
  blue: 'bg-blue-500 text-white',
  black: 'bg-gray-800 text-white',
  white: 'bg-gray-200 text-gray-800',
  orange: 'bg-orange-500 text-white',
  pink: 'bg-pink-400 text-white',
};

// ========== Signal Strength Indicator ==========
function SignalStrength({ level }: { level: number }) {
  // level 1-5
  return (
    <div className="flex items-end gap-0.5 h-4">
      {[1, 2, 3, 4, 5].map((bar) => (
        <div
          key={bar}
          className={`signal-bar w-1 rounded-sm ${
            bar <= level
              ? 'bg-teal-500 dark:bg-teal-400'
              : 'bg-muted-foreground/20'
          }`}
          style={{ height: `${bar * 20 + 20}%` }}
        />
      ))}
    </div>
  );
}

// ========== Walkie-Talkie Header Icon with LED ==========
function WalkieTalkieIcon() {
  return (
    <div className="relative inline-flex items-center justify-center">
      <Radio className="h-6 w-6 text-teal-600 dark:text-teal-400" />
      {/* Blinking LED dot */}
      <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500 animate-ems-blink-led shadow-sm shadow-red-500/50" />
    </div>
  );
}

// TTS hook using Web Speech API
function useTTS() {
  const [speaking, setSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speak = useCallback((text: string, speaker?: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const fullText = speaker ? `${speaker} says: ${text}` : text;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.9;
    utterance.pitch = speaker === 'Hospital' ? 1.1 : speaker === 'EMS Unit' ? 0.9 : 1.0;
    utterance.volume = 0.8;
    utterance.onend = () => { setSpeaking(false); setCurrentText(''); };
    utterance.onerror = () => { setSpeaking(false); setCurrentText(''); };
    utteranceRef.current = utterance;
    setSpeaking(true);
    setCurrentText(text);
    window.speechSynthesis.speak(utterance);
  }, []);

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setCurrentText('');
  }, []);

  const speakFull = useCallback((lines: { speaker: string; line: string }[]) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setSpeaking(true);
    const fullText = lines.map(l => `${l.speaker}: ${l.line}`).join('. ');
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.85;
    utterance.volume = 0.8;
    utterance.onend = () => { setSpeaking(false); setCurrentText(''); };
    utterance.onerror = () => { setSpeaking(false); setCurrentText(''); };
    utteranceRef.current = utterance;
    setCurrentText('Playing full script...');
    window.speechSynthesis.speak(utterance);
  }, []);

  return { speaking, currentText, speak, stop, speakFull };
}

// Sound wave indicator component
function SoundWaveIndicator() {
  return (
    <div className="flex items-end gap-0.5 h-4">
      {[0, 1, 2, 3].map(i => (
        <div
          key={i}
          className="w-1 bg-teal-500 rounded-full ems-sound-bar"
          style={{ animationDelay: `${i * 0.15}s`, height: '4px' }}
        />
      ))}
    </div>
  );
}

export function RadioGuide() {
  const [termSearch, setTermSearch] = useState('');
  const { t } = useTranslation();
  const [checkedGuidelines, setCheckedGuidelines] = useState<Record<number, boolean>>({});
  const tts = useTTS();

  // Filter terminology by search
  const filteredTerminology = useMemo(() => {
    if (!termSearch.trim()) return radioCommsData.terminology;
    const query = termSearch.toLowerCase().trim();
    return radioCommsData.terminology.filter(
      (t) =>
        t.term.toLowerCase().includes(query) ||
        t.definition.toLowerCase().includes(query) ||
        t.usage.toLowerCase().includes(query)
    );
  }, [termSearch]);

  const toggleGuideline = (index: number) => {
    setCheckedGuidelines((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Group phonetic alphabet entries into letters and numbers
  const letters = Object.entries(radioCommsData.phoneticAlphabet).filter(
    ([key]) => isNaN(Number(key))
  );
  const numbers = Object.entries(radioCommsData.phoneticAlphabet).filter(
    ([key]) => !isNaN(Number(key))
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header with animated radio wave effect */}
      <div className="p-4 pb-0 animate-ems-slide-up relative overflow-hidden">
        {/* Animated radio waves - concentric circles expanding outward */}
        <div className="absolute top-3 right-8 opacity-15">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-teal-500 animate-ems-radio-wave" />
            <div className="absolute inset-0 rounded-full border-2 border-teal-500 animate-ems-radio-wave" style={{ animationDelay: '0.6s' }} />
            <div className="absolute inset-0 rounded-full border-2 border-teal-500 animate-ems-radio-wave" style={{ animationDelay: '1.2s' }} />
            <RadioTower className="h-6 w-6 text-teal-600 relative z-10" />
          </div>
        </div>

        <div className="flex items-center gap-2 mb-1 relative z-10">
          <div className="p-1.5 rounded-xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30">
            <WalkieTalkieIcon />
          </div>
          <h1 className="text-2xl font-bold text-foreground">{t.radio.title}</h1>
        </div>
        <p className="text-sm text-muted-foreground relative z-10">
          {t.radio.subtitle}
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="protocols" className="flex-1 flex flex-col px-4 pt-4">
        <TabsList className="grid w-full grid-cols-4 h-auto">
          <TabsTrigger value="protocols" className="text-xs sm:text-sm py-2 tab-underline-slide data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
            <BookOpen className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.radio.protocols}
          </TabsTrigger>
          <TabsTrigger value="terminology" className="text-xs sm:text-sm py-2 tab-underline-slide data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
            <MessageSquare className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.radio.terms}
          </TabsTrigger>
          <TabsTrigger value="examples" className="text-xs sm:text-sm py-2 tab-underline-slide data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
            <Phone className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.radio.examples}
          </TabsTrigger>
          <TabsTrigger value="reference" className="text-xs sm:text-sm py-2 tab-underline-slide data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
            <ListChecks className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.radio.phoneticAlphabet}
          </TabsTrigger>
        </TabsList>

        {/* Protocols Tab - Walkie-talkie aesthetic with colored left borders */}
        <TabsContent value="protocols" className="flex-1 mt-4 overflow-hidden">
          <ScrollArea className="h-[calc(100vh-280px)] custom-scrollbar">
            <Accordion type="multiple" className="space-y-2 pb-4">
              {radioCommsData.protocols.map((protocol: RadioProtocol) => {
                // Signal strength based on number of steps (complexity)
                const signalLevel = Math.min(Math.max(protocol.steps.length, 1), 5);
                return (
                  <AccordionItem
                    key={protocol.id}
                    value={protocol.id}
                    className={`border rounded-xl px-4 hover:shadow-md transition-all duration-300 bg-gradient-to-r from-transparent to-teal-50/20 dark:to-teal-950/10 ${protocolBorderClass[protocol.category] || 'protocol-border-general'} micro-hover-scale`}
                  >
                    <AccordionTrigger className="hover:no-underline py-3">
                      <div className="flex items-center gap-2 text-left flex-1">
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm sm:text-base text-foreground">
                            {protocol.title}
                          </h3>
                          <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                            {protocol.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {/* Signal strength indicator */}
                          <SignalStrength level={signalLevel} />
                          <Badge
                            variant="secondary"
                            className={`text-xs capitalize shrink-0 ${protocolCategoryColors[protocol.category] || ''}`}
                          >
                            {protocol.category}
                          </Badge>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 space-y-4">
                      {/* Steps */}
                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          {t.radio.protocols}
                        </h4>
                        <ol className="space-y-2">
                          {protocol.steps.map((step, idx) => (
                            <li key={idx} className="flex gap-3 text-sm animate-ems-slide-in-left" style={{ animationDelay: `${idx * 0.05}s` }}>
                              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900 dark:to-emerald-900 text-teal-800 dark:text-teal-200 text-xs font-bold shrink-0">
                                {idx + 1}
                              </span>
                              <span className="text-foreground/90 pt-0.5">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Example - Walkie-talkie style */}
                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          {t.radio.examples}
                        </h4>
                        <Card className="bg-gradient-to-br from-teal-50/50 to-emerald-50/50 dark:from-teal-950/10 dark:to-emerald-950/10 border-dashed border-teal-200/50 dark:border-teal-800/50">
                          <CardContent className="p-3">
                            <div className="flex items-start gap-2">
                              <Radio className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                              <p className="text-sm italic text-foreground/80 leading-relaxed">
                                {protocol.example}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </ScrollArea>
        </TabsContent>

        {/* Terminology Tab */}
        <TabsContent value="terminology" className="flex-1 mt-4 overflow-hidden">
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t.radio.terms}
                value={termSearch}
                onChange={(e) => setTermSearch(e.target.value)}
                className="pl-10 h-11 border-teal-200/50 dark:border-teal-800/50 focus:border-teal-500 dark:focus:border-teal-500"
              />
            </div>
            <ScrollArea className="h-[calc(100vh-320px)] custom-scrollbar">
              {filteredTerminology.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <p className="text-lg font-medium text-muted-foreground">{t.acronyms.noDueCards}</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">
                    {t.acronyms.noDueCardsDesc}
                  </p>
                </div>
              ) : (
                <div className="space-y-2 pb-4">
                  {filteredTerminology.map((term: RadioTerminology, idx: number) => (
                    <Card key={idx} className={`hover:shadow-md transition-all duration-300 animate-ems-slide-in-left stagger-${Math.min(idx + 1, 6)} micro-hover-scale`}>
                      <CardContent className="p-4">
                        <h3 className="font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent mb-1">
                          {term.term}
                        </h3>
                        <p className="text-sm text-foreground/90 mb-2">{term.definition}</p>
                        <div className="bg-gradient-to-r from-teal-50/50 to-emerald-50/50 dark:from-teal-950/10 dark:to-emerald-950/10 rounded-xl p-2.5 border border-teal-200/30 dark:border-teal-800/30">
                          <p className="text-xs text-teal-700 dark:text-teal-400 font-medium uppercase tracking-wide mb-1">
                            Usage
                          </p>
                          <p className="text-sm text-foreground/80 italic">{term.usage}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </TabsContent>

        {/* Examples Tab - Chat bubble interface */}
        <TabsContent value="examples" className="flex-1 mt-4 overflow-hidden">
          <ScrollArea className="h-[calc(100vh-280px)] custom-scrollbar">
            <div className="space-y-4 pb-4">
              {radioCommsData.examples.map((example: RadioExample) => (
                <Card key={example.id} className="overflow-hidden micro-hover-scale">
                  <CardHeader className="pb-3 bg-gradient-to-r from-teal-50/50 to-emerald-50/50 dark:from-teal-950/10 dark:to-emerald-950/10">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base font-semibold">{example.title}</CardTitle>
                      <Badge
                        variant="secondary"
                        className={`text-xs capitalize shrink-0 ${protocolCategoryColors[example.category] || ''}`}
                      >
                        {example.category}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 p-4">
                    {/* {t.radio.playAll} Button */}
                    <div className="flex items-center gap-2 mb-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className={`gap-1.5 text-xs ems-press-down ${tts.speaking && tts.currentText === 'Playing full script...' ? 'ems-tts-playing border-teal-500 text-teal-600' : ''}`}
                        onClick={() => {
                          if (tts.speaking && tts.currentText === 'Playing full script...') {
                            tts.stop();
                          } else {
                            tts.speakFull(example.script);
                          }
                        }}
                      >
                        {tts.speaking && tts.currentText === 'Playing full script...' ? (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            <SoundWaveIndicator />
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            {t.radio.playAll}
                          </>
                        )}
                      </Button>
                      {'speechSynthesis' in window && (
                        <span className="text-[10px] text-muted-foreground">🔊 TTS available</span>
                      )}
                    </div>

                    {/* Script conversation - Chat bubble interface */}
                    <div className="space-y-2">
                      {example.script.map((line, idx) => (
                        <div
                          key={idx}
                          className={`flex ${
                            line.speaker === 'EMS Unit' ? 'justify-start' : 'justify-end'
                          } animate-ems-slide-up`}
                          style={{ animationDelay: `${idx * 0.08}s` }}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl p-3 shadow-sm group relative ${
                              line.speaker === 'EMS Unit'
                                ? 'bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 border border-teal-200 dark:border-teal-800 rounded-bl-md'
                                : line.speaker === 'Hospital'
                                ? 'bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 border border-emerald-200 dark:border-emerald-800 rounded-br-md'
                                : 'bg-muted border border-muted-foreground/10 rounded-bl-md'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <p
                                  className={`text-xs font-semibold mb-1 ${
                                    line.speaker === 'EMS Unit'
                                      ? 'text-teal-700 dark:text-teal-300'
                                      : line.speaker === 'Hospital'
                                      ? 'text-emerald-700 dark:text-emerald-300'
                                      : 'text-muted-foreground'
                                  }`}
                                >
                                  {line.speaker}
                                </p>
                                <p className="text-sm text-foreground/90 leading-relaxed">{line.line}</p>
                              </div>
                              {/* TTS play button per line */}
                              {'speechSynthesis' in window && (
                                <button
                                  className={`flex-shrink-0 p-1 rounded-full transition-all opacity-0 group-hover:opacity-100 hover:bg-teal-200/50 dark:hover:bg-teal-700/30 ${
                                    tts.speaking && tts.currentText === line.line ? 'opacity-100 ems-tts-playing' : ''
                                  }`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (tts.speaking && tts.currentText === line.line) {
                                      tts.stop();
                                    } else {
                                      tts.speak(line.line, line.speaker);
                                    }
                                  }}
                                  title={tts.speaking && tts.currentText === line.line ? 'Stop' : 'Listen'}
                                >
                                  {tts.speaking && tts.currentText === line.line ? (
                                    <VolumeX className="h-3.5 w-3.5 text-teal-600" />
                                  ) : (
                                    <Volume2 className="h-3.5 w-3.5 text-muted-foreground hover:text-teal-600" />
                                  )}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Notes */}
                    <div>
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                        {t.radio.examples}
                      </h4>
                      <ul className="space-y-1.5">
                        {example.notes.map((note, idx) => (
                          <li key={idx} className="flex gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                            <span className="text-foreground/80">{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Reference Tab */}
        <TabsContent value="reference" className="flex-1 mt-4 overflow-hidden">
          <ScrollArea className="h-[calc(100vh-280px)] custom-scrollbar">
            <div className="space-y-6 pb-4">
              {/* Phonetic Alphabet */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <WalkieTalkieIcon />
                    {t.radio.phoneticAlphabet}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {t.radio.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Letters grid - Alternating row colors with better typography */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-1 mb-4">
                    {letters.map(([letter, word], idx) => (
                      <div
                        key={letter}
                        className={`flex items-center gap-2 rounded-lg border p-2.5 transition-all duration-200 cursor-default hover:from-teal-50 hover:to-emerald-50 dark:hover:from-teal-950/20 dark:hover:to-emerald-950/20 hover:border-teal-200 dark:hover:border-teal-800 hover:shadow-sm ${idx % 2 === 0 ? 'phonetics-row-even' : 'phonetics-row-odd'}`}
                      >
                        <span className="font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent text-sm w-5 text-center shrink-0">
                          {letter}
                        </span>
                        <span className="text-xs text-foreground/80 font-medium">{word}</span>
                      </div>
                    ))}
                  </div>

                  {/* Numbers grid - Alternating row colors */}
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    Numbers
                  </h4>
                  <div className="grid grid-cols-5 gap-1">
                    {numbers.map(([num, word], idx) => (
                      <div
                        key={num}
                        className={`flex flex-col items-center rounded-lg border p-2 transition-all duration-200 cursor-default hover:from-teal-50 hover:to-emerald-50 dark:hover:from-teal-950/20 dark:hover:to-emerald-950/20 hover:border-teal-200 dark:hover:border-teal-800 hover:shadow-sm ${idx % 2 === 0 ? 'phonetics-row-even' : 'phonetics-row-odd'}`}
                      >
                        <span className="font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent text-sm">
                          {num}
                        </span>
                        <span className="text-xs text-foreground/80 font-medium">{word}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Priority Codes - With animated pulse for red codes */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <ListChecks className="h-4 w-4 text-teal-600" />
                    {t.radio.protocols}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {t.radio.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {radioCommsData.priorityCodes.map((code, idx) => (
                      <div key={idx} className="flex gap-3 items-center p-2.5 rounded-xl hover:bg-muted/30 transition-colors micro-hover-scale">
                        <Badge
                          className={`shrink-0 text-xs font-bold min-w-[48px] justify-center shadow-md ${
                            priorityCodeColors[code.color] || 'bg-gray-400 text-white'
                          } ${code.color === 'red' ? 'animate-ems-red-pulse' : ''}`}
                        >
                          {code.color.charAt(0).toUpperCase() + code.color.slice(1)}
                        </Badge>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{code.code}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{code.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* General Guidelines Checklist - With completion animation */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                    {t.radio.protocols}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {t.radio.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {radioCommsData.generalGuidelines.map((guideline, idx) => (
                      <div key={idx} className="flex gap-3 items-start p-1.5 rounded-lg hover:bg-muted/30 transition-colors">
                        <Checkbox
                          id={`guideline-${idx}`}
                          checked={!!checkedGuidelines[idx]}
                          onCheckedChange={() => toggleGuideline(idx)}
                          className="mt-0.5"
                        />
                        <label
                          htmlFor={`guideline-${idx}`}
                          className={`text-sm leading-relaxed cursor-pointer transition-all duration-300 ${
                            checkedGuidelines[idx]
                              ? 'line-through text-muted-foreground'
                              : 'text-foreground/90'
                          }`}
                        >
                          {guideline}
                        </label>
                        {checkedGuidelines[idx] && (
                          <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0 mt-0.5 animate-ems-check-pop" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
