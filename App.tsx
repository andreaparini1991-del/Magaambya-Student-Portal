
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { magaambyaData } from './data';
import { Branch, Student, Activity, Course } from './types';

const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTIdtEGntFWlvAg6UOV7yde1p-WsxxSh5Y4Dq0d8Has0H1F-pO5EHGF0HirYQDA7er-yZi0XdPYDY3D/pub?gid=163951235&single=true&output=csv";

const branchNameMap: Record<string, string> = {
  "Portatori della Cascata": "cascade",
  "Rami di Smeraldo": "emerald",
  "Scrittori della Pioggia": "rain",
  "Maghi del Sole Tempestoso": "tempest",
  "Uzunjati": "uzunjati"
};

const branchColors: Record<string, { primary: string, text: string, bg: string }> = {
  uzunjati: { primary: '#6b21a8', text: '#f3e8ff', bg: '#f3e8ff' },
  tempest: { primary: '#ca8a04', text: '#fefce8', bg: '#fefce8' },
  cascade: { primary: '#ea580c', text: '#fff7ed', bg: '#fff7ed' },
  rain: { primary: '#0284c7', text: '#f0f9ff', bg: '#f0f9ff' },
  emerald: { primary: '#065f46', text: '#ecfdf5', bg: '#ecfdf5' },
  default: { primary: '#7b1113', text: '#fbfaf3', bg: '#f2e6d0' }
};

const getBranchColor = (id: string | null) => branchColors[id || 'default'] || branchColors.default;

const friendshipRanks = [
  "Conoscente",
  "Apprezzato",
  "Amichevole",
  "Favorito",
  "Stimato",
  "Amato"
];

const Icon = ({ name, className = "w-4 h-4" }: { name: string, className?: string }) => {
  switch (name) {
    case 'user': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21v-2a4 4 0 014-4h8a4 4 0 014-4v2" /></svg>;
    case 'book-open': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
    case 'users': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
    case 'scroll': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
    case 'sparkles': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" /></svg>;
    case 'chevron-down': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>;
    case 'star': return <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>;
    case 'academic-cap': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>;
    case 'light-bulb': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.989-2.386l-.548-.547z" /></svg>;
    case 'check': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>;
    case 'x': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>;
    default: return null;
  }
};

interface CustomSelectProps {
  label?: string;
  value: string;
  options: { value: string; label: string; disabled?: boolean; color?: string; subtitle?: string }[];
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  accentColor?: string;
  disabled?: boolean;
}

const CustomSelect: React.FC<CustomSelectProps> = ({ label, value, options, onChange, className = "", placeholder = "Seleziona...", accentColor = "#7b1113", disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(o => o.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`} ref={dropdownRef} style={{ zIndex: isOpen ? 100 : 'auto' }}>
      {label && <label className="text-[10px] font-bold uppercase text-stone-500 mb-1.5 block tracking-widest">{label}</label>}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between bg-white border border-stone-200 px-3 py-2.5 text-[13px] font-bold rounded-sm shadow-sm transition-all focus:outline-none ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        style={{ borderLeft: `3px solid ${accentColor}`, color: selectedOption ? (selectedOption.color || accentColor) : '#a8a29e' }}
      >
        <div className="flex flex-col items-start truncate text-left">
          <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
        </div>
        <Icon name="chevron-down" className={`w-3 h-3 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-[100] top-full left-0 right-0 mt-1 bg-white border border-stone-200 shadow-xl max-h-60 overflow-y-auto animate-magic">
          {options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={opt.disabled}
              onClick={() => {
                if (!opt.disabled) {
                  onChange(opt.value);
                  setIsOpen(false);
                }
              }}
              className={`w-full text-left px-4 py-3 border-b border-stone-50 last:border-0 transition-colors flex items-center gap-2 ${opt.disabled ? 'bg-stone-50 opacity-50 cursor-not-allowed' : 'hover:bg-stone-50 active:bg-stone-100'}`}
              style={{ color: opt.disabled ? '#a8a29e' : (opt.color || '#2c241d'), fontWeight: value === opt.value ? 'bold' : 'normal' }}
            >
              <div className="flex-1 flex flex-col">
                <span className="flex items-center gap-2">
                   {value === opt.value && <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: opt.color || accentColor }}></div>}
                   {opt.label}
                </span>
                {opt.subtitle && <span className="text-[10px] italic opacity-60 ml-3.5 leading-tight">{opt.subtitle}</span>}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const FormattedText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const paragraphs = text.split('\n\n');
  return (
    <div className={className}>
      {paragraphs.map((para, i) => (
        <div key={i} className={i > 0 ? "mt-2" : ""}>
          {para.split('\n').map((line, j) => {
             const parts = line.split(/(\*\*.*?\*\*)/g);
             return (
               <div key={j} className="mb-0.5 last:mb-0">
                 {parts.map((part, k) => {
                   if (part.startsWith('**') && part.endsWith('**')) {
                     return <strong key={k} className="font-bold text-[#7b1113]">{part.slice(2, -2)}</strong>;
                   }
                   return part;
                 })}
               </div>
             );
          })}
        </div>
      ))}
    </div>
  );
};

const StudentCard: React.FC<{ student: Student }> = ({ student }) => {
  const bColor = getBranchColor(student.branchId);
  const branchName = magaambyaData.branches.find(b => b.id === student.branchId)?.name || "Ramo Ignoto";

  return (
    <div className="card-parchment p-3 flex flex-col gap-3 border-l-4" style={{ borderLeftColor: bColor.primary }}>
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-baseline">
          <h3 className="font-bold text-[#7b1113] text-sm">{student.name}</h3>
          <span className="text-[9px] px-1.5 py-0.5 font-bold uppercase tracking-wider rounded-sm text-white" style={{ backgroundColor: bColor.primary }}>
            {branchName.split(' ').pop()}
          </span>
        </div>
        <p className="text-[9px] text-stone-400 uppercase font-bold italic mt-0.5">{student.personality_tag}</p>
      </div>
      <div className="h-px bg-stone-100 w-full"></div>
      <div className="flex flex-col gap-1">
        <span className="font-bold text-[#7b1113] uppercase text-[9px] tracking-tight">Vantaggio d'Aula</span>
        <FormattedText text={student.bonus_perk} className="text-[12px] text-[#2c241d] leading-relaxed italic" />
      </div>
      <div className="flex flex-wrap items-center gap-1.5 mt-1">
        <span className="text-stone-400 font-bold uppercase text-[8px] tracking-tighter mr-1">Abilità Notevoli:</span>
        {student.notable_skills.map((skill, idx) => (
          <span key={idx} className="px-2 py-0.5 bg-stone-100 text-[#2c241d] border border-stone-200 text-[9px] font-semibold rounded-sm">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'character' | 'branches' | 'activities' | 'students' | 'curriculum' | 'exams'>('character');
  const [selectedBranchId, setSelectedBranchId] = useState<string>(magaambyaData.branches[0].id);
  const [expandedLevel, setExpandedLevel] = useState<number | null>(null);
  const [expandedActivity, setExpandedActivity] = useState<string | null>(null);

  const [courseCategoryFilter, setCourseCategoryFilter] = useState<string>('Tutte le Categorie');
  const [courseSkillFilter, setCourseSkillFilter] = useState<string>('Tutte le Abilità');
  const [courseYearFilter, setCourseYearFilter] = useState<string>('Tutti gli Anni');

  const [charName, setCharName] = useState(() => localStorage.getItem('magaambya_charName') || '');
  const [charLevel, setCharLevel] = useState<number>(() => {
    const saved = localStorage.getItem('magaambya_charLevel');
    return saved ? (parseInt(saved, 10) || 1) : 1;
  });
  const [primaryBranch, setPrimaryBranch] = useState(() => localStorage.getItem('magaambya_primaryBranch') || magaambyaData.branches[0].id);
  const [primaryLevel, setPrimaryLevel] = useState<number>(() => {
    const saved = localStorage.getItem('magaambya_primaryLevel');
    return saved !== null ? (parseInt(saved, 10) || 0) : 0;
  });
  const [secondaryBranch, setSecondaryBranch] = useState(() => localStorage.getItem('magaambya_secondaryBranch') || magaambyaData.branches[1].id);
  const [secondaryLevel, setSecondaryLevel] = useState<number>(() => {
    const saved = localStorage.getItem('magaambya_secondaryLevel');
    return saved !== null ? (parseInt(saved, 10) || 0) : 0;
  });
  
  const [selectedExamBranchId, setSelectedExamBranchId] = useState<string>(primaryBranch);
  const [selectedExamBranchId2, setSelectedExamBranchId2] = useState<string>(secondaryBranch);

  // Sync exam branch selection when PG branch settings change
  useEffect(() => {
    setSelectedExamBranchId(primaryBranch);
  }, [primaryBranch]);

  useEffect(() => {
    setSelectedExamBranchId2(secondaryBranch);
  }, [secondaryBranch]);

  const [selectedExamSubject, setSelectedExamSubject] = useState<string>('');
  const [selectedExamSubject2, setSelectedExamSubject2] = useState<string>('');
  const [examActivity, setExamActivity] = useState<string>('');

  const [selectedPerk1, setSelectedPerk1] = useState<string>('');
  const [selectedPerk2, setSelectedPerk2] = useState<string>('');
  const [selectedPerk3, setSelectedPerk3] = useState<string>('');
  const [selectedTutor, setSelectedTutor] = useState<string>('');
  const [socialStudents, setSocialStudents] = useState<string[]>(['', '', '']);

  const [friendships, setFriendships] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('magaambya_friendships');
    let data: Record<string, number> = {};
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && parsed !== null) {
          data = parsed as Record<string, number>;
        }
      } catch (e) {
        data = {};
      }
    }
    magaambyaData.students.forEach(student => {
      if (data[student.name] === undefined) data[student.name] = 0;
    });
    return data;
  });

  const [pendingFriendship, setPendingFriendship] = useState<{ studentName: string, level: number } | null>(null);

  // CSV LOADING STATE
  const [remoteCharacters, setRemoteCharacters] = useState<any[]>([]);
  const [isLoadingCSV, setIsLoadingCSV] = useState(true);

  useEffect(() => {
    fetch(CSV_URL)
      .then(response => response.text())
      .then(csvText => {
        const lines = csvText.split('\n').map(l => l.split(',').map(c => c.replace(/"/g, '').trim()));
        const headers = lines[0]; // Campo, Jix, Nerdock, Dandy
        const characters = headers.slice(1).map((name, index) => {
          const colIdx = index + 1;
          const charData: any = { name };
          lines.slice(1).forEach(row => {
            const field = row[0];
            const val = row[colIdx];
            if (field) charData[field] = val;
          });
          return charData;
        });
        setRemoteCharacters(characters);
        setIsLoadingCSV(false);
      })
      .catch(err => {
        console.error("Errore caricamento CSV:", err);
        setIsLoadingCSV(false);
      });
  }, []);

  // Handle character selection from the CSV data
  const handleCharacterSelect = (name: string) => {
    setCharName(name);
    // Explicitly handle character search and type conversion to avoid 'unknown' issues
    const data = remoteCharacters.find(c => (c as any).name === name);
    if (!data) return;

    const charData = data as Record<string, any>;

    // Ensure numeric conversion for all levels
    if (charData["Livello"] !== undefined) {
      const lv = Number(charData["Livello"]);
      if (!isNaN(lv)) setCharLevel(lv);
    }
    
    if (charData["Primaria"]) {
      const bId = branchNameMap[String(charData["Primaria"])];
      if (bId) {
        setPrimaryBranch(bId);
        setSelectedExamBranchId(bId);
      }
    }
    if (charData["Liv Primaria"] !== undefined) {
       const val = Number(charData["Liv Primaria"]);
       if (!isNaN(val)) setPrimaryLevel(val);
    }

    if (charData["Secondaria"]) {
      const bId = branchNameMap[String(charData["Secondaria"])];
      if (bId) {
        setSecondaryBranch(bId);
        setSelectedExamBranchId2(bId);
      }
    }
    if (charData["Liv Secondaria"] !== undefined) {
       const val = Number(charData["Liv Secondaria"]);
       if (!isNaN(val)) setSecondaryLevel(val);
    }

    const newFriendships = { ...friendships };
    magaambyaData.students.forEach(student => {
      const val = charData[student.name];
      if (val !== undefined && val !== "") {
        const num = parseInt(String(val), 10);
        if (!isNaN(num)) {
          newFriendships[student.name] = Math.max(0, Math.min(5, num - 1));
        }
      }
    });
    setFriendships(newFriendships);
  };

  const handleNumericInput = (value: string, setter: (val: number) => void) => {
    if (value === '') { setter(0); return; }
    const num = parseInt(value, 10);
    if (!isNaN(num)) {
      setter(Math.min(20, Math.max(0, num)));
    }
  };

  useEffect(() => {
    localStorage.setItem('magaambya_charName', charName);
    localStorage.setItem('magaambya_charLevel', charLevel.toString());
    localStorage.setItem('magaambya_primaryBranch', primaryBranch);
    localStorage.setItem('magaambya_primaryLevel', primaryLevel.toString());
    localStorage.setItem('magaambya_secondaryBranch', secondaryBranch);
    localStorage.setItem('magaambya_secondaryLevel', secondaryLevel.toString());
    localStorage.setItem('magaambya_friendships', JSON.stringify(friendships));
  }, [charName, charLevel, primaryBranch, primaryLevel, secondaryBranch, secondaryLevel, friendships]);

  const pBranchName = useMemo(() => magaambyaData.branches.find(b => b.id === primaryBranch)?.name || 'Ramo Primario', [primaryBranch]);
  const sBranchName = useMemo(() => magaambyaData.branches.find(b => b.id === secondaryBranch)?.name || 'Ramo Secondario', [secondaryBranch]);

  const maxFriendshipLevel = useMemo(() => {
    const vals = Object.values(friendships);
    return vals.length > 0 ? Math.max(...vals) : 0;
  }, [friendships]);

  const perkSlotStatus = useMemo(() => {
    return {
      slot1: { available: maxFriendshipLevel >= 1, req: "Apprezzato" },
      slot2: { available: maxFriendshipLevel >= 3, req: "Favorito" },
      slot3: { available: maxFriendshipLevel >= 5, req: "Amato" }
    };
  }, [maxFriendshipLevel]);

  const activeExamLevel = useMemo(() => {
    return selectedExamBranchId === primaryBranch ? primaryLevel : secondaryLevel;
  }, [selectedExamBranchId, primaryBranch, primaryLevel, secondaryLevel]);

  const activeExamLevel2 = useMemo(() => {
    return selectedExamBranchId2 === primaryBranch ? primaryLevel : secondaryLevel;
  }, [selectedExamBranchId2, primaryBranch, primaryLevel, secondaryLevel]);

  const activeExamBranch = useMemo(() => {
    return magaambyaData.branches.find(b => b.id === selectedExamBranchId);
  }, [selectedExamBranchId]);

  const socialDC = useMemo(() => magaambyaData.standardDCs[charLevel] || 15, [charLevel]);
  const activityDC = useMemo(() => magaambyaData.standardDCs[activeExamLevel] || 14, [activeExamLevel]);
  
  const examDCMod = useMemo(() => examActivity === 'socializzare' ? 10 : 2, [examActivity]);
  const examDC = useMemo(() => (magaambyaData.standardDCs[activeExamLevel] || 14) + examDCMod, [activeExamLevel, examDCMod]);
  const examDC2 = useMemo(() => (magaambyaData.standardDCs[activeExamLevel2] || 14) + examDCMod, [activeExamLevel2, examDCMod]);

  const categoryToBranchId: Record<string, string | null> = {
    "Corsi Generali": null,
    "Corsi Elettivi": null,
    "Corsi per Portatori della Cascata": "cascade",
    "Corsi per Rami di Smeraldo": "emerald",
    "Corsi per Scrittori della Pioggia": "rain",
    "Corsi per Maghi del Sole Tempestoso": "tempest",
    "Corsi per Uzunjati": "uzunjati"
  };

  const filteredExamsList = useMemo(() => {
    return Object.entries(magaambyaData.curriculum).flatMap(([cat, courses]) => {
      const branchId = categoryToBranchId[cat];
      return courses.map(c => ({ ...c, category: cat, branchId }));
    });
  }, []);

  const selectedExamData = useMemo(() => {
    return filteredExamsList.find(e => e.subject === selectedExamSubject);
  }, [selectedExamSubject, filteredExamsList]);

  const selectedExamData2 = useMemo(() => {
    return filteredExamsList.find(e => e.subject === selectedExamSubject2);
  }, [selectedExamSubject2, filteredExamsList]);

  const tutorBonusActive = useMemo(() => {
    if (!selectedTutor || !selectedExamData) return false;
    const tutor = magaambyaData.students.find(s => s.name === selectedTutor);
    if (!tutor) return false;
    const examSkills = selectedExamData.skills.split(',').map(s => s.trim().toLowerCase());
    return tutor.notable_skills.some(skill => examSkills.includes(skill.toLowerCase()));
  }, [selectedTutor, selectedExamData]);

  const activeBranchColor = useMemo(() => getBranchColor(selectedBranchId), [selectedBranchId]);
  const selectedBranch = useMemo(() => magaambyaData.branches.find(b => b.id === selectedBranchId) || magaambyaData.branches[0], [selectedBranchId]);

  const levelProgression = useMemo(() => {
    const sortedLevels = selectedBranch.milestones.map(m => m.lv).sort((a, b) => a - b);
    return sortedLevels.map(lv => {
      const milestone = selectedBranch.milestones.find(m => m.lv === lv)!;
      return {
        lv: milestone.lv,
        title: milestone.title,
        short_description: milestone.short_description || "",
        extended_description: milestone.extended_description,
        isSpecific: true
      };
    });
  }, [selectedBranch]);

  const curriculumCategories = useMemo(() => ['Tutte le Categorie', ...Object.keys(magaambyaData.curriculum)], []);
  const curriculumYears = useMemo(() => {
    const yearsSet = new Set<number>();
    Object.values(magaambyaData.curriculum).forEach(courses => courses.forEach(c => yearsSet.add(c.year)));
    return ['Tutti gli Anni', ...Array.from(yearsSet).sort((a, b) => a - b).map(y => `${y}° Anno`)];
  }, []);
  const curriculumSkills = useMemo(() => {
    const skillsSet = new Set<string>();
    Object.values(magaambyaData.curriculum).forEach(courses => {
      courses.forEach(c => {
        c.skills.split(',').forEach(s => {
          const trimmed = s.trim();
          if (trimmed.toLowerCase().includes('lore')) skillsSet.add('Lore');
          else skillsSet.add(trimmed);
        });
      });
    });
    return ['Tutte le Abilità', ...Array.from(skillsSet).sort()];
  }, []);

  return (
    <div className="min-h-screen bg-scroll max-w-md mx-auto relative overflow-x-hidden flex flex-col">
      <header className="pf-header-bar px-6 py-8 text-center shadow-lg">
        <div className="border-2 border-[#c5a059]/30 p-2 inline-block">
          <h1 className="text-3xl font-black text-white font-magical drop-shadow-md">Magaambya</h1>
        </div>
        <p className="text-[10px] uppercase tracking-[0.4em] text-[#c5a059] font-bold mt-4 italic border-t border-[#c5a059]/20 pt-2 mx-8">
          Student Reference Guide
        </p>
      </header>

      <main className="p-4 pb-32 flex-1 overflow-y-auto">
        {activeTab === 'character' && (
          <div className="animate-magic">
            <h2 className="text-center font-magical text-[#7b1113] text-sm mb-8 tracking-widest font-bold flex items-center justify-center gap-3">
              <span className="h-0.5 w-8 bg-[#c5a059]"></span>
              Scheda Studente
              <span className="h-0.5 w-8 bg-[#c5a059]"></span>
            </h2>
            <div className="card-parchment p-5 mb-6 border-t-4 border-t-[#7b1113]">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <CustomSelect 
                    label="Nome Studente" 
                    value={charName} 
                    placeholder={isLoadingCSV ? "Caricamento registro..." : "Scegli personaggio..."}
                    options={remoteCharacters.map(c => ({ value: c.name, label: c.name }))}
                    onChange={handleCharacterSelect}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-stone-500 tracking-wider">Liv. PG</label>
                  <input type="number" value={charLevel} onChange={(e) => handleNumericInput(e.target.value, (v) => setCharLevel(v))} min="1" max="20" className="w-full bg-stone-50 border border-[#c5a059]/30 text-[#7b1113] font-bold px-3 py-2.5 text-base text-center focus:outline-none rounded-sm" />
                </div>
              </div>
              <div className="flex flex-col gap-6 mt-8">
                <div className="space-y-4">
                  <CustomSelect label="Ramo Primario" value={primaryBranch} accentColor={getBranchColor(primaryBranch).primary} options={magaambyaData.branches.map(b => ({ value: b.id, label: b.name, color: getBranchColor(b.id).primary }))} onChange={(val) => setPrimaryBranch(val)} />
                  <div className="flex items-center gap-2 pl-4">
                    <label className="text-[9px] font-bold uppercase text-stone-400">Grado Ramo Primario</label>
                    <input type="number" value={primaryLevel} onChange={(e) => handleNumericInput(e.target.value, (v) => setPrimaryLevel(v))} className="w-16 bg-white border border-stone-200 text-[#7b1113] font-bold text-center py-1.5 text-[13px] rounded-sm" />
                  </div>
                </div>
                <div className="space-y-4">
                  <CustomSelect label="Ramo Secondario" value={secondaryBranch} accentColor={getBranchColor(secondaryBranch).primary} options={magaambyaData.branches.map(b => ({ value: b.id, label: b.name, color: getBranchColor(b.id).primary }))} onChange={(val) => setSecondaryBranch(val)} />
                  <div className="flex items-center gap-2 pl-4">
                    <label className="text-[9px] font-bold uppercase text-stone-400">Grado Ramo Secondario</label>
                    <input type="number" value={secondaryLevel} onChange={(e) => handleNumericInput(e.target.value, (v) => setSecondaryLevel(v))} className="w-16 bg-white border border-stone-200 text-[#7b1113] font-bold text-center py-1.5 text-[13px] rounded-sm" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card-parchment overflow-hidden mb-6 shadow-sm">
              <div className="bg-[#2c241d] px-4 py-3 flex items-center justify-between">
                <h3 className="text-[#c5a059] text-[11px] font-magical tracking-widest">Legami Sociali</h3>
                <Icon name="users" className="text-[#c5a059] w-4 h-4" />
              </div>
              <table className="w-full text-left border-collapse">
                <thead className="bg-stone-100 text-[10px] uppercase font-bold text-stone-500 border-b border-stone-200">
                  <tr><th className="py-2.5 px-4">Compagno</th><th className="py-2.5 px-4 text-center">Grado Legame</th></tr>
                </thead>
                <tbody className="text-[12px]">
                  {magaambyaData.students.map((student, idx) => {
                    const savedLevel = friendships[student.name] || 0;
                    const isPending = pendingFriendship?.studentName === student.name;
                    const currentLevel = (isPending && pendingFriendship) ? pendingFriendship.level : savedLevel;
                    return (
                      <tr key={student.name} className={idx % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'}>
                        <td className="py-3.5 px-4 border-b border-stone-100">
                          <div className="flex flex-col">
                            <span className="font-bold text-[#7b1113] text-[13px]">{student.name}</span>
                            <span className="text-[10px] text-stone-400 italic leading-tight">{student.personality_tag}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 border-b border-stone-100">
                          <div className="flex flex-col items-center gap-2">
                            <span className={`text-[9px] font-black uppercase text-center ${currentLevel > 0 ? 'text-[#7b1113]' : 'text-stone-300'}`}>{friendshipRanks[currentLevel]}</span>
                            <div className="relative flex items-center justify-center">
                              {isPending && pendingFriendship && (
                                <div className="absolute right-full mr-3 flex gap-1 z-10">
                                  <button onClick={() => { setFriendships(p => ({...p, [student.name]: pendingFriendship.level})); setPendingFriendship(null); }} className="w-5 h-5 flex items-center justify-center bg-amber-500 text-white rounded-sm"><Icon name="check" className="w-3 h-3" /></button>
                                  <button onClick={() => setPendingFriendship(null)} className="w-5 h-5 flex items-center justify-center bg-stone-200 text-stone-600 rounded-sm"><Icon name="x" className="w-3 h-3" /></button>
                                </div>
                              )}
                              <div className="flex gap-0.5">
                                {[0, 1, 2, 3, 4, 5].map(starIdx => (
                                  <button key={starIdx} onClick={() => starIdx !== savedLevel ? setPendingFriendship({ studentName: student.name, level: starIdx }) : setPendingFriendship(null)} className={`w-3.5 h-3.5 ${starIdx <= currentLevel ? 'text-amber-500' : 'text-stone-200 hover:text-amber-200'}`}><Icon name="star" className="w-full h-full" /></button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'activities' && (
          <div className="animate-magic">
            <h2 className="text-center font-magical text-[#7b1113] text-sm mb-8 tracking-widest font-bold flex items-center justify-center gap-3">
              <span className="h-0.5 w-8 bg-[#c5a059]"></span>
              Attività di Studio
              <span className="h-0.5 w-8 bg-[#c5a059]"></span>
            </h2>
            <div className="space-y-4">
              {magaambyaData.activities.map((a, i) => {
                const isExpanded = expandedActivity === a.name;
                const activityColor = a.name === 'Sostenere gli Esami' ? '#065f46' : '#7b1113';
                return (
                  <div key={i} onClick={() => setExpandedActivity(isExpanded ? null : a.name)} className={`card-parchment p-0 border-t-4 overflow-hidden cursor-pointer transition-all active:scale-[0.98] ${a.name === 'Sostenere gli Esami' ? 'border-t-[#065f46] bg-[#fbfaf3]' : 'border-t-[#7b1113]'}`}>
                    <div className="p-4">
                      <div className="flex gap-4 items-start">
                        <div className={`diamond-icon flex-shrink-0 mt-1 ${a.name === 'Sostenere gli Esami' ? 'border-[#065f46] bg-emerald-900' : ''}`}><Icon name={a.icon_hint} className={`w-4 h-4 ${a.name === 'Sostenere gli Esami' ? 'text-[#fbfaf3]' : 'text-[#c5a059]'}`} /></div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h3 className={`font-bold text-sm ${a.name === 'Sostenere gli Esami' ? 'text-[#065f46]' : 'text-[#7b1113]'}`}>{a.name}</h3>
                            <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[#7b1113]' : 'text-stone-400'}`}><Icon name="chevron-down" /></div>
                          </div>
                          <p className="text-[11px] font-bold text-[#2c241d] leading-relaxed mt-1 italic">{a.rule_summary}</p>
                          <div className={`grid transition-all duration-300 ${isExpanded ? 'grid-rows-[1fr] mt-4 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden">
                              <div className={`h-px w-full mb-3 ${a.name === 'Sostenere gli Esami' ? 'bg-[#065f46]/20' : 'bg-[#c5a059]/20'}`}></div>
                              {a.requirements && (
                                <div className="mb-4 bg-stone-100/80 border-l-4 p-3 shadow-inner" style={{ borderColor: activityColor }}>
                                  <span className="text-[10px] font-black uppercase text-stone-500 tracking-widest block mb-1">Requisiti</span>
                                  <p className="text-[11px] text-[#2c241d] leading-tight font-semibold italic">{a.requirements}</p>
                                </div>
                              )}
                              <FormattedText text={a.extended_description} className="text-[12px] text-[#2c241d] leading-relaxed pr-2" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'exams' && (
          <div className="animate-magic space-y-6 pb-20">
            <h2 className="text-center font-magical text-[#7b1113] text-xs mb-4 tracking-widest font-bold">Sessione Accademica</h2>

            <div className="space-y-3">
              {!selectedExamSubject && !examActivity && (
                <div className="card-parchment p-6 border-t-4 border-t-stone-300 text-center">
                  <p className="text-stone-400 font-bold italic">Seleziona un esame e un'attività per iniziare il riepilogo.</p>
                </div>
              )}

              {/* Vantaggi d'Aula Summary Area */}
              {(selectedPerk1 || selectedPerk2 || selectedPerk3) && (
                <div className="card-parchment p-4 border-l-4 border-l-amber-600 shadow-sm animate-magic">
                  <h3 className="text-[10px] font-black uppercase text-amber-700 tracking-widest mb-2 flex items-center gap-2">
                    <Icon name="sparkles" className="w-3 h-3" /> Vantaggi d'Aula Attivi
                  </h3>
                  <div className="space-y-2">
                    {[selectedPerk1, selectedPerk2, selectedPerk3].map((p, i) => {
                      if (!p) return null;
                      const student = magaambyaData.students.find(s => s.name === p);
                      return (
                        <div key={i} className="text-[11px] leading-tight border-b border-amber-50 last:border-0 pb-1 last:pb-0">
                          <span className="font-bold text-[#7b1113]">{p}: </span>
                          <span className="text-stone-600 italic">
                            {student?.bonus_perk.includes(':') ? student.bonus_perk.split(':')[1].trim() : student?.bonus_perk}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {examActivity === 'socializzare' && socialStudents.some(s => s !== '') && (
                <div className="space-y-3 mb-4">
                  {socialStudents.map((studentName, idx) => {
                    const student = magaambyaData.students.find(s => s.name === studentName);
                    if (!student) return null;
                    const bColor = getBranchColor(student.branchId);
                    return (
                      <div key={idx} className="card-parchment p-4 border-l-4 shadow-sm animate-magic" style={{ borderLeftColor: bColor.primary }}>
                        <div className="flex justify-between items-start border-b border-stone-100 pb-2 mb-2">
                          <div>
                            <h3 className="text-[10px] font-black uppercase text-stone-500 tracking-widest">Obiettivo Sociale</h3>
                            <p className="font-bold text-[#7b1113] text-sm">{student.name}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] uppercase font-bold text-stone-400 block">CD Standard (PG)</span>
                            <span className="text-[#7b1113] font-black text-xl font-magical">{socialDC}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          <span className="text-[9px] text-stone-400 uppercase font-bold mr-1 self-center">Affinità:</span>
                          {student.notable_skills.map(skill => (
                            <span key={skill} className="px-2 py-0.5 bg-stone-100 text-[#2c241d] text-[9px] font-bold uppercase rounded-sm border border-stone-200">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {selectedExamSubject && (
                <div className="card-parchment p-4 border-l-4 shadow-sm animate-magic" style={{ borderLeftColor: getBranchColor(selectedExamData?.branchId || null).primary }}>
                  <div className="flex justify-between items-start border-b border-stone-100 pb-2 mb-2">
                    <div>
                      <h3 className="text-[10px] font-black uppercase text-stone-500 tracking-widest">
                        {examActivity === 'sgobbare' ? "Primo Esame" : "Esame Selezionato"}
                      </h3>
                      <p className="font-bold text-[#7b1113] text-sm">{selectedExamSubject}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] uppercase font-bold text-stone-400 block">CD {examActivity === 'socializzare' ? 'Incredibile' : 'Difficile'}</span>
                      <span className="text-[#7b1113] font-black text-xl font-magical">{examDC}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedExamData?.skills.split(',').map(s => (
                      <span key={s} className="px-2 py-0.5 bg-stone-100 text-[#2c241d] text-[9px] font-bold uppercase rounded-sm border border-stone-200">
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {examActivity === 'sgobbare' && selectedExamSubject2 && (
                <div className="card-parchment p-4 border-l-4 shadow-sm animate-magic" style={{ borderLeftColor: getBranchColor(selectedExamData2?.branchId || null).primary }}>
                  <div className="flex justify-between items-start border-b border-stone-100 pb-2 mb-2">
                    <div>
                      <h3 className="text-[10px] font-black uppercase text-stone-500 tracking-widest">Secondo Esame (Sgobbare)</h3>
                      <p className="font-bold text-[#7b1113] text-sm">{selectedExamSubject2}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] uppercase font-bold text-stone-400 block">CD Difficile</span>
                      <span className="text-[#7b1113] font-black text-xl font-magical">{examDC2}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedExamData2?.skills.split(',').map(s => (
                      <span key={s} className="px-2 py-0.5 bg-stone-100 text-[#2c241d] text-[9px] font-bold uppercase rounded-sm border border-stone-200">
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(examActivity === 'studiare' || examActivity === 'sgobbare') && (
                <div className="card-parchment p-4 border-l-4 border-l-sky-600 shadow-sm animate-magic">
                  <div className="flex justify-between items-center border-b border-sky-100 pb-2 mb-2">
                    <h3 className="text-[10px] font-black uppercase text-sky-700 tracking-widest">
                      {examActivity === 'studiare' ? `Studio: ${activeExamBranch?.name}` : `Sgobbare Attivo`}
                    </h3>
                    <div className="text-right">
                      <span className="text-[9px] uppercase font-bold text-stone-400 block">CD Standard</span>
                      <span className="text-sky-700 font-black text-lg font-magical">{activityDC}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-stone-600 italic mb-2">Usa un'abilità del ramo {activeExamBranch?.name}:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeExamBranch?.skills.map(s => (
                      <span key={s} className="px-2 py-0.5 bg-sky-50 text-sky-900 text-[9px] font-bold uppercase rounded-sm border border-sky-200">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedTutor && (
                <div className="card-parchment p-4 border-l-4 border-l-emerald-600 shadow-sm animate-magic">
                  <h3 className="text-[10px] font-black uppercase text-emerald-700 tracking-widest mb-1">Tutor: {selectedTutor}</h3>
                  <p className="text-[12px] font-bold text-stone-700">
                    {tutorBonusActive ? '✅ Bonus +1 Attivo!' : '❌ Nessun Bonus (Materie non affini)'}
                  </p>
                </div>
              )}
            </div>

            <hr className="border-stone-200 my-6" />

            <div className="card-parchment p-4 border-t-4 border-t-[#065f46] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#065f46]/10 pb-2">
                <Icon name="scroll" className="text-[#065f46] w-4 h-4" />
                <h3 className="font-magical text-[#065f46] text-[10px] tracking-widest">Piano di Studi</h3>
              </div>
              
              <div className="space-y-4 p-3 bg-stone-50 border border-stone-100 rounded-sm">
                <CustomSelect 
                  label={examActivity === 'sgobbare' ? "Primo Esame da Sostenere" : "Esame da Sostenere"}
                  value={selectedExamSubject} 
                  accentColor="#7b1113" 
                  placeholder="Seleziona corso..." 
                  options={filteredExamsList.map(exam => ({ 
                    value: exam.subject, 
                    label: `[${exam.category.replace('Corsi ', '')}] ${exam.subject}`, 
                    subtitle: `Abilità associate: ${exam.skills}`,
                    color: getBranchColor(exam.branchId).primary 
                  }))} 
                  onChange={setSelectedExamSubject} 
                />

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase text-stone-500 block tracking-widest">Ramo per {examActivity === 'sgobbare' ? 'Primo Esame' : 'Esame'}:</label>
                  <div className="grid grid-cols-1 gap-2">
                    <button 
                      onClick={() => setSelectedExamBranchId(primaryBranch)}
                      className={`px-4 py-3 text-[11px] font-black uppercase border-2 transition-all rounded-sm flex items-center justify-between ${selectedExamBranchId === primaryBranch ? 'text-white shadow-md' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'}`}
                      style={{ 
                        backgroundColor: selectedExamBranchId === primaryBranch ? getBranchColor(primaryBranch).primary : 'white',
                        borderColor: selectedExamBranchId === primaryBranch ? getBranchColor(primaryBranch).primary : '#e7e5e4'
                      }}
                    >
                      <span>{pBranchName}</span>
                      <span className={`text-[10px] font-bold ${selectedExamBranchId === primaryBranch ? 'text-white/70' : 'text-stone-400'}`}>Gr. {primaryLevel}</span>
                    </button>
                    <button 
                      onClick={() => setSelectedExamBranchId(secondaryBranch)}
                      className={`px-4 py-3 text-[11px] font-black uppercase border-2 transition-all rounded-sm flex items-center justify-between ${selectedExamBranchId === secondaryBranch ? 'text-white shadow-md' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'}`}
                      style={{ 
                        backgroundColor: selectedExamBranchId === secondaryBranch ? getBranchColor(secondaryBranch).primary : 'white',
                        borderColor: selectedExamBranchId === secondaryBranch ? getBranchColor(secondaryBranch).primary : '#e7e5e4'
                      }}
                    >
                      <span>{sBranchName}</span>
                      <span className={`text-[10px] font-bold ${selectedExamBranchId === secondaryBranch ? 'text-white/70' : 'text-stone-400'}`}>Gr. {secondaryLevel}</span>
                    </button>
                  </div>
                </div>
              </div>

              {examActivity === 'sgobbare' && (
                <div className="space-y-4 p-3 bg-amber-50/30 border border-amber-100 rounded-sm animate-magic">
                  <CustomSelect 
                    label="Secondo Esame (Sgobbare)"
                    value={selectedExamSubject2} 
                    accentColor="#7b1113" 
                    placeholder="Seleziona secondo corso..." 
                    options={filteredExamsList.map(exam => ({ 
                      value: exam.subject, 
                      label: `[${exam.category.replace('Corsi ', '')}] ${exam.subject}`, 
                      subtitle: `Abilità associate: ${exam.skills}`,
                      color: getBranchColor(exam.branchId).primary 
                    }))} 
                    onChange={setSelectedExamSubject2} 
                  />
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-stone-500 block tracking-widest">Ramo per Secondo Esame:</label>
                    <div className="grid grid-cols-1 gap-2">
                      <button 
                        onClick={() => setSelectedExamBranchId2(primaryBranch)}
                        className={`px-4 py-3 text-[11px] font-black uppercase border-2 transition-all rounded-sm flex items-center justify-between ${selectedExamBranchId2 === primaryBranch ? 'text-white shadow-md' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'}`}
                        style={{ 
                          backgroundColor: selectedExamBranchId2 === primaryBranch ? getBranchColor(primaryBranch).primary : 'white',
                          borderColor: selectedExamBranchId2 === primaryBranch ? getBranchColor(primaryBranch).primary : '#e7e5e4'
                        }}
                      >
                        <span>{pBranchName}</span>
                        <span className={`text-[10px] font-bold ${selectedExamBranchId2 === primaryBranch ? 'text-white/70' : 'text-stone-400'}`}>Gr. {primaryLevel}</span>
                      </button>
                      <button 
                        onClick={() => setSelectedExamBranchId2(secondaryBranch)}
                        className={`px-4 py-3 text-[11px] font-black uppercase border-2 transition-all rounded-sm flex items-center justify-between ${selectedExamBranchId2 === secondaryBranch ? 'text-white shadow-md' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'}`}
                        style={{ 
                          backgroundColor: selectedExamBranchId2 === secondaryBranch ? getBranchColor(secondaryBranch).primary : 'white',
                          borderColor: selectedExamBranchId2 === secondaryBranch ? getBranchColor(secondaryBranch).primary : '#e7e5e4'
                        }}
                      >
                        <span>{sBranchName}</span>
                        <span className={`text-[10px] font-bold ${selectedExamBranchId2 === secondaryBranch ? 'text-white/70' : 'text-stone-400'}`}>Gr. {secondaryLevel}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="h-px bg-stone-100 my-2"></div>

              <div className="space-y-3">
                <CustomSelect 
                  label="Vantaggio d'Aula 1" 
                  value={selectedPerk1} 
                  accentColor="#7b1113" 
                  placeholder={perkSlotStatus.slot1.available ? "Scegli compagno..." : `Sblocca grado: ${perkSlotStatus.slot1.req}`}
                  options={magaambyaData.students
                    .filter(s => (friendships[s.name] || 0) >= 1)
                    .map(s => ({ value: s.name, label: s.name, subtitle: s.personality_tag }))}
                  disabled={!perkSlotStatus.slot1.available}
                  onChange={setSelectedPerk1} 
                />

                <CustomSelect 
                  label="Vantaggio d'Aula 2" 
                  value={selectedPerk2} 
                  accentColor="#7b1113" 
                  placeholder={perkSlotStatus.slot2.available ? "Scegli compagno..." : `Sblocca grado: ${perkSlotStatus.slot2.req}`}
                  options={magaambyaData.students
                    .filter(s => (friendships[s.name] || 0) >= 1 && s.name !== selectedPerk1)
                    .map(s => ({ value: s.name, label: s.name, subtitle: s.personality_tag }))}
                  disabled={!perkSlotStatus.slot2.available}
                  onChange={setSelectedPerk2} 
                />

                <CustomSelect 
                  label="Vantaggio d'Aula 3" 
                  value={selectedPerk3} 
                  accentColor="#7b1113" 
                  placeholder={perkSlotStatus.slot3.available ? "Scegli compagno Amato..." : `Sblocca grado: ${perkSlotStatus.slot3.req}`}
                  options={magaambyaData.students
                    .filter(s => (friendships[s.name] || 0) >= 5 && s.name !== selectedPerk1 && s.name !== selectedPerk2)
                    .map(s => ({ value: s.name, label: s.name, subtitle: s.personality_tag }))}
                  disabled={!perkSlotStatus.slot3.available}
                  onChange={setSelectedPerk3} 
                />
              </div>

              <div className="h-px bg-stone-100 my-2"></div>

              {examActivity === 'socializzare' && (
                <div className="space-y-3 p-3 bg-stone-50 border border-stone-100 rounded-sm animate-magic">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name="users" className="text-[#7b1113] w-4 h-4" />
                    <h3 className="font-magical text-[#7b1113] text-[10px] tracking-widest">Obiettivi Sociali</h3>
                  </div>
                  {[0, 1, 2].map(idx => (
                    <CustomSelect 
                      key={idx}
                      label={`Compagno ${idx + 1}`}
                      value={socialStudents[idx]}
                      accentColor="#7b1113"
                      placeholder="Scegli studente..."
                      options={magaambyaData.students
                        .filter(s => !socialStudents.includes(s.name) || socialStudents[idx] === s.name)
                        .map(s => ({ value: s.name, label: s.name, subtitle: s.personality_tag }))}
                      onChange={(val) => {
                        const newSocial = [...socialStudents];
                        newSocial[idx] = val;
                        setSocialStudents(newSocial);
                      }}
                    />
                  ))}
                </div>
              )}

              <CustomSelect 
                label="Tutor della Sessione" 
                value={selectedTutor} 
                accentColor="#0284c7" 
                placeholder={maxFriendshipLevel >= 2 ? "Scegli tutor..." : "Sblocca grado: Amichevole"}
                options={magaambyaData.students
                  .filter(s => (friendships[s.name] || 0) >= 2)
                  .map(s => ({ value: s.name, label: s.name, subtitle: `Competenze: ${s.notable_skills.join(', ')}` }))}
                onChange={setSelectedTutor} 
              />
              <p className="text-[9px] text-stone-400 italic px-1 leading-tight">Puoi selezionare un tutor solo se il tuo legame con lui è almeno "Amichevole".</p>
            </div>

            <div className="card-parchment p-4 border-t-4 border-t-[#c5a059]">
              <CustomSelect 
                label="Attività del Semestre" 
                value={examActivity} 
                accentColor="#7b1113" 
                placeholder="Seleziona attività..." 
                options={magaambyaData.activities.map(a => ({ value: a.name.toLowerCase(), label: a.name }))} 
                onChange={(val) => { 
                  setExamActivity(val); 
                }} 
              />
            </div>
          </div>
        )}

        {activeTab === 'branches' && (
          <div className="animate-magic">
            <h2 className="text-center font-magical text-[#7b1113] text-xs mb-8 tracking-widest font-bold">I Rami dell'Accademia</h2>
            <div className="mb-8"><CustomSelect label="Seleziona Ramo da Visualizzare" value={selectedBranchId} accentColor={activeBranchColor.primary} options={magaambyaData.branches.map(b => ({ value: b.id, label: b.name, color: getBranchColor(b.id).primary }))} onChange={(val) => { setSelectedBranchId(val); setExpandedLevel(null); }} /></div>
            <div className="card-parchment overflow-hidden mb-6 shadow-sm border-t-4" style={{ borderTopColor: activeBranchColor.primary }}>
              <div className="p-4 text-[#fbfaf3]" style={{ backgroundColor: activeBranchColor.primary }}>
                <h3 className="text-center font-magical text base">{selectedBranch.name}</h3>
                <p className="text-[11px] text-center mt-1 italic opacity-90 leading-tight">"{selectedBranch.description}"</p>
              </div>
              <div className="p-4 text-center bg-[#2c241d] text-[#fbfaf3] border-b border-[#c5a059]/30">
                 <h4 className="font-magical text-[#c5a059] text-[10px] mb-3 tracking-widest">Abilità Focalizzate</h4>
                 <div className="flex flex-wrap justify-center gap-2">{selectedBranch.skills.map(s => (<span key={s} className="px-2.5 py-1 bg-stone-800 text-[10px] font-bold uppercase border" style={{ borderColor: `${activeBranchColor.primary}66` }}>{s}</span>))}</div>
              </div>
              <table className="w-full text-left border-collapse table-fixed">
                <thead className="bg-[#2c241d] text-[#c5a059] text-[10px] font-magical uppercase tracking-wider">
                  <tr><th className="py-2.5 px-3 w-12 text-center border-r border-stone-700">LV</th><th className="py-2.5 px-4">Beneficio di Studio</th></tr>
                </thead>
                <tbody className="text-[12px]">
                  {levelProgression.map((item, index) => {
                    const isExpanded = expandedLevel === item.lv;
                    return (
                      <tr key={item.lv} onClick={() => setExpandedLevel(isExpanded ? null : item.lv)} className={`${index % 2 === 0 ? 'pf-row-even' : 'pf-row-odd'} border-b border-stone-200/60 active:bg-stone-200/50 transition-all cursor-pointer`}>
                        <td className="py-4 px-2 border-r border-stone-200/40 align-top"><div className="lvl-circle mx-auto" style={{ backgroundColor: item.isSpecific ? activeBranchColor.primary : '#c5a059' }}>{item.lv}</div></td>
                        <td className="py-3 px-4 leading-snug">
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold uppercase text-[11px] tracking-tight" style={{ color: item.isSpecific ? activeBranchColor.primary : '#7b1113' }}>{item.title}</h4>
                            <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[#7b1113]' : 'text-stone-400'}`}><Icon name="chevron-down" /></div>
                          </div>
                          <div className={`grid transition-all duration-300 ${isExpanded ? 'grid-rows-[1fr] mt-3 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden">
                              <p className="text-[12px] text-[#2c241d] border-t border-[#c5a059]/30 pt-3 leading-relaxed">{item.extended_description}</p>
                              {item.isSpecific && <div className="mt-3 text-[9px] font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: activeBranchColor.primary }}><span className="w-4 h-px" style={{ backgroundColor: activeBranchColor.primary }}></span>{selectedBranch.name}</div>}
                            </div>
                          </div>
                          {!isExpanded && <p className="mt-1 text-[11px] text-stone-500 line-clamp-1 italic">{item.short_description}</p>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="animate-magic">
             <h2 className="text-center font-magical text-[#7b1113] text-xs mb-8 tracking-widest font-bold">Compagni di Corso</h2>
            <div className="grid gap-5">
              {magaambyaData.students.map((s, i) => <StudentCard key={i} student={s} />)}
            </div>
          </div>
        )}

        {activeTab === 'curriculum' && (
          <div className="animate-magic">
            <h2 className="text-center font-magical text-[#7b1113] text-xs mb-8 tracking-widest font-bold">Archivio Corsi</h2>
            <div className="card-parchment p-3 mb-6 bg-[#f2e6d0]/40 border-[#c5a059]/30 space-y-3">
              <CustomSelect label="Categoria" value={courseCategoryFilter} accentColor="#7b1113" options={curriculumCategories.map(cat => ({ value: cat, label: cat }))} onChange={setCourseCategoryFilter} />
              <div className="grid grid-cols-2 gap-3">
                <CustomSelect label="Abilità" value={courseSkillFilter} accentColor="#7b1113" options={curriculumSkills.map(skill => ({ value: skill, label: skill }))} onChange={setCourseSkillFilter} />
                <CustomSelect label="Anno" value={courseYearFilter} accentColor="#7b1113" options={curriculumYears.map(year => ({ value: year, label: year }))} onChange={setCourseYearFilter} />
              </div>
            </div>
            <div className="space-y-6">
              {Object.entries(magaambyaData.curriculum).map(([category, courses]) => {
                const filteredCourses = courses.filter(c => {
                  const matchCategory = courseCategoryFilter === 'Tutte le Categorie' || category === courseCategoryFilter;
                  const matchSkill = courseSkillFilter === 'Tutte le Abilità' || (courseSkillFilter === 'Lore' ? c.skills.toLowerCase().includes('lore') : c.skills.toLowerCase().includes(courseSkillFilter.toLowerCase()));
                  const matchYear = courseYearFilter === 'Tutti gli Anni' || `${c.year}° Anno` === courseYearFilter;
                  return matchCategory && matchSkill && matchYear;
                });
                if (filteredCourses.length === 0) return null;
                return (
                  <div key={category} className="space-y-3">
                    <h3 className="font-magical text-[11px] text-[#c5a059] bg-[#2c241d] px-3 py-1.5 border-l-4" style={{ borderLeftColor: branchColors.default.primary }}>{category}</h3>
                    <div className="card-parchment divide-y divide-stone-200 shadow-sm">
                      {filteredCourses.map((c, i) => (
                        <div key={i} className="p-4 relative">
                          <div className="flex justify-between items-start gap-4">
                            <h4 className="font-bold text-[#2c241d] text-[13px] leading-snug">{c.subject}</h4>
                            <span className="text-[9px] font-black uppercase text-stone-400 border border-stone-200 px-1.5 py-0.5 rounded-sm flex-shrink-0">An. {c.year}</span>
                          </div>
                          <p className="text-[10px] text-stone-500 mt-1 uppercase font-bold">Maestro: {c.master}</p>
                          <div className="flex flex-wrap gap-1 mt-2">{c.skills.split(',').map((s, idx) => <span key={idx} className="px-2 py-0.5 bg-stone-50 border border-stone-200 text-[9px] font-bold rounded-sm uppercase">{s.trim()}</span>)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 nav-pf z-50">
        <div className="max-w-md mx-auto flex justify-between items-center px-2 py-3">
          {[
            { id: 'character', icon: 'user', label: 'PG' },
            { id: 'branches', icon: 'light-bulb', label: 'Rami' },
            { id: 'activities', icon: 'book-open', label: 'Studio' },
            { id: 'exams', icon: 'academic-cap', label: 'Esami' },
            { id: 'students', icon: 'users', label: 'Compagni' },
            { id: 'curriculum', icon: 'scroll', label: 'Corsi' }
          ].map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={`flex-1 flex flex-col items-center gap-1 transition-all ${activeTab === item.id ? 'text-[#c5a059]' : 'text-stone-500'}`}>
              <Icon name={item.icon} className="w-5 h-5" />
              <span className="text-[8px] font-bold uppercase tracking-tight font-magical text-center">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className="fixed inset-0 pointer-events-none opacity-10 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
    </div>
  );
};

export default App;
