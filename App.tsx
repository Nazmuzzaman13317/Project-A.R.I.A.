
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { CountdownClock } from './components/CountdownClock';
import { ControlPanel } from './components/ControlPanel';
import { ScheduleTimeline } from './components/ScheduleTimeline';
import { DisciplineMonitor } from './components/DisciplineMonitor';
import { HealthMonitor } from './components/HealthMonitor';
import { NewsFeed } from './components/NewsFeed';
import { ResourceVault } from './components/ResourceVault';
import { AriaMessageDisplay } from './components/AriaMessageDisplay';
import { AriaChat } from './components/AriaChat';
import { FinancialMonitor } from './components/FinancialMonitor';
import { OperationalHistory } from './components/OperationalHistory';
import { EXAMS } from './constants';
import { Exam, Task, DisciplineStats, HealthData, Contact, ActivityLog } from './types';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [salahScore, setSalahScore] = useState(0);
  const [prayers, setPrayers] = useState<any[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', name: 'MIA KHALIFA', level: 4, lastContact: Date.now() - 4000000, scheduledTime: new Date(Date.now() - 3600000).toISOString(), purpose: 'REQUEST MATH 103 NOTES', intel: 'Hates small talk. Value direct efficiency.', app: 'WhatsApp' },
    { id: '2', name: 'TANVIR (SENIOR)', level: 3, lastContact: Date.now() - 1000000, scheduledTime: new Date(Date.now() + 7200000).toISOString(), purpose: 'NE 141 BLUEPRINT ACCESS', intel: 'Python enthusiast. Very helpful if shown code progress.', app: 'WhatsApp' }
  ]);
  
  const [financialStats, setFinancialStats] = useState({
    spending: 10,
    distraction: 20,
    networking: 75,
  });
  
  const [healthData, setHealthData] = useState<HealthData>({
    steps: 6420,
    stepGoal: 10000,
    heartPoints: 12,
    sleepHours: 5.5,
    calories: 1850,
    lastSync: Date.now()
  });

  const logActivity = useCallback((type: ActivityLog['type'], description: string, status: ActivityLog['status'] = 'INFO') => {
    const newLog: ActivityLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type,
      description,
      status
    };
    setActivities(prev => [newLog, ...prev].slice(0, 50));
  }, []);

  const disciplineScore = useMemo(() => {
    if (tasks.length === 0) return 100;
    const completed = tasks.filter(t => t.completed).length;
    return Math.round((completed / tasks.length) * 100);
  }, [tasks]);

  const disciplineStats: DisciplineStats = {
    salah: salahScore,
    discipline: disciplineScore,
    ...financialStats
  };

  const missionManifest = useMemo(() => {
    const now = Date.now();
    
    // 1. Sector: Nuclear Milestones (Upcoming Exams)
    const upcomingExams = [...EXAMS]
      .filter(exam => new Date(exam.date).getTime() > now)
      .map(exam => ({
        id: `exam-${exam.name}`,
        name: exam.name,
        date: exam.date,
        type: 'NUCLEAR_MILESTONE' as const
      }));

    // 2. Sector: Tactical Directives (Active Critical Tasks)
    const criticalDirectives = tasks
      .filter(t => t.priority === 'CRITICAL' && !t.completed)
      .map(t => {
        // Build valid ISO string for date comparison
        const dateStr = t.due.includes('T') ? t.due : `${t.due}T${t.startTime || '00:00'}:00`;
        const taskDate = new Date(dateStr);
        return {
          id: `task-${t.id}`,
          name: t.title,
          date: taskDate.toISOString(),
          type: 'TACTICAL_DIRECTIVE' as const
        };
      })
      .filter(t => new Date(t.date).getTime() > (now - 7200000)); // Show tasks up to 2 hours past due

    // 3. Command Merge & Urgency Sort
    const combined = [...upcomingExams, ...criticalDirectives].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return combined.slice(0, 5); // Keep manifest focused on top 5
  }, [tasks]);

  const handleFinancialUpdate = (amount: number, type: 'income' | 'expense') => {
      setFinancialStats(prev => {
          const delta = amount / 500; 
          const newSpending = type === 'expense' 
            ? Math.min(100, prev.spending + delta)
            : Math.max(0, prev.spending - delta);
          
          logActivity('FINANCE', `${type === 'income' ? 'Infusion' : 'Leak'} of ৳${amount} logged.`, type === 'income' ? 'SUCCESS' : 'WARNING');

          return { ...prev, spending: newSpending };
      });
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono p-2 sm:p-4 md:p-6 lg:p-8 selection:bg-green-900 selection:text-green-300 scroll-smooth">
      <div className="max-w-7xl mx-auto border-2 border-green-800/50 bg-gray-900/70 backdrop-blur-sm p-3 sm:p-4 md:p-6 rounded-lg transition-all duration-500 shadow-[0_0_20px_rgba(22,163,74,0.4)]">
        <Header />
        <div className="mb-6">
          <CountdownClock events={missionManifest} />
        </div>
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6">
          <div className="lg:col-span-3 space-y-4 md:space-y-6 flex flex-col">
            <div id="core-monitor"><ControlPanel stats={disciplineStats} tasks={tasks} isMeltdown={false} prayers={prayers} /></div>
            <div id="biometric-matrix"><HealthMonitor onSync={setHealthData} /></div>
            <div id="capital-flow"><FinancialMonitor onUpdate={handleFinancialUpdate} /></div>
            <OperationalHistory activities={activities} />
          </div>
          <div className="md:col-span-1 lg:col-span-6 space-y-4 md:space-y-6 flex flex-col order-first lg:order-none">
             <AriaMessageDisplay stats={disciplineStats} tasks={tasks} prayers={prayers} contacts={contacts} health={healthData} />
             <div id="core-command"><AriaChat tasks={tasks} setTasks={setTasks} stats={disciplineStats} health={healthData} contacts={contacts} prayers={prayers} /></div>
             <div id="strategic-scheduler"><ScheduleTimeline tasks={tasks} setTasks={setTasks} onLog={logActivity} /></div>
          </div>
          <div className="md:col-span-2 lg:col-span-3 space-y-4 md:space-y-6 flex flex-col">
            <DisciplineMonitor stats={disciplineStats} setSalahScore={setSalahScore} contacts={contacts} setContacts={setContacts} externalPrayers={prayers} setExternalPrayers={setPrayers} onLog={logActivity} />
            <NewsFeed isMeltdown={false} />
            <ResourceVault />
          </div>
        </main>
      </div>
    </div>
  );
};

// Fixed: Module '"file:///App"' has no default export.
export default App;
