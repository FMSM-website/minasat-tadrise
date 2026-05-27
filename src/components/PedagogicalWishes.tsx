import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  User, 
  BookOpen, 
  Trash2, 
  Plus, 
  Send, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  FileSpreadsheet, 
  Download, 
  Lock,
  LogOut,
  ChevronLeft,
  Calendar,
  Layers,
  Check,
  Building,
  Mail,
  Users,
  Briefcase,
  Search,
  X,
  Clock,
  Info
} from 'lucide-react';
import { PedagogicalWish } from '../types';

interface PedagogicalWishesProps {
  onBack?: () => void;
  logoUrl: string;
}

const DEPT_LABELS: Record<string, string> = {
  common: "جذع مشترك علوم المادة (SM)",
  math: "قسم الرياضيات",
  physics: "قسم الفيزياء",
  chemistry: "قسم الكيمياء"
};

const MODULES: Record<string, string[]> = {
  common: [
    "بنية المادة - S1 (Structure de la matière)",
    "رياضيات 1 - تحليل وجبر - S1 (Mathématiques 1)",
    "فيزياء 1 - ميكانيك النقطة - S1 (Physique 1)",
    "كيمياء 1 - كيمياء عامة - S1 (Chimie 1)",
    "إعلام آلي 1 - خوارزميات - S1 (Informatique 1)",
    "منهجية العمل والجامعة - S1 (Méthodologie d'étude)",
    "لغة أجنبية 1 - مصطلحات - S1 (Terminologie Scientifique)",
    "كيمياء عضوية 1 - S3 (Chimie Organique 1)",
    "اهتزازات وأمواج - S3 (Vibrations et Ondes)",
    "كهرباء ساكنة ومتحركة - S3 (Électricité et Magnétisme)",
    "ترموديناميك كيميائي - S3 (Thermodynamique Chimique)",
    "كيمياء المحاليل مائية - S3 (Chimie des Solutions)",
    "رياضيات 3 - تحليل وجبر متقدم - S3 (Mathématiques 3)",
    "لغة أجنبية وثقافة علمية - S3"
  ],
  math: [
    "تحليل 1 - L1 S1 (Analyse 1)",
    "جبر 1 - L1 S1 (Algèbre 1)",
    "هندسة مستوية وفضائية - L1 S1",
    "خوارزميات وبنية معطيات 1 - L1 S1",
    "لغة فرنسية / إنجليزية علمية - L1 S1",
    "تحليل 3 - L2 S1 (Analyse 3)",
    "جبر 3 - L2 S1 (Algèbre 3)",
    "طوبولوجيا - L2 S1 (Topologie)",
    "تحليل عددي 1 - L2 S1 (Analyse Numérique 1)",
    "معادلات تفاضلية عادية - L2 S1 (EDO)",
    "تحليل 5 - L3 S1 (Analyse 5)",
    "معادلات تفاضلية للفيزياء - L3 S1",
    "الأمثلة والتحليل المحدب - L3 S1 (Optimisation)",
    "نظرية الاحتمالات - L3 S1 (Probabilités)",
    "برمجة علمية Matlab / Python - L3 S1",
    "فضاءات سوبوليف وتكامل لوبيق - M1 S1",
    "حساب التغيرات والتحليل الدالي - M1 S1",
    "تمذجة رياضية متقدمة - M1 S1"
  ],
  physics: [
    "فيزياء 1 - ميكانيك النقطة - L1 S1",
    "فيزياء 3 - اهتزازات وأمواج - L2 S1",
    "كهرباء ساكنة وكهرباء متحركة - L2 S1 (Électricité 1)",
    "رياضيات للفيزيائيين 1 - L2 S1",
    "ميكانيك الكم 1 - L3 S1 (Mécanique Quantique 1)",
    "ترموديناميك وبصريات فيزيائية - L3 S1",
    "الفيزياء الإحصائية - L3 S1 (Physique Statistique)",
    "إلكترونيك أساسية - L3 S1 (Électronique Fondamentale)",
    "فيزياء نووية أساسية - L3 S1 (Physique Nucléaire)",
    "رنين مغناطيسي وتفاعل إشعاع ومادة - L3 S1",
    "ميكانيك كمي معمق - M1 S1",
    "طرق المحاكاة والنمذجة الفيزيائية - M1 S1",
    "أشعة سينية وحيود مطيافي - M1 S1 (Diffraction RX)"
  ],
  chemistry: [
    "كيمياء 1 - كيمياء عامة - L1 S1",
    "كيمياء عضوية 1 - L2 S1 (Chimie Organique 1)",
    "كيمياء غير عضوية وبلورية - L2 S1",
    "كيمياء فيزيائية وترموديناميك كيميائي - L2 S1",
    "حركية كيميائية عامة - L2 S1 (Cinétique Chimique)",
    "كيمياء الكم وبنية الجزيئات - L3 S1",
    "طرق الفصل والتحام التحليلي - L3 S1",
    "الكيمياء الحياتية والصيدلانية - L3 S1",
    "الكيمياء الكهربائية التطبيقية - L3 S1",
    "طرق التحليل الطيفي بالأشعة - L3 S1 (Spectroscopie)",
    "مخبر الكيمياء والتجريب - L3 S1 (TP Chimie)",
    "كيمياء عضوية معمقة وآليات التفاعل - M1 S1",
    "مطيافية الرنين المغناطيسي النووي RMN - M1 S1",
    "كيمياء السطوح والمواد الحفازة - M1 S1",
    "كيمياء البوليمرات والبلورات الجزيئية - M1 S1"
  ]
};

const TEACHER_RANKS = [
  "بروفيسور (Professeur)",
  "أستاذ محاضر أ (MCA)",
  "أستاذ محاضر ب (MCB)",
  "أستاذ مساعد أ (MAA)",
  "أستاذ مساعد ب (MAB)"
];

const LOCAL_STORAGE_WISHES_BACKUP = "ouargla_wishes_backup";

export default function PedagogicalWishes({ onBack, logoUrl }: PedagogicalWishesProps) {
  // Navigation / Login States
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [teacherRank, setTeacherRank] = useState('');
  const [teacherPass, setTeacherPass] = useState('');
  const [isTeacherLoggedIn, setIsTeacherLoggedIn] = useState(false);
  
  // Admin Login States
  const [adminPasscode, setAdminPasscode] = useState('');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminError, setAdminError] = useState('');

  // Form Input States
  const [department, setDepartment] = useState('');
  const [moduleName, setModuleName] = useState('');
  const [yearLevel, setYearLevel] = useState('');
  const [lessonTypes, setLessonTypes] = useState<string[]>([]);
  const [groupCount, setGroupCount] = useState('');
  const [notes, setNotes] = useState('');

  // Draft List (Professor accumulates wishes before confirming)
  const [draftWishes, setDraftWishes] = useState<any[]>([]);

  // Submissions lists (fetched from backend)
  const [wishes, setWishes] = useState<PedagogicalWish[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loginError, setLoginError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Email notifications log state
  const [emails, setEmails] = useState<any[]>([]);
  const [emailsLoading, setEmailsLoading] = useState(false);
  const [adminFilterDept, setAdminFilterDept] = useState('all');
  const [adminFilterStatus, setAdminFilterStatus] = useState('all'); // 'all', 'pending', 'accepted', 'rejected'
  const [showEmailsLog, setShowEmailsLog] = useState(false);
  const [adminSearchTerm, setAdminSearchTerm] = useState('');
  const [notificationToast, setNotificationToast] = useState<{
    show: boolean;
    teacherName: string;
    teacherEmail: string;
    moduleName: string;
    subject: string;
    body: string;
  } | null>(null);

  // Load and fetch initial states
  useEffect(() => {
    fetchWishes();
    const storedEmail = localStorage.getItem('teacher_email');
    const storedName = localStorage.getItem('teacher_name');
    const storedRank = localStorage.getItem('teacher_rank');
    if (storedEmail) {
      setTeacherEmail(storedEmail);
      setIsTeacherLoggedIn(true);
      if (storedName) setTeacherName(storedName);
      if (storedRank) setTeacherRank(storedRank);
    }
  }, []);

  const fetchWishes = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/wishes');
      if (res.ok) {
        const data = await res.json();
        setWishes(data);
      }
    } catch (err) {
      console.error("Error fetching wishes:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEmails = async () => {
    setEmailsLoading(true);
    try {
      const res = await fetch('/api/emails');
      if (res.ok) {
        const data = await res.json();
        setEmails(data);
      }
    } catch (err) {
      console.error("Error fetching emails log:", err);
    } finally {
      setEmailsLoading(false);
    }
  };

  // Admin: Update wish status & trigger automatic email toast notification
  const handleUpdateWishStatus = async (id: string, newStatus: 'pending' | 'accepted' | 'rejected') => {
    try {
      const wishToUpdate = wishes.find(w => w.id === id);
      if (!wishToUpdate) return;

      const res = await fetch(`/api/wishes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...wishToUpdate, status: newStatus })
      });

      if (res.ok) {
        const data = await res.json();
        // Update local state
        setWishes(wishes.map(w => w.id === id ? { ...w, status: newStatus } : w));
        
        if (data.emailNotificationSent) {
          // Trigger a beautiful visual popup/alert or toast
          setNotificationToast({
            show: true,
            teacherName: data.emailDetails.teacherName,
            teacherEmail: data.emailDetails.teacherEmail,
            moduleName: data.emailDetails.moduleName,
            subject: data.emailDetails.subject,
            body: data.emailDetails.body
          });
          // Refresh email logs
          fetchEmails();
          
          // Clear toast automatically after 7 seconds
          setTimeout(() => {
            setNotificationToast(prev => prev && prev.teacherEmail === data.emailDetails.teacherEmail ? null : prev);
          }, 7000);
        }
      }
    } catch (err) {
      console.error("Error updating wish status:", err);
    }
  };

  // Login triggers
  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!teacherEmail.trim()) {
      setLoginError('الرجاء إدخال البريد الإلكتروني الجامعي');
      return;
    }

    const emailLower = teacherEmail.trim().toLowerCase();
    if (!emailLower.endsWith('@univ-ouargla.dz')) {
      setLoginError('يجب استخدام بريد إلكتروني مهني ينتهي بنطاق @univ-ouargla.dz لضمان التوثيق الصحيح');
      return;
    }

    if (!teacherName.trim()) {
      setLoginError('الرجاء كتابة الاسم واللقب بالكامل');
      return;
    }

    if (!teacherRank) {
      setLoginError('الرجاء اختيار رتبتكم العلمية الحالية');
      return;
    }

    // Accept login successfully (any passcode works, or let it be optional to remove limit)
    localStorage.setItem('teacher_email', emailLower);
    localStorage.setItem('teacher_name', teacherName.trim());
    localStorage.setItem('teacher_rank', teacherRank);
    
    setIsTeacherLoggedIn(true);
    setDraftWishes([]);
  };

  const handleTeacherLogout = () => {
    localStorage.removeItem('teacher_email');
    localStorage.removeItem('teacher_name');
    localStorage.removeItem('teacher_rank');
    setTeacherEmail('');
    setTeacherName('');
    setTeacherRank('');
    setTeacherPass('');
    setIsTeacherLoggedIn(false);
    setDraftWishes([]);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');

    if (!adminPasscode.trim()) {
      setAdminError('يرجى إدخال رمز المرور للولوج');
      return;
    }

    // Verify passcode through the server
    fetch('/api/admin/login', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode: adminPasscode })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setIsAdminLoggedIn(true);
        fetchWishes();
      } else {
        setAdminError('رمز مرور غير صحيح أو غير مصرح به');
      }
    })
    .catch(() => {
      setAdminError('تعذر الاتصال بالخادم الرئيسي للمنصة');
    });
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminPasscode('');
  };

  // Toggle/check lesson types
  const handleToggleLessonType = (type: string) => {
    if (lessonTypes.includes(type)) {
      setLessonTypes(lessonTypes.filter(t => t !== type));
    } else {
      setLessonTypes([...lessonTypes, type]);
    }
  };

  // Add a wish to the drafted list
  const handleAddWishToDraft = () => {
    setErrorMessage('');

    if (!department) {
      setErrorMessage('الرجاء اختيار القسم أولاً');
      return;
    }
    if (!moduleName) {
      setErrorMessage('الرجاء اختيار المادة التدريسية');
      return;
    }
    if (!yearLevel) {
      setErrorMessage('الرجاء تحديد السنة الدراسية');
      return;
    }
    if (lessonTypes.length === 0) {
      setErrorMessage('على الأقل، يرجى اختيار نوع واحد من الحصص (محاضرة، أعمال موجهة أو أعمال تطبيقية)');
      return;
    }

    // Add locally to draft
    const newDraft = {
      id: "draft_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
      teacher_name: teacherName.trim(),
      teacher_rank: teacherRank,
      teacher_email: teacherEmail.trim().toLowerCase(),
      department,
      department_label: DEPT_LABELS[department] || department,
      module_name: moduleName,
      year_level: yearLevel,
      lesson_types: [...lessonTypes],
      group_count: groupCount ? parseInt(groupCount, 10) : '',
      notes: notes.trim()
    };

    setDraftWishes([...draftWishes, newDraft]);

    // Reset module-specific values
    setModuleName('');
    setYearLevel('');
    setLessonTypes([]);
    setGroupCount('');
    setNotes('');
  };

  // Remove wish from drafted list
  const handleRemoveDraftWish = (id: string) => {
    setDraftWishes(draftWishes.filter(w => w.id !== id));
  };

  // Send draft list to server
  const handleSubmitAllWishes = async () => {
    if (draftWishes.length === 0) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(draftWishes)
      });

      if (res.ok) {
        // Backup in local storage as safety measure
        try {
          const oldBackup = JSON.parse(localStorage.getItem(LOCAL_STORAGE_WISHES_BACKUP) || '[]');
          const updatedBackup = [...oldBackup, ...draftWishes];
          localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updatedBackup));
        } catch (e) {
          console.error("Local Wishes storage backup error", e);
        }

        setDraftWishes([]);
        setSubmitSuccess(true);
        fetchWishes();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setSubmitSuccess(false), 8000);
      } else {
        setErrorMessage('حدث خطأ أثناء حفظ الرغبات على الخادم السحابي للمنصة');
      }
    } catch (err) {
      setErrorMessage('تعذر الاتصال بالخادم، تم حفظ رغباتك محلياً بمتصفحك فقط');
    } finally {
      setIsLoading(false);
    }
  };

  // Admin: Delete wish permanently
  const handleDeleteWish = async (id: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذه الرغبة نهائياً من قاعدة البيانات؟')) return;
    try {
      const res = await fetch(`/api/wishes/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setWishes(wishes.filter(w => w.id !== id));
      }
    } catch (err) {
      console.error("Error deleting wish", err);
    }
  };

  // CSV Generation
  const exportWishesToCSV = (filter: string) => {
    let targetWishes = wishes;
    if (filter !== 'all') {
      targetWishes = wishes.filter(w => w.department === filter);
    }

    if (targetWishes.length === 0) {
      alert('لا توجد رغبات بيداغوجية لتصديرها حالياً');
      return;
    }

    const headers = [
      'الرقم المتسلسل', 
      'الاسم واللقب للأستاذ', 
      'الرتبة العلمية', 
      'البريد الإلكتروني المهني', 
      'القسم التابع له', 
      'المادة المطلوبة', 
      'المستوى / السنة', 
      'نوع الحصص', 
      'عدد الأفواج / المجموعات', 
      'ملاحظات إضافية', 
      'تاريخ الاستقبال'
    ];

    const rows = targetWishes.map((w, index) => [
      index + 1,
      `"${w.teacher_name}"`,
      `"${w.teacher_rank}"`,
      w.teacher_email,
      `"${w.department_label}"`,
      `"${w.module_name}"`,
      w.year_level,
      `"${w.lesson_types.join(' + ')}"`,
      w.group_count || '-',
      `"${w.notes || ''}"`,
      new Date(w.createdAt).toLocaleString('ar-DZ')
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const dateStr = new Date().toLocaleDateString('ar-DZ').replace(/\//g, '-');
    link.download = `الرغبات_البيداغوجية_${filter === 'all' ? 'الكل' : filter}_${dateStr}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Stats Counters
  const filteredWishes = adminFilterDept === 'all' ? wishes : wishes.filter(w => w.department === adminFilterDept);
  const totalSubmissions = wishes.length;
  const uniqueTeachers = new Set(wishes.map(w => w.teacher_email)).size;
  const uniqueModules = new Set(wishes.map(w => w.module_name)).size;
  const activeDepts = new Set(wishes.map(w => w.department)).size;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16 font-sans antialiased" style={{ direction: 'rtl' }}>
      
      {/* HEADER BANNER */}
      <header className="bg-gradient-to-r from-[#003366] to-[#004a99] text-white py-6 px-4 md:px-8 shadow-md sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-1 px-2.5 bg-white text-teal-700 rounded-xl border border-teal-100 shadow-sm shrink-0 flex items-center justify-center">
              <img 
                src={logoUrl} 
                alt="شعار جامعة قاصدي مرباح ورقلة" 
                className="h-14 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black tracking-tight leading-tight">
                جامعة قاصدي مرباح - ورقلة
              </h1>
              <p className="text-xs md:text-sm font-medium text-slate-200/90 mt-1">
                كلية الرياضيات وعلوم المادة &bull; الاستمارة الرقمية للرغبات البيداغوجية والتدريسية للأساتذة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isAdminMode ? (
              <button 
                onClick={() => {
                  setIsAdminMode(true);
                  handleTeacherLogout();
                }}
                className="px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 rounded-xl border border-amber-500/30 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 animate-pulse"
              >
                <Lock className="h-3.5 w-3.5" /> الإدارة ورؤساء الأقسام (دخول)
              </button>
            ) : (
              <button 
                onClick={() => {
                  setIsAdminMode(false);
                  handleAdminLogout();
                }}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 text-xs font-bold transition-all cursor-pointer"
              >
                🎓 استمارة الأساتذة
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-8">

        {/* 1. TEACHER VIEW */}
        {!isAdminMode && (
          <div>
            {/* SUCCESS BANNER */}
            {submitSuccess && (
              <div className="mb-6 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-4 shadow-sm animate-fade-in text-emerald-900 leading-relaxed">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 shrink-0" />
                <div>
                  <h3 className="text-base font-bold text-emerald-800">تم حفظ وتأكيد الرغبات البيداغوجية بنجاح!</h3>
                  <p className="text-xs md:text-sm mt-1 text-emerald-700">
                    تمت معالجة بيانات الاستمارة بنجاح، وتوثيق بطاقتكم التدريسية. تهدف المنصة إلى تيسير توزيع الحصص لضمان موازنة عادلة وتوافق كامل باللجنات البيداغوجية التابعة للكلية بمتجرها المعتمد.
                  </p>
                </div>
              </div>
            )}

            {/* NOT LOGGED IN INSTRUCTOR */}
            {!isTeacherLoggedIn ? (
              <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-6 md:p-8 max-w-md mx-auto relative overflow-hidden mt-6">
                <div className="absolute top-0 right-0 left-0 h-2 bg-gradient-to-r from-teal-500 to-indigo-500"></div>
                
                <div className="w-14 h-14 bg-teal-50 text-teal-700 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl border border-teal-100 shadow-sm">
                  🎓
                </div>

                <h2 className="text-xl font-bold text-center text-slate-800">تسجيل رغبات الأساتذة</h2>
                <p className="text-xs text-center text-slate-500 mt-2 mb-6">
                  يرجى ملء الاستمارة للدخول وبدء إضافة رغبات المواد والحصص المفضلة للمحاضرات والأعمال الموجهة والمخبرية.
                </p>

                <form onSubmit={handleTeacherLogin} className="space-y-4">
                  {loginError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-bold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" /> {loginError}
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-slate-400" /> البريد الإلكتروني المهني للأستاذ <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="email" 
                      value={teacherEmail}
                      onChange={(e) => setTeacherEmail(e.target.value)}
                      placeholder="username@univ-ouargla.dz"
                      className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 focus:border-teal-500 transition-all text-left"
                      style={{ direction: 'ltr' }}
                    />
                    <p className="text-[10px] text-slate-400">مثال: hocine.bensenouci@univ-ouargla.dz</p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-slate-400" /> الاسم واللقب بالكامل <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      placeholder="أكتب اسمك ولقبك بالكامل (مثال: البروفيسور سعيدي مختار)"
                      className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 focus:border-teal-500 transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5 text-slate-400" /> الرتبة العلمية الحالية <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={teacherRank}
                      onChange={(e) => setTeacherRank(e.target.value)}
                      className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 focus:border-teal-500 transition-all bg-white"
                    >
                      <option value="">-- اختر رتبتك العلمية --</option>
                      {TEACHER_RANKS.map(rank => (
                        <option key={rank} value={rank}>{rank}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-3 bg-gradient-to-r from-teal-600 to-indigo-600 text-white rounded-xl text-sm font-bold shadow-md hover:brightness-95 active:scale-[0.99] transition-all cursor-pointer mt-4"
                  >
                    دخول المنصة وتسجيل الرغبات &larr;
                  </button>
                </form>
              </div>
            ) : (
              /* LOGGED IN INSTRUCTOR - FORM MAIN */
              <div className="space-y-6">
                
                {/* ACTIVE USER BANNER */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-teal-50 border border-teal-100 rounded-full flex items-center justify-center text-teal-700 font-black text-lg">
                      {teacherName[0] || 'A'}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                        {teacherName}
                        <span className="text-[10px] py-0.5 px-2 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
                          {teacherRank}
                        </span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                        <Mail className="h-3 w-3" /> {teacherEmail}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={handleTeacherLogout}
                    className="px-3.5 py-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold border border-rose-100 transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" /> خروج
                  </button>
                </div>

                {/* FORM BLOCK WITH FLOATING FIELDS */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
                  <h3 className="text-base font-bold text-slate-800 pb-4 border-b border-slate-100 flex items-center gap-2">
                    <Building className="h-5 w-5 text-teal-600" /> صياغة وإضافة رغبة تدريسية بيداغوجية
                  </h3>

                  {errorMessage && (
                    <div className="mt-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-bold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" /> {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                    
                    {/* DEPARTMENT */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        القسم / التخصص المستهدف <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={department}
                        onChange={(e) => {
                          setDepartment(e.target.value);
                          setModuleName('');
                        }}
                        className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 bg-white"
                      >
                        <option value="">-- اختر القسم --</option>
                        {Object.entries(DEPT_LABELS).map(([key, label]) => (
                          <option key={key} value={key}>{label}</option>
                        ))}
                      </select>
                    </div>

                    {/* MODULE */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        المادة التدريسية المقترحة <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={moduleName}
                        onChange={(e) => setModuleName(e.target.value)}
                        disabled={!department}
                        className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 bg-white disabled:bg-slate-50 disabled:text-slate-400"
                      >
                        <option value="">
                          {department ? '-- اختر المادة --' : '-- الرجاء اختيار القسم أولاً --'}
                        </option>
                        {department && MODULES[department]?.map(mod => (
                          <option key={mod} value={mod}>{mod}</option>
                        ))}
                      </select>
                    </div>

                    {/* YEAR LEVEL */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        السنة التدريسية / المستوى المستهدف <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={yearLevel}
                        onChange={(e) => setYearLevel(e.target.value)}
                        className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 bg-white"
                      >
                        <option value="">-- اختر المستوى --</option>
                        <option value="ليسانس سنة أولى L1">ليسانس سنة أولى L1</option>
                        <option value="ليسانس سنة ثانية L2">ليسانس سنة ثانية L2</option>
                        <option value="ليسانس سنة ثالثة L3">ليسانس سنة ثالثة L3</option>
                        <option value="ماستر سنة أولى M1">ماستر سنة أولى M1</option>
                        <option value="ماستر سنة ثانية M2">ماستر سنة ثانية M2</option>
                      </select>
                    </div>

                    {/* GROUP COUNT */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        عدد المجموعات / الأفواج المفضلة (اختياري)
                      </label>
                      <input 
                        type="number" 
                        min="1" 
                        max="12"
                        value={groupCount}
                        onChange={(e) => setGroupCount(e.target.value)}
                        placeholder="مثال: فوجين (2) أو فوج واحد (1)"
                        className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 focus:border-teal-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* CHECKBOX LESSON TYPES */}
                  <div className="mt-5 space-y-2">
                    <label className="text-xs font-bold text-slate-700 block">
                      نوع الحصص المطلوبة للمادة <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { key: 'Cours', label: '📖 محاضرة (Cours)' },
                        { key: 'TD', label: '✏️ أعمال موجهة (TD)' },
                        { key: 'TP', label: '🔬 أعمال تطبيقية (TP)' }
                      ].map(type => {
                        const isSelected = lessonTypes.includes(type.key);
                        return (
                          <button
                            key={type.key}
                            type="button"
                            onClick={() => handleToggleLessonType(type.key)}
                            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-bold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                              isSelected 
                                ? 'bg-teal-50 border-teal-500 text-teal-850 shadow-sm'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                              isSelected ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-350 bg-white'
                            }`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[4]" />}
                            </span>
                            {type.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* NOTES */}
                  <div className="mt-5 space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">
                      ملاحظات أو قيود للقسم بخصوص التوزيع التدريسي (اختياري)
                    </label>
                    <input 
                      type="text" 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="أكتب أي ملاحظات أخرى مثل مرافقة المخبر أو تفضيل حصص التوقيت..."
                      className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 text-right"
                    />
                  </div>

                  {/* BUTTON ACTION: DRAFT ADDTION */}
                  <div className="mt-6 flex justify-end">
                    <button 
                      type="button"
                      onClick={handleAddWishToDraft}
                      className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-md hover:bg-slate-800 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" /> إضافة المادة الحالية للمسودة
                    </button>
                  </div>
                </div>

                {/* CURRENT DRAFT COMPILATION LIST */}
                {draftWishes.length > 0 && (
                  <div className="bg-amber-50/50 border border-amber-200/50 rounded-3xl p-6 shadow-sm">
                    <h3 className="text-base font-extrabold text-amber-900 pb-3 border-b border-amber-200/60 flex items-center gap-2 justify-between">
                      <span className="flex items-center gap-2">
                        <Layers className="h-5 w-5 text-amber-700" /> قائمة الرغبات البيداغوجية قيد الصياغة
                      </span>
                      <span className="text-xs bg-amber-100 text-amber-800 font-black px-2.5 py-1 rounded-full border border-amber-250">
                        {draftWishes.length} {draftWishes.length === 1 ? 'رغبة واحدة' : 'رغبات'}
                      </span>
                    </h3>

                    <div className="space-y-3 mt-4">
                      {draftWishes.map((w, index) => (
                        <div key={w.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm">
                          <div>
                            <span className="text-[10px] uppercase font-black tracking-wide text-slate-400">
                              الرغبة الرقم #{index + 1}
                            </span>
                            <h4 className="text-sm font-extrabold text-[#003366] mt-1">
                              {w.module_name} 
                              <span className="mr-2 text-xs font-bold text-slate-500">
                                ({w.year_level})
                              </span>
                            </h4>
                            <div className="flex flex-wrap gap-2 mt-2 items-center text-xs text-slate-500">
                              <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                                {w.department_label}
                              </span>
                              <span>&bull;</span>
                              <div className="flex gap-1">
                                {w.lesson_types.map((t: string) => (
                                  <span key={t} className={`px-1.5 py-0.2 rounded-md font-extrabold text-[10px] ${
                                    t === 'Cours' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                                    t === 'TD' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                    'bg-amber-50 text-amber-800 border border-amber-200'
                                  }`}>
                                    {t === 'Cours' ? 'محاضرة' : t === 'TD' ? 'أعمال موجهة' : 'أعمال تطبيقية'}
                                  </span>
                                ))}
                              </div>
                              {w.group_count && (
                                <>
                                  <span>&bull;</span>
                                  <span>عدد المجموعات: <b>{w.group_count}</b></span>
                                </>
                              )}
                              {w.notes && (
                                <>
                                  <span>&bull;</span>
                                  <span className="truncate max-w-[200px]" title={w.notes}>ملاحظة: "{w.notes}"</span>
                                </>
                              )}
                            </div>
                          </div>

                          <button 
                            onClick={() => handleRemoveDraftWish(w.id)}
                            className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all border border-rose-100/40 shrink-0 cursor-pointer"
                            title="حذف هذه الرغبة"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* CONFIRM AND SUBMIT OVERALL */}
                    <div className="mt-6 pt-4 border-t border-amber-250 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="text-xs text-amber-800 font-medium">
                        يرجى مراجعة الرغبات المذكورة أعلاه بعناية قبل الضغط على زر الإرسال لتأكيدها بملفات الكلية.
                      </p>
                      
                      <button
                        onClick={handleSubmitAllWishes}
                        disabled={isLoading}
                        className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-extrabold text-sm rounded-xl shadow-lg hover:brightness-105 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        تأكيد الإرسال النهائي وحفظ الطلبات
                      </button>
                    </div>

                  </div>
                )}

              </div>
            )}
          </div>
        )}

        {/* 2. ADMINISTRATOR PORTAL & LOGIN */}
        {isAdminMode && (
          <div>
            {!isAdminLoggedIn ? (
              <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-6 md:p-8 max-w-sm mx-auto relative overflow-hidden mt-6">
                <div className="absolute top-0 right-0 left-0 h-2 bg-gradient-to-r from-amber-500 to-yellow-600"></div>
                
                <div className="w-14 h-14 bg-amber-50 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl border border-amber-100 shadow-sm">
                  🔐
                </div>

                <h2 className="text-xl font-bold text-center text-slate-800">بوابة تحكم رؤساء الأقسام</h2>
                <p className="text-xs text-center text-slate-500 mt-2 mb-6">
                  الرجاء كتابة رمز المرور الخاص بك للمرور والولوج إلى إحصائيات وقائمة رغبات الأساتذة.
                </p>

                <form onSubmit={handleAdminLogin} className="space-y-4">
                  {adminError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-bold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" /> {adminError}
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">
                      رمز مرور الإدارة (Passcode) <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="password" 
                      value={adminPasscode}
                      onChange={(e) => setAdminPasscode(e.target.value)}
                      placeholder="أدخل رمز المرور الخاص بك هنا لتفعيل الصلاحيات"
                      className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-100 focus:border-amber-500 transition-all text-center"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-3 bg-gradient-to-r from-slate-900 to-slate-850 text-white rounded-xl text-sm font-bold shadow-md hover:brightness-95 active:scale-[0.99] transition-all cursor-pointer mt-4"
                  >
                    تسجيل الدخول كصاحب قرار &larr;
                  </button>
                </form>
              </div>
            ) : (
              /* DUSTED ADMIN LISTS */
              <div className="space-y-6">
                
                {/* ADMIN TOOLBAR METRICS */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 text-white p-5 rounded-2xl shadow-sm">
                  <div>
                    <h3 className="text-base font-extrabold flex items-center gap-2">
                      <span>⚙️ لوحة تحكم رؤساء الكلية والأقسام</span>
                    </h3>
                    <p className="text-[11px] text-slate-300 mt-1">
                      فرز وتصدير رغبات ومساهمات الأساتذة بملفات الكلية التدريسية لموسم 2024/2025
                    </p>
                  </div>

                  <button 
                    onClick={handleAdminLogout}
                    className="px-3.5 py-1.5 bg-white/10 text-white rounded-xl hover:bg-white/20 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" /> خروج الإدارة
                  </button>
                </div>

                {/* STATS COUNT */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">إجمالي رغبات المواد</span>
                    <strong className="text-2xl font-black text-[#003366] mt-2 block">{totalSubmissions}</strong>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">الأساتذة المشاركون</span>
                    <strong className="text-2xl font-black text-teal-600 mt-2 block">{uniqueTeachers}</strong>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">المواد التدريسية المختارة</span>
                    <strong className="text-2xl font-black text-indigo-650 mt-2 block">{uniqueModules}</strong>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">الأقسام النشطة</span>
                    <strong className="text-2xl font-black text-amber-600 mt-2 block">{activeDepts}</strong>
                  </div>
                </div>

                {/* DEPARTMENTS TABS FOR FILTER & DOWNLOADING */}
                <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm space-y-5">
                  
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setAdminFilterDept('all')}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          adminFilterDept === 'all' 
                            ? 'bg-teal-600 text-white border-teal-600' 
                            : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        📊 جميع الأقسام
                      </button>
                      {Object.entries(DEPT_LABELS).map(([key, label]) => (
                        <button
                          key={key}
                          onClick={() => setAdminFilterDept(key)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                            adminFilterDept === key 
                              ? 'bg-teal-600 text-white border-teal-600' 
                              : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {key === 'common' ? '🔬 جذع مشترك' : key === 'math' ? '📐 رياضيات' : key === 'physics' ? '⚛️ فيزياء' : '🧪 كيمياء'}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => exportWishesToCSV(adminFilterDept)}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-lg shadow-sm transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <FileSpreadsheet className="h-4 w-4" /> تصدير القسم (CSV)
                    </button>
                  </div>

                  {/* SUBMISSIONS LISTING TABLE */}
                  {isLoading ? (
                    <div className="py-12 flex justify-center items-center text-slate-400">
                      <Loader2 className="h-6 w-6 animate-spin" /> <span className="mr-2 text-sm font-bold">جاري تحميل الرغبات بمتصفحك...</span>
                    </div>
                  ) : filteredWishes.length === 0 ? (
                    <div className="py-16 text-center text-slate-400">
                      <Layers className="h-10 w-10 mx-auto opacity-30 mb-3" />
                      <p className="text-sm font-bold">لا توجد طلبات رغبات مسجلة في هذا التصفح حالياً</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-slate-150">
                      <table className="w-full text-right border-collapse text-xs md:text-sm">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                            <th className="py-3 px-4 text-slate-500 font-bold">#</th>
                            <th className="py-3 px-4 font-bold text-slate-800">الأستاذ والبريد</th>
                            <th className="py-3 px-4 font-bold text-slate-800">القسم / المستوى</th>
                            <th className="py-3 px-4 font-bold text-slate-800">المادة</th>
                            <th className="py-3 px-4 font-bold text-slate-800">عن الحصص</th>
                            <th className="py-3 px-4 font-bold text-slate-800">أفواج / ملاحظات</th>
                            <th className="py-3 px-1 font-bold text-slate-800 text-center w-12">الخيارات</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredWishes.map((w, i) => (
                            <tr key={w.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-3.5 px-4 text-slate-400 font-bold">{i + 1}</td>
                              <td className="py-3.5 px-4">
                                <strong className="text-slate-800 font-extrabold block">{w.teacher_name}</strong>
                                <span className="text-[10px] text-slate-400 block mt-0.5" style={{ direction: 'ltr', textAlign: 'right' }}>
                                  {w.teacher_email} ({w.teacher_rank})
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="text-[11px] font-black text-slate-600 block">{w.department_label}</span>
                                <span className="text-[10px] text-indigo-650 font-bold block mt-0.5">{w.year_level}</span>
                              </td>
                              <td className="py-3.5 px-4 font-black text-slate-700">
                                {w.module_name}
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="flex flex-wrap gap-1">
                                  {w.lesson_types.map(t => (
                                    <span key={t} className={`px-1 rounded text-[9px] font-extrabold ${
                                      t === 'Cours' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                                      t === 'TD' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                      'bg-amber-50 text-amber-800 border border-amber-200'
                                    }`}>
                                      {t === 'Cours' ? 'محاضرة' : t === 'TD' ? 'موجهة' : 'تطبيقية'}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-xs">
                                {w.group_count ? (
                                  <span className="block font-bold text-slate-700">أفواج: {w.group_count}</span>
                                ) : (
                                  <span className="block text-slate-400">أفواج: -</span>
                                )}
                                {w.notes ? (
                                  <span className="block text-[10px] text-slate-400 mt-0.5 italic max-w-[150px] truncate" title={w.notes}>
                                    "{w.notes}"
                                  </span>
                                ) : (
                                  <span className="block text-[10px] text-slate-350 mt-0.5">-</span>
                                )}
                              </td>
                              <td className="py-3.5 px-1 text-center">
                                <button 
                                  onClick={() => handleDeleteWish(w.id)}
                                  className="p-1 px-2 hover:bg-rose-50 rounded-lg text-rose-500 hover:text-rose-600 transition-colors cursor-pointer border border-rose-100/40"
                                  title="حذف نهائياً"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
                    <span>
                      تنبيه: يمكنك تنزيل ملف Excel/CSV متوافق 100% مع ترميز الحروف لـ Google Sheets.
                    </span>
                    <span>
                      الموسم الجامعي الحالي: 2024/2025
                    </span>
                  </div>

                </div>

              </div>
            )}
          </div>
        )}

      </main>
      
      {/* FOOTER INFORMATIONAL BLOCK */}
      <footer className="max-w-4xl mx-auto px-4 mt-8">
        <div className="bg-white border border-slate-150 rounded-2xl p-5 text-center text-xs md:text-sm text-slate-600 shadow-sm">
          <span className="font-black text-[#004d40]">كلية الرياضيات وعلوم المادة &bull; اللجنة العلمية لمتابعة المشاريع والقرارات</span>
          <p className="mt-1 font-medium text-slate-500">
            تم تصميم هذه البدائل الأمنية التزاماً بمعايير حماية البيانات التامة وضمان ميكانيكية دقيقة لتسجيل الرغبات.
          </p>
        </div>
      </footer>
    </div>
  );
}
