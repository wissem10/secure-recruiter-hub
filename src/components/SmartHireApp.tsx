// @ts-nocheck
import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LayoutDashboard, FileText, Briefcase, Users, BarChart2, Settings, LogOut,
  Upload, CheckCircle2, XCircle, Search, Bell, Shield, ChevronLeft, MapPin,
  SlidersHorizontal, Building2, Mail, Phone, Linkedin, TrendingUp,
  AlertTriangle, Plus, BadgeCheck, ClipboardList, UserCog,
  Flag, Cog, ArrowRight, Clock, FileCheck2, Download, MoreHorizontal,
  MessageSquare, Star, Ban, PlayCircle, PauseCircle, X
} from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  Tooltip, LineChart, Line, CartesianGrid
} from "recharts";

/* ---------------------------------- DATA ---------------------------------- */

const CANDIDATES_INIT = [
  {
    id: 1, name: "Amina Ben Ali", role: "Senior Cloud Engineer", location: "Tunis, Tunisia",
    email: "amina.benali@email.com", phone: "+216 98 765 432", linkedin: "linkedin.com/in/aminabenali",
    experience: 5.2, relevant: 4.7, management: 1.3, growth: 88,
    scores: { skills: 94, experience: 85, education: 90, certifications: 88, languages: 92 },
    skillGap: [
      { skill: "Python", status: "match" }, { skill: "Docker", status: "match" },
      { skill: "AWS", status: "missing" }, { skill: "Kubernetes", status: "missing" },
      { skill: "Terraform", status: "partial" }, { skill: "CI/CD", status: "match" },
      { skill: "Linux", status: "match" },
    ],
    explanation: [
      "Skills matched 94% — excellent match on 15 of 16 required skills",
      "Experience exceeds requirement by 3 years",
      "Master's degree in Computer Engineering",
      "AWS Certified Solutions Architect – Associate",
      "Fluent in English and French",
    ],
    status: "Shortlisted",
  },
  {
    id: 2, name: "David Koffi", role: "Senior Cloud Engineer", location: "Abidjan, Côte d'Ivoire",
    email: "david.koffi@email.com", phone: "+225 07 12 34 56", linkedin: "linkedin.com/in/davidkoffi",
    experience: 4.1, relevant: 3.6, management: 0.5, growth: 74,
    scores: { skills: 88, experience: 79, education: 82, certifications: 70, languages: 85 },
    skillGap: [
      { skill: "Python", status: "match" }, { skill: "Docker", status: "match" },
      { skill: "AWS", status: "match" }, { skill: "Kubernetes", status: "partial" },
      { skill: "Terraform", status: "missing" }, { skill: "CI/CD", status: "match" },
      { skill: "Linux", status: "match" },
    ],
    explanation: [
      "Skills matched 88% — 14 of 16 required skills",
      "Experience meets requirement",
      "Bachelor's degree in Computer Science",
      "Docker Certified Associate",
      "Fluent in English, working French",
    ],
    status: "Shortlisted",
  },
  {
    id: 3, name: "Sara Trabelsi", role: "Senior Cloud Engineer", location: "Sfax, Tunisia",
    email: "sara.trabelsi@email.com", phone: "+216 55 234 111", linkedin: "linkedin.com/in/saratrabelsi",
    experience: 3.4, relevant: 2.9, management: 0.2, growth: 61,
    scores: { skills: 76, experience: 64, education: 80, certifications: 55, languages: 88 },
    skillGap: [
      { skill: "Python", status: "match" }, { skill: "Docker", status: "partial" },
      { skill: "AWS", status: "missing" }, { skill: "Kubernetes", status: "missing" },
      { skill: "Terraform", status: "missing" }, { skill: "CI/CD", status: "match" },
      { skill: "Linux", status: "match" },
    ],
    explanation: [
      "Skills matched 76% — 11 of 16 required skills",
      "Experience slightly below requirement",
      "Bachelor's degree in Computer Science",
      "No cloud certification on file",
      "Fluent in English and French",
    ],
    status: "Review",
  },
  {
    id: 4, name: "Youssef Ahmed", role: "Senior Cloud Engineer", location: "Tunis, Tunisia",
    email: "youssef.ahmed@email.com", phone: "+216 98 765 432", linkedin: "linkedin.com/in/youssefahmed",
    experience: 4.2, relevant: 3.1, management: 0.6, growth: 69,
    scores: { skills: 72, experience: 70, education: 75, certifications: 60, languages: 80 },
    skillGap: [
      { skill: "Python", status: "match" }, { skill: "Docker", status: "match" },
      { skill: "AWS", status: "missing" }, { skill: "Kubernetes", status: "missing" },
      { skill: "Terraform", status: "missing" }, { skill: "CI/CD", status: "partial" },
      { skill: "Linux", status: "match" },
    ],
    explanation: [
      "Skills matched 72% — 10 of 16 required skills",
      "Flagged: 2022 employment date overlap, needs review",
      "Bachelor's degree in Computer Science",
      "No cloud certification on file",
      "Fluent in English, basic French",
    ],
    status: "New",
  },
];

const JOBS_INIT = [
  { id: 1, title: "Senior Cloud Engineer", dept: "Engineering", applicants: 342, status: "Active", created: "May 10, 2026" },
  { id: 2, title: "Data Scientist", dept: "Data Science", applicants: 287, status: "Active", created: "May 05, 2026" },
  { id: 3, title: "Frontend Developer", dept: "Engineering", applicants: 418, status: "Active", created: "Apr 28, 2026" },
  { id: 4, title: "Product Manager", dept: "Product", applicants: 163, status: "Active", created: "Apr 28, 2026" },
  { id: 5, title: "DevOps Engineer", dept: "Engineering", applicants: 256, status: "Paused", created: "Apr 20, 2026" },
  { id: 6, title: "UI/UX Designer", dept: "Design", applicants: 74, status: "Closed", created: "Apr 10, 2026" },
  { id: 7, title: "Machine Learning Engineer", dept: "Engineering", applicants: 198, status: "Active", created: "Jun 02, 2026" },
  { id: 8, title: "Mobile Developer (iOS)", dept: "Engineering", applicants: 112, status: "Active", created: "Jun 08, 2026" },
];


const JOB_POOL = [
  { title: "Machine Learning Engineer", dept: "Engineering" },
  { title: "QA Automation Engineer", dept: "Engineering" },
  { title: "Product Designer", dept: "Design" },
  { title: "Technical Recruiter", dept: "People" },
  { title: "Site Reliability Engineer", dept: "Engineering" },
  { title: "Mobile Developer (iOS)", dept: "Engineering" },
  { title: "Data Analyst", dept: "Data Science" },
  { title: "Customer Success Manager", dept: "Operations" },
];

const CV_LIST_INIT = [
  { id: 1, name: "Youssef_Ahmed_Resume.pdf", date: "May 10, 2026", size: "2.4 MB", primary: true },
  { id: 2, name: "Youssef_Ahmed_Resume_v2.pdf", date: "Apr 29, 2026", size: "2.1 MB", primary: false },
  { id: 3, name: "Youssef_Ahmed_Resume.docx", date: "Apr 15, 2026", size: "1.8 MB", primary: false },
];

const CV_DETAILS_INIT = {
  1: { quality: 92, name: "Youssef Ahmed", email: "youssef.ahmed@email.com", phone: "+216 98 765 432", experience: "4.2 years", education: "Bachelor of Computer Science", skills: "Python, JavaScript, React, Node.js, SQL" },
  2: { quality: 87, name: "Youssef Ahmed", email: "youssef.ahmed@email.com", phone: "+216 98 765 432", experience: "3.9 years", education: "Bachelor of Computer Science", skills: "Python, React, Node.js, MongoDB" },
  3: { quality: 74, name: "Youssef Ahmed", email: "youssef.ahmed@email.com", phone: "+216 98 765 432", experience: "3.5 years", education: "Bachelor of Computer Science", skills: "JavaScript, React, HTML/CSS" },
};

const SKILL_POOL = ["Python", "JavaScript", "React", "Node.js", "SQL", "Docker", "AWS", "TypeScript", "MongoDB", "GraphQL", "Kubernetes", "Redis"];

const RECS_INIT = [
  { id: 1, title: "Senior Cloud Engineer", company: "Tech Solutions Inc.", match: 91.8, loc: "Tunis, Tunisia", missing: ["AWS", "Kubernetes"], applied: false },
  { id: 2, title: "Backend Engineer", company: "InnovaTech", match: 84.2, loc: "Remote", missing: ["Terraform"], applied: false },
  { id: 3, title: "Platform Engineer", company: "NextGen Systems", match: 77.5, loc: "Sfax, Tunisia", missing: ["Kubernetes", "Terraform"], applied: false },
];

const APPLICATIONS_INIT = [
  { id: 1, company: "Tech Solutions Inc.", role: "Frontend Developer", status: "Interview" },
  { id: 2, company: "InnovaTech", role: "Backend Engineer", status: "Applied" },
  { id: 3, company: "NextGen Systems", role: "Full Stack Developer", status: "Applied" },
  { id: 4, company: "Cisco", role: "Network Engineer", status: "Applied" },
];

const VERIFICATION_REQUESTS_INIT = [
  {
    id: 1, name: "Sarah Ben Ali", cin: "12345678", company: "Tech Solutions Inc.",
    business: "Software Development & IT Services", reg: "9876543", submitted: "May 10, 2026", status: "pending",
  },
  {
    id: 2, name: "Marc Dupont", cin: "88221199", company: "GreenField Agro",
    business: "Agriculture & Export", reg: "4432109", submitted: "May 12, 2026", status: "pending",
  },
];

const USERS_INIT = [
  { name: "Youssef Ahmed", role: "Candidate", accountStatus: "Active" },
  { name: "Sarah Ben Ali", role: "Recruiter", accountStatus: "Active" },
  { name: "Amina Ben Ali", role: "Candidate", accountStatus: "Active" },
  { name: "David Koffi", role: "Candidate", accountStatus: "Active" },
];

const NOTIFICATIONS = [
  { icon: ClipboardList, text: "New application received for Senior Cloud Engineer", time: "5 min ago" },
  { icon: Clock, text: "Interview reminder: Amina Ben Ali at 2:00 PM", time: "1 hour ago" },
  { icon: BadgeCheck, text: "Your resume improvement suggestions are ready", time: "3 hours ago" },
  { icon: Shield, text: "A new verification request needs review", time: "Yesterday" },
];

const APPLICANT_SOURCE = [
  { name: "LinkedIn", value: 42 }, { name: "Company Website", value: 28 },
  { name: "Referral", value: 10 }, { name: "Indeed", value: 12 }, { name: "Other", value: 8 },
];
const SOURCE_COLORS = ["#2563eb", "#0f172a", "#60a5fa", "#94a3b8", "#cbd5e1"];

const TOP_SKILLS = [
  { skill: "Python", pct: 68 }, { skill: "AWS", pct: 61 }, { skill: "JavaScript", pct: 54 },
  { skill: "Docker", pct: 48 }, { skill: "SQL", pct: 42 },
];

const TREND = [
  { m: "Jan", applicants: 420 }, { m: "Feb", applicants: 510 }, { m: "Mar", applicants: 480 },
  { m: "Apr", applicants: 610 }, { m: "May", applicants: 700 }, { m: "Jun", applicants: 660 },
];

/* --------------------------------- HELPERS --------------------------------- */

function initials(name) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function ScoreRing({ value, size = 64, stroke = 7, color = "#2563eb" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#e2e8f0" strokeWidth={stroke} fill="none" />
      <circle
        cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
        strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" textAnchor="middle" dy="0.35em" fontSize={size * 0.24} fontWeight="700" fill="#0f172a">
        {value}%
      </text>
    </svg>
  );
}

function Bar1({ value, color = "bg-blue-600" }) {
  return (
    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${value}%` }} />
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    Active: "bg-emerald-50 text-emerald-700", Paused: "bg-amber-50 text-amber-700",
    Closed: "bg-slate-100 text-slate-500", Interview: "bg-blue-50 text-blue-700",
    Applied: "bg-slate-100 text-slate-600", Shortlisted: "bg-emerald-50 text-emerald-700",
    Review: "bg-amber-50 text-amber-700", New: "bg-blue-50 text-blue-700",
    Withdrawn: "bg-slate-100 text-slate-400", Rejected: "bg-red-50 text-red-600",
    Approved: "bg-emerald-50 text-emerald-700", Suspended: "bg-red-50 text-red-600",
  };
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${map[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

function StatCard({ label, value, sub, icon: Icon }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-slate-400 mb-1">{label}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        {sub && <p className="text-xs text-emerald-600 mt-1 font-medium">{sub}</p>}
      </div>
      {Icon && (
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <Icon size={18} className="text-blue-600" />
        </div>
      )}
    </div>
  );
}

function VerifiedBadge({ size = 14 }) {
  return <BadgeCheck size={size} className="text-blue-600 fill-blue-100 inline-block" />;
}

/* --------------------------------- NAV CONFIG --------------------------------- */

const CANDIDATE_NAV = [
  { id: "cand-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "cand-cvs", label: "My CVs", icon: FileText },
  { id: "cand-applications", label: "My Applications", icon: ClipboardList },
  { id: "settings", label: "Settings", icon: Settings },
];

const RECRUITER_NAV = [
  { id: "rec-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "rec-jobs", label: "Job Postings", icon: Briefcase },
  { id: "rec-candidates", label: "Candidates", icon: Users },
  { id: "rec-compare", label: "Compare Candidates", icon: SlidersHorizontal },
  { id: "rec-messages", label: "Messages", icon: MessageSquare },
  { id: "rec-ranking", label: "Ranking Simulation", icon: SlidersHorizontal },
  { id: "rec-analytics", label: "Analytics", icon: BarChart2 },
  { id: "rec-verify", label: "Get Verified", icon: Shield },
  { id: "rec-company", label: "Company Profile", icon: Building2 },
  { id: "settings", label: "Settings", icon: Settings },
];

const ADMIN_NAV = [
  { id: "admin-dashboard", label: "Verifications", icon: Shield },
  { id: "admin-users", label: "Users", icon: UserCog },
  { id: "admin-jobs", label: "Reported Jobs", icon: Flag },
  { id: "settings", label: "Settings", icon: Cog },
];

/* ---------------------------------- APP ---------------------------------- */

export default function SmartHireApp() {
  const [role, setRole] = useState(null);
  const [view, setView] = useState(null);
  const [toast, setToast] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [authMode, setAuthMode] = useState("signin"); // "signin" | "signup"
  const [signupData, setSignupData] = useState({ role: "candidate", firstName: "", lastName: "", email: "", phone: "", password: "", confirmPassword: "", company: "", jobTitle: "", location: "", agree: false });


  const [candidatesState, setCandidatesState] = useState(CANDIDATES_INIT);
  const [jobsState, setJobsState] = useState(JOBS_INIT);
  const [recsState, setRecsState] = useState(RECS_INIT);
  const [applicationsState, setApplicationsState] = useState(APPLICATIONS_INIT);
  const [cvsState, setCvsState] = useState(CV_LIST_INIT);
  const [cvDetails, setCvDetails] = useState(CV_DETAILS_INIT);
  const [selectedCvId, setSelectedCvId] = useState(1);
  const [uploading, setUploading] = useState(false);

  const [selectedCandidateId, setSelectedCandidateId] = useState(1);
  const [candidateMenuOpen, setCandidateMenuOpen] = useState(false);
  const [weights, setWeights] = useState({ skills: 35, experience: 30, education: 20, certifications: 10, languages: 5 });

  const [requests, setRequests] = useState(VERIFICATION_REQUESTS_INIT);
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [recruiterVerified, setRecruiterVerified] = useState(false);
  const [usersState, setUsersState] = useState(USERS_INIT);

  // Recruiter — Create Job modal + per-job applicants + candidate job selector
  const [createJobOpen, setCreateJobOpen] = useState(false);
  const [newJob, setNewJob] = useState({ title: "", dept: "Engineering", requirements: "" });
  const [applicantsModalJobId, setApplicantsModalJobId] = useState(null);
  const [jobApplicants, setJobApplicants] = useState({});
  const [selectedJobId, setSelectedJobId] = useState(1);

  const [verifForm, setVerifForm] = useState({ name: "", cin: "", company: "", business: "", reg: "" });
  const [uploadedDocs, setUploadedDocs] = useState({ recto: "", verso: "", biz: "" });
  function readFileAsDataUrl(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }
  const [verifSubmitted, setVerifSubmitted] = useState(false);

  // Global accessibility (instant apply)
  const [theme, setTheme] = useState("Light");
  const [uiFontSize, setUiFontSize] = useState(14);

  // Notifications + interviews (shared across roles in this demo)
  const [notifItems, setNotifItems] = useState(() =>
    NOTIFICATIONS.map((n, i) => ({ id: i + 1, ...n, type: "info" }))
  );
  const [interviews, setInterviews] = useState([
    { id: 1, company: "Tech Solutions Inc.", role: "Frontend Developer", day: "Jul 20, 2026", time: "10:00 AM", confirmed: true },
  ]);
  const [profileMissingOpen, setProfileMissingOpen] = useState(false);
  const [interviewsOpen, setInterviewsOpen] = useState(false);
  const [scheduleFor, setScheduleFor] = useState(null); // candidate object
  const [scheduleForm, setScheduleForm] = useState({ day: "", time: "" });

  const cvFileInput = useRef(null);
  const [cvCustom, setCvCustom] = useState({}); // { cvId: { summary, extraSkills } }

  // Recruiter-added state
  const [editJob, setEditJob] = useState(null); // job being edited
  const [explainFor, setExplainFor] = useState(null); // candidate for Explain Score modal
  const [compareIds, setCompareIds] = useState([]); // candidate ids for comparison
  const [messageThreads, setMessageThreads] = useState([
    { id: 1, name: "Amina Ben Ali", msgs: [{ from: "them", text: "Hi, thanks for reaching out!", time: "09:12" }, { from: "me", text: "Are you available for a call this week?", time: "09:14" }] },
    { id: 2, name: "David Koffi", msgs: [{ from: "me", text: "We'd love to schedule an interview.", time: "Yesterday" }] },
    { id: 3, name: "Sara Trabelsi", msgs: [{ from: "them", text: "Attached is my updated CV.", time: "Mon" }] },
  ]);
  const [activeThreadId, setActiveThreadId] = useState(1);
  const [messageDraft, setMessageDraft] = useState("");


  function confirmInterview(notifId) {
    setNotifItems((ns) => ns.map((n) => n.id === notifId ? { ...n, confirmed: true } : n));
    const item = notifItems.find((n) => n.id === notifId);
    if (item?.interviewId) {
      setInterviews((is) => is.map((iv) => iv.id === item.interviewId ? { ...iv, confirmed: true } : iv));
    }
    showToast("Interview confirmed — added to your calendar");
  }

  function scheduleInterviewFor(candidate, day, time) {
    const ivId = Date.now();
    setInterviews((is) => [...is, { id: ivId, company: "Tech Solutions Inc.", role: candidate.role, day, time, confirmed: false, candidate: candidate.name }]);
    setNotifItems((ns) => [{
      id: ivId + 1,
      icon: Clock,
      text: `Interview invitation: ${candidate.role} on ${day} at ${time}`,
      time: "Just now",
      type: "interview-invite",
      interviewId: ivId,
      day, time_: time,
      confirmed: false,
    }, ...ns]);
    showToast(`Interview invite sent to ${candidate.name}`);
  }

  // Compute profile missing items (for the dashboard modal)
  const primaryCvId = 1;
  const primaryDetails = CV_DETAILS_INIT[primaryCvId];
  const profileMissing = useMemo(() => {
    const m = [];
    if (!primaryDetails?.skills?.includes("AWS")) m.push("Cloud certification (e.g. AWS)");
    m.push("Profile photo");
    m.push("Portfolio / GitHub link");
    m.push("Cover letter template");
    m.push("Language proficiency levels");
    return m;
  }, []);

  function showToast(msg) { setToast(msg); }
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!uploading) return;
    const t = setTimeout(() => {
      const newId = Math.max(...cvsState.map((c) => c.id)) + 1;
      const skills = [...SKILL_POOL].sort(() => 0.5 - Math.random()).slice(0, 5).join(", ");
      const quality = randInt(78, 96);
      setCvsState((cvs) => [{ id: newId, name: `Youssef_Ahmed_Resume_v${newId}.pdf`, date: "Today", size: `${(Math.random() * 1.5 + 1).toFixed(1)} MB`, primary: false }, ...cvs]);
      setCvDetails((d) => ({ ...d, [newId]: { quality, name: "Youssef Ahmed", email: "youssef.ahmed@email.com", phone: "+216 98 765 432", experience: `${(Math.random() * 2 + 3).toFixed(1)} years`, education: "Bachelor of Computer Science", skills } }));
      setSelectedCvId(newId);
      setUploading(false);
      showToast("CV uploaded and parsed successfully");
    }, 1300);
    return () => clearTimeout(t);
  }, [uploading]); // eslint-disable-line

  const nav = role === "candidate" ? CANDIDATE_NAV : role === "recruiter" ? RECRUITER_NAV : ADMIN_NAV;

  function login(r) {
    setRole(r);
    setView(r === "candidate" ? "cand-dashboard" : r === "recruiter" ? "rec-dashboard" : "admin-dashboard");
  }
  function submitSignup() {
    const s = signupData;
    if (!s.firstName.trim() || !s.lastName.trim()) { showToast("Please enter your full name"); return; }
    if (!/^\S+@\S+\.\S+$/.test(s.email)) { showToast("Please enter a valid email"); return; }
    if (s.password.length < 6) { showToast("Password must be at least 6 characters"); return; }
    if (s.password !== s.confirmPassword) { showToast("Passwords do not match"); return; }
    if (s.role === "recruiter" && !s.company.trim()) { showToast("Company name is required for recruiters"); return; }
    if (!s.agree) { showToast("Please accept the Terms & Privacy Policy"); return; }
    showToast(`Welcome, ${s.firstName}! Your ${s.role} account is ready.`);
    login(s.role);
    setAuthMode("signin");
  }
  function logout() {
    setRole(null);
    setView(null);
    setSearchTerm("");
    setAuthMode("signin");
  }


  const rankedCandidates = useMemo(() => {
    const totalW = weights.skills + weights.experience + weights.education + weights.certifications + weights.languages || 1;
    return candidatesState.map((c) => {
      const overall =
        (c.scores.skills * weights.skills +
          c.scores.experience * weights.experience +
          c.scores.education * weights.education +
          c.scores.certifications * weights.certifications +
          c.scores.languages * weights.languages) /
        totalW;
      return { ...c, overall: Math.round(overall * 10) / 10 };
    }).sort((a, b) => b.overall - a.overall);
  }, [weights, candidatesState]);

  const filteredCandidates = useMemo(
    () => rankedCandidates.filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase())),
    [rankedCandidates, searchTerm]
  );
  const filteredJobs = useMemo(
    () => jobsState.filter((j) => j.title.toLowerCase().includes(searchTerm.toLowerCase())),
    [jobsState, searchTerm]
  );

  const selectedCandidate = rankedCandidates.find((c) => c.id === selectedCandidateId) || rankedCandidates[0];
  const activeCvDetails = cvDetails[selectedCvId] || Object.values(cvDetails)[0];

  function setCandidateStatus(id, status) {
    setCandidatesState((cs) => cs.map((c) => (c.id === id ? { ...c, status } : c)));
  }

  function toggleJobStatus(id) {
    setJobsState((js) => js.map((j) => {
      if (j.id !== id) return j;
      const next = j.status === "Active" ? "Paused" : j.status === "Paused" ? "Active" : "Active";
      return { ...j, status: next };
    }));
  }

  function closeJob(id) {
    setJobsState((js) => js.map((j) => (j.id === id ? { ...j, status: "Closed" } : j)));
    showToast("Job closed");
  }

  const APPLICANT_FIRST = ["Amina","David","Sara","Youssef","Karim","Leila","Omar","Nadia","Ahmed","Fatima","Rami","Lina","Tarek","Selma","Malik","Yasmine","Hedi","Nour","Zied","Rania"];
  const APPLICANT_LAST = ["Ben Ali","Koffi","Trabelsi","Ahmed","Cherif","Mansouri","Haddad","Bouazizi","Nasri","Fekih","Dhaouadi","Slimane","Riahi","Gharbi","Jelassi"];
  function generateApplicantsFor(job) {
    if (!job) return [];
    const count = Math.min(Math.max(job.applicants || 12, 8), 22);
    const arr = [];
    for (let i = 0; i < count; i++) {
      const fn = APPLICANT_FIRST[(job.id * 3 + i) % APPLICANT_FIRST.length];
      const ln = APPLICANT_LAST[(job.id * 7 + i * 2) % APPLICANT_LAST.length];
      const name = `${fn} ${ln}`;
      const match = Math.round((55 + ((job.id * 13 + i * 17) % 40)) * 10) / 10;
      arr.push({
        id: `${job.id}-${i}`,
        name,
        email: `${fn}.${ln}`.toLowerCase().replace(/\s+/g, "") + "@email.com",
        match,
        status: "New",
      });
    }
    return arr.sort((a, b) => b.match - a.match);
  }
  function applicantsFor(job) {
    if (!job) return [];
    return jobApplicants[job.id] || generateApplicantsFor(job);
  }
  function setJobApplicantStatus(jobId, aId, status) {
    setJobApplicants((prev) => {
      const list = prev[jobId] || generateApplicantsFor(jobsState.find((j) => j.id === jobId));
      return { ...prev, [jobId]: list.map((a) => (a.id === aId ? { ...a, status } : a)) };
    });
  }
  function removeJobApplicant(jobId, aId) {
    setJobApplicants((prev) => {
      const list = prev[jobId] || generateApplicantsFor(jobsState.find((j) => j.id === jobId));
      return { ...prev, [jobId]: list.filter((a) => a.id !== aId) };
    });
  }

  function submitNewJob() {
    if (!newJob.title.trim()) { showToast("Job title is required"); return; }
    const reqs = newJob.requirements.split(",").map((r) => r.trim()).filter(Boolean);
    if (reqs.length === 0) { showToast("Add at least one requirement"); return; }
    const newId = Math.max(0, ...jobsState.map((j) => j.id)) + 1;
    const job = { id: newId, title: newJob.title.trim(), dept: newJob.dept || "General", applicants: randInt(15, 90), status: "Active", created: "Today", requirements: reqs };
    setJobsState((js) => [job, ...js]);
    setJobApplicants((prev) => ({ ...prev, [newId]: generateApplicantsFor(job) }));
    setCreateJobOpen(false);
    setNewJob({ title: "", dept: "Engineering", requirements: "" });
    showToast(`${job.title} posted — AI will match on: ${reqs.slice(0, 3).join(", ")}${reqs.length > 3 ? "…" : ""}`);
  }

  function duplicateJob(id) {
    const src = jobsState.find((j) => j.id === id);
    if (!src) return;
    const newId = Math.max(0, ...jobsState.map((j) => j.id)) + 1;
    const copy = { ...src, id: newId, title: `${src.title} (Copy)`, applicants: 0, status: "Active", created: "Today" };
    setJobsState((js) => [copy, ...js]);
    showToast(`${src.title} duplicated`);
  }
  function deleteJob(id) {
    const j = jobsState.find((x) => x.id === id);
    if (!j) return;
    if (!window.confirm(`Delete "${j.title}"? This cannot be undone.`)) return;
    setJobsState((js) => js.filter((x) => x.id !== id));
    showToast(`${j.title} deleted`);
  }
  function reopenJob(id) {
    setJobsState((js) => js.map((j) => (j.id === id ? { ...j, status: "Active" } : j)));
    showToast("Job reopened");
  }
  function saveEditedJob() {
    if (!editJob) return;
    setJobsState((js) => js.map((j) => (j.id === editJob.id ? { ...editJob } : j)));
    setEditJob(null);
    showToast("Job updated");
  }
  function toggleCompare(id) {
    setCompareIds((ids) => {
      if (ids.includes(id)) return ids.filter((x) => x !== id);
      if (ids.length >= 4) { showToast("You can compare up to 4 candidates"); return ids; }
      return [...ids, id];
    });
  }
  function sendMessage() {
    const text = messageDraft.trim();
    if (!text) return;
    setMessageThreads((ts) => ts.map((t) => t.id === activeThreadId ? { ...t, msgs: [...t.msgs, { from: "me", text, time: "Now" }] } : t));
    setMessageDraft("");
  }

  function toggleUserStatus(name) {
    setUsersState((us) => us.map((u) => u.name === name ? { ...u, accountStatus: u.accountStatus === "Active" ? "Suspended" : "Active" } : u));
    showToast("Account status updated");
  }

  /* ------------------------------- LOGIN SCREEN ------------------------------- */

  if (!role) {
    return (
      <div className="min-h-[700px] w-full bg-slate-50 flex items-center justify-center p-6 font-sans relative">
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
        <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-100 grid md:grid-cols-2 overflow-hidden">
          <div className="hidden md:flex flex-col justify-center gap-6 bg-slate-900 text-white p-10 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-blue-600/20" />
            <div className="absolute -left-10 -bottom-16 w-40 h-40 rounded-full bg-blue-500/10" />
            <div className="flex items-center gap-2 relative z-10">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold">S</div>
              <span className="font-semibold text-lg">SmartHire AI</span>
            </div>
            <h1 className="text-2xl font-bold leading-snug relative z-10">
              Intelligent recruitment & candidate ranking, made explainable.
            </h1>
            <p className="text-slate-300 text-sm relative z-10">
              Parse resumes, match candidates with transparent AI scoring, and verify
              recruiters — all from one platform.
            </p>
            <div className="flex gap-4 text-xs text-slate-400 relative z-10">
              <div><span className="text-white font-semibold text-lg block">2,140</span>Applicants</div>
              <div><span className="text-white font-semibold text-lg block">91.8%</span>Best match</div>
              <div><span className="text-white font-semibold text-lg block">18d</span>Avg. hire time</div>
            </div>
          </div>
          <div className="p-10 flex flex-col justify-center overflow-y-auto max-h-[90vh]">
            {authMode === "signin" ? (
              <>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Welcome back</h2>
                <p className="text-sm text-slate-400 mb-6">Sign in to continue to SmartHire AI</p>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Email address</label>
                <input placeholder="you@company.com" className="w-full mb-4 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                <label className="text-xs font-medium text-slate-500 mb-1 block">Password</label>
                <input type="password" placeholder="••••••••••" className="w-full mb-2 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                <div className="flex justify-end mb-6">
                  <button onClick={() => showToast("Password reset link sent to your email")} className="text-xs text-blue-600 font-medium hover:underline">Forgot password?</button>
                </div>
                <p className="text-xs font-medium text-slate-500 mb-2">Continue as</p>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <button onClick={() => login("candidate")} className="rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors py-2.5 text-xs font-semibold text-slate-700 flex flex-col items-center gap-1">
                    <Users size={16} className="text-blue-600" /> Candidate
                  </button>
                  <button onClick={() => login("recruiter")} className="rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors py-2.5 text-xs font-semibold text-slate-700 flex flex-col items-center gap-1">
                    <Briefcase size={16} className="text-blue-600" /> Recruiter
                  </button>
                  <button onClick={() => login("admin")} className="rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors py-2.5 text-xs font-semibold text-slate-700 flex flex-col items-center gap-1">
                    <Shield size={16} className="text-blue-600" /> Admin
                  </button>
                </div>
                <p className="text-xs text-slate-400 text-center mt-4">
                  Don't have an account?{" "}
                  <button onClick={() => setAuthMode("signup")} className="text-blue-600 font-medium hover:underline">Sign up</button>
                </p>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Create your account</h2>
                <p className="text-sm text-slate-400 mb-5">Join SmartHire AI in less than a minute</p>

                <p className="text-xs font-medium text-slate-500 mb-2">I am a…</p>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setSignupData((d) => ({ ...d, role: "candidate" }))}
                    className={`rounded-xl border py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${signupData.role === "candidate" ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-700 hover:border-blue-400"}`}
                  >
                    <Users size={16} /> Candidate
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignupData((d) => ({ ...d, role: "recruiter" }))}
                    className={`rounded-xl border py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${signupData.role === "recruiter" ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-700 hover:border-blue-400"}`}
                  >
                    <Briefcase size={16} /> Recruiter
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">First name</label>
                    <input value={signupData.firstName} onChange={(e) => setSignupData((d) => ({ ...d, firstName: e.target.value }))} placeholder="Youssef" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Last name</label>
                    <input value={signupData.lastName} onChange={(e) => setSignupData((d) => ({ ...d, lastName: e.target.value }))} placeholder="Ahmed" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                  </div>
                </div>

                <label className="text-xs font-medium text-slate-500 mb-1 block">Email address</label>
                <input value={signupData.email} onChange={(e) => setSignupData((d) => ({ ...d, email: e.target.value }))} placeholder="you@company.com" className="w-full mb-3 px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Phone</label>
                    <input value={signupData.phone} onChange={(e) => setSignupData((d) => ({ ...d, phone: e.target.value }))} placeholder="+216 ..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Location</label>
                    <input value={signupData.location} onChange={(e) => setSignupData((d) => ({ ...d, location: e.target.value }))} placeholder="Tunis, TN" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                  </div>
                </div>

                {signupData.role === "recruiter" ? (
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1 block">Company</label>
                      <input value={signupData.company} onChange={(e) => setSignupData((d) => ({ ...d, company: e.target.value }))} placeholder="Acme Inc." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1 block">Job title</label>
                      <input value={signupData.jobTitle} onChange={(e) => setSignupData((d) => ({ ...d, jobTitle: e.target.value }))} placeholder="HR Manager" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                    </div>
                  </div>
                ) : (
                  <div className="mb-3">
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Current / desired job title</label>
                    <input value={signupData.jobTitle} onChange={(e) => setSignupData((d) => ({ ...d, jobTitle: e.target.value }))} placeholder="Frontend Developer" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Password</label>
                    <input type="password" value={signupData.password} onChange={(e) => setSignupData((d) => ({ ...d, password: e.target.value }))} placeholder="At least 6 chars" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Confirm password</label>
                    <input type="password" value={signupData.confirmPassword} onChange={(e) => setSignupData((d) => ({ ...d, confirmPassword: e.target.value }))} placeholder="Repeat password" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500" />
                  </div>
                </div>

                <label className="flex items-start gap-2 text-xs text-slate-500 mb-4 cursor-pointer">
                  <input type="checkbox" checked={signupData.agree} onChange={(e) => setSignupData((d) => ({ ...d, agree: e.target.checked }))} className="mt-0.5" />
                  <span>I agree to the <span className="text-blue-600 font-medium">Terms of Service</span> and <span className="text-blue-600 font-medium">Privacy Policy</span>.</span>
                </label>

                <button onClick={submitSignup} className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 transition-colors">
                  Create account
                </button>

                <p className="text-xs text-slate-400 text-center mt-4">
                  Already have an account?{" "}
                  <button onClick={() => setAuthMode("signin")} className="text-blue-600 font-medium hover:underline">Sign in</button>
                </p>
              </>
            )}
          </div>

        </div>
      </div>
    );
  }

  /* -------------------------------- LAYOUT SHELL -------------------------------- */

  const isDark = theme === "Dark";
  return (
    <div
      style={{ fontSize: `${uiFontSize}px` }}
      className={`min-h-[760px] w-full flex font-sans relative transition-colors ${isDark ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}
    >
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      {/* Sidebar */}
      <aside className="w-60 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="px-5 py-5 flex items-center gap-2 border-b border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-sm">S</div>
          <span className="font-semibold text-white text-sm">SmartHire AI</span>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setView(item.id); setSelectedRequestId(null); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  active ? "bg-blue-600 text-white font-medium" : "hover:bg-slate-800 text-slate-300"
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-slate-800">
          <button onClick={logout} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm hover:bg-slate-800 text-slate-300">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 shrink-0 relative">
          <div className="flex items-center gap-2 text-slate-400 bg-slate-50 rounded-xl px-3 py-2 w-80">
            <Search size={15} />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search candidates, jobs..."
              className="bg-transparent outline-none text-sm w-full text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button onClick={() => setNotifOpen((o) => !o)} className="relative text-slate-400 hover:text-slate-600">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-blue-600" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-9 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl z-30 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-50 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-800">Notifications</p>
                    <button onClick={() => setNotifOpen(false)}><X size={14} className="text-slate-400" /></button>
                  </div>
                  <div className="max-h-96 overflow-y-auto divide-y divide-slate-50">
                    {notifItems.map((n) => {
                      const Icon = n.icon;
                      const isInvite = n.type === "interview-invite";
                      return (
                        <div key={n.id} className="px-4 py-3 flex gap-2.5 hover:bg-slate-50/60">
                          <Icon size={15} className={`${isInvite ? "text-emerald-600" : "text-blue-600"} mt-0.5 shrink-0`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-slate-700">{n.text}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                            {isInvite && (
                              <div className="mt-1.5 flex items-center gap-2">
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">{n.day} · {n.time_}</span>
                                {n.confirmed ? (
                                  <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1"><CheckCircle2 size={11} />Confirmed</span>
                                ) : (
                                  <button
                                    onClick={() => confirmInterview(n.id)}
                                    className="text-[10px] font-semibold bg-emerald-500 hover:bg-emerald-600 text-white px-2.5 py-1 rounded-md flex items-center gap-1"
                                  >
                                    <CheckCircle2 size={11} />Confirm
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold">
                {role === "candidate" ? "YA" : role === "recruiter" ? "SB" : "AD"}
              </div>
              <div className="text-xs">
                <p className="font-semibold text-slate-800">{role === "candidate" ? "Youssef Ahmed" : role === "recruiter" ? "Sarah Ben Ali" : "Admin"}</p>
                <p className="text-slate-400 capitalize">{role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* ---------------- CANDIDATE VIEWS ---------------- */}
          {view === "cand-dashboard" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-bold text-slate-900">Welcome back, Youssef!</h1>
                <p className="text-sm text-slate-400">Keep your profile updated and apply to new opportunities.</p>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <button onClick={() => setProfileMissingOpen(true)} className="text-left">
                  <StatCard label="Profile Completion" value={`${100 - profileMissing.length * 4}%`} sub="Click to see what's missing" icon={UserCog} />
                </button>
                <StatCard label="Applications" value={applicationsState.length} sub={`+${applicationsState.filter(a=>a.status==="Applied").length} pending`} icon={ClipboardList} />
                <button onClick={() => setInterviewsOpen(true)} className="text-left">
                  <StatCard label="Interviews Scheduled" value={interviews.length} sub="Open calendar" icon={Clock} />
                </button>
                <StatCard label="Resume Quality" value={`${activeCvDetails?.quality || 92}%`} sub="Well-structured" icon={FileCheck2} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Job Recommendations</h3>
                  <div className="space-y-3">
                    {recsState.map((j) => (
                      <div key={j.id} className="border border-slate-100 rounded-xl p-4 flex items-center justify-between hover:border-blue-200 transition-colors">
                        <div>
                          <p className="font-semibold text-sm text-slate-800">{j.title}</p>
                          <p className="text-xs text-slate-400 flex items-center gap-1"><Building2 size={11} />{j.company} · <MapPin size={11} />{j.loc}</p>
                          <div className="flex gap-1 mt-2">
                            {j.missing.map((m) => (
                              <span key={m} className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-red-500 font-medium">Missing: {m}</span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-blue-600">{j.match}%</p>
                          <button
                            disabled={j.applied}
                            onClick={() => {
                              setRecsState((rs) => rs.map((r) => r.id === j.id ? { ...r, applied: true } : r));
                              setApplicationsState((apps) => [{ id: Date.now(), company: j.company, role: j.title, status: "Applied" }, ...apps]);
                              showToast(`Application submitted to ${j.company}`);
                            }}
                            className={`text-xs mt-1 px-3 py-1.5 rounded-lg font-medium ${j.applied ? "bg-slate-100 text-slate-400" : "bg-blue-600 text-white"}`}
                          >
                            {j.applied ? "Applied" : "Apply"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Recent Applications</h3>
                  <div className="space-y-3">
                    {applicationsState.slice(0, 4).map((a) => (
                      <div key={a.id} className="flex items-center justify-between border-b border-slate-50 pb-3 last:border-0">
                        <div>
                          <p className="text-xs font-semibold text-slate-800">{a.role}</p>
                          <p className="text-[11px] text-slate-400">{a.company}</p>
                        </div>
                        <StatusPill status={a.status} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === "cand-cvs" && (
            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-1 space-y-4">
                <h2 className="font-bold text-slate-900">My CVs</h2>
                <input
                  ref={cvFileInput}
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (!f) return;
                    if (!window.confirm(`Upload "${f.name}" from your computer as a new CV?`)) return;
                    setUploading(true);
                  }}
                />
                <div
                  onClick={() => { if (uploading) return; if (window.confirm("SmartHire needs to access a file from your computer to upload as your CV. Continue?")) cvFileInput.current?.click(); }}
                  className="border-2 border-dashed border-blue-200 bg-blue-50/40 rounded-2xl p-6 text-center cursor-pointer hover:bg-blue-50 transition-colors"
                >
                  <Upload className="mx-auto text-blue-500 mb-2" size={22} />
                  <p className="text-sm font-medium text-slate-700">Choose a file from your computer</p>
                  <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX and image files (JPG, PNG) · Max 10MB</p>
                  <button className="mt-3 text-xs bg-blue-600 text-white px-4 py-2 rounded-lg font-medium">
                    {uploading ? "Uploading..." : "Browse files"}
                  </button>
                </div>
                {uploading && (
                  <div className="bg-white rounded-xl border border-slate-100 p-3 text-xs">
                    <p className="font-medium text-slate-700 mb-1">Parsing new resume...</p>
                    <Bar1 value={78} />
                    <p className="text-slate-400 mt-1">Extracting skills & experience...</p>
                  </div>
                )}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-50">
                  {cvsState.map((cv) => (
                    <div
                      key={cv.id}
                      onClick={() => setSelectedCvId(cv.id)}
                      className={`p-3 flex items-center justify-between cursor-pointer ${selectedCvId === cv.id ? "bg-blue-50/60" : "hover:bg-slate-50"}`}
                    >
                      <div className="flex items-center gap-2">
                        <FileText size={16} className="text-blue-600" />
                        <div>
                          <p className="text-xs font-medium text-slate-800">{cv.name}</p>
                          <p className="text-[10px] text-slate-400">{cv.date} · {cv.size}</p>
                        </div>
                      </div>
                      {cv.primary ? (
                        <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">Primary</span>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setCvsState((cvs) => cvs.map((c) => ({ ...c, primary: c.id === cv.id })));
                            showToast(`${cv.name} set as primary CV`);
                          }}
                          className="text-[10px] text-blue-600 font-medium hover:underline"
                        >
                          Make Primary
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="font-bold text-slate-900">CV Details</h3>
                    <p className="text-xs text-slate-400">{cvsState.find((c) => c.id === selectedCvId)?.name}</p>
                  </div>
                  <ScoreRing value={activeCvDetails?.quality || 92} color="#16a34a" />
                </div>
                <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wide flex items-center gap-1.5">Extracted Information <span className="normal-case text-[10px] font-medium text-slate-400">(locked — detected by AI)</span></p>
                <div className="grid grid-cols-2 gap-4 text-sm mb-5">
                  {[
                    { k: "Full Name", v: activeCvDetails?.name },
                    { k: "Email", v: activeCvDetails?.email },
                    { k: "Phone", v: activeCvDetails?.phone },
                    { k: "Experience", v: activeCvDetails?.experience },
                    { k: "Education", v: activeCvDetails?.education },
                    { k: "Skills", v: activeCvDetails?.skills },
                  ].map((f) => (
                    <div key={f.k}>
                      <p className="text-[11px] text-slate-400">{f.k}</p>
                      <input value={f.v || ""} readOnly disabled className="w-full bg-slate-50 text-slate-700 font-medium text-sm rounded-lg px-2.5 py-1.5 border border-slate-100 cursor-not-allowed" />
                    </div>
                  ))}
                </div>
                <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wide">Your additions <span className="normal-case text-[10px] font-medium text-slate-400">(editable)</span></p>
                <div className="space-y-3 mb-5">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Professional summary</label>
                    <textarea
                      rows={3}
                      value={cvCustom[selectedCvId]?.summary || ""}
                      onChange={(e) => setCvCustom((c) => ({ ...c, [selectedCvId]: { ...c[selectedCvId], summary: e.target.value } }))}
                      placeholder="Add a short summary a recruiter should see first…"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Extra skills (not detected)</label>
                    <input
                      value={cvCustom[selectedCvId]?.extraSkills || ""}
                      onChange={(e) => setCvCustom((c) => ({ ...c, [selectedCvId]: { ...c[selectedCvId], extraSkills: e.target.value } }))}
                      placeholder="e.g. GraphQL, Terraform"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Certifications</label>
                    <input
                      value={cvCustom[selectedCvId]?.certs || ""}
                      onChange={(e) => setCvCustom((c) => ({ ...c, [selectedCvId]: { ...c[selectedCvId], certs: e.target.value } }))}
                      placeholder="e.g. AWS Solutions Architect, Scrum Master"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40"
                    />
                  </div>
                </div>
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-start gap-2 mb-4">
                  <AlertTriangle size={15} className="text-amber-500 mt-0.5" />
                  <p className="text-xs text-amber-700">Detected fields are locked to keep parity with what the AI sees. Use "Your additions" to enrich your profile.</p>
                </div>
                <button onClick={() => showToast("CV additions saved")} className="bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl">Save changes</button>
              </div>
            </div>
          )}

          {view === "cand-applications" && (
            <div className="space-y-4">
              <h2 className="font-bold text-slate-900">My Applications</h2>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-400 text-xs uppercase">
                    <tr>
                      <th className="text-left px-5 py-3 font-medium">Role</th>
                      <th className="text-left px-5 py-3 font-medium">Company</th>
                      <th className="text-left px-5 py-3 font-medium">Status</th>
                      <th className="text-left px-5 py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {applicationsState.map((a) => (
                      <tr key={a.id}>
                        <td className="px-5 py-3 font-medium text-slate-800">{a.role}</td>
                        <td className="px-5 py-3 text-slate-500">{a.company}</td>
                        <td className="px-5 py-3"><StatusPill status={a.status} /></td>
                        <td className="px-5 py-3">
                          <button
                            disabled={a.status === "Withdrawn"}
                            onClick={() => {
                              setApplicationsState((apps) => apps.map((x) => x.id === a.id ? { ...x, status: "Withdrawn" } : x));
                              showToast(`Application to ${a.company} withdrawn`);
                            }}
                            className={`text-xs font-medium ${a.status === "Withdrawn" ? "text-slate-300" : "text-red-500 hover:underline"}`}
                          >
                            {a.status === "Withdrawn" ? "Withdrawn" : "Withdraw"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ---------------- RECRUITER VIEWS ---------------- */}
          {view === "rec-dashboard" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                    Dashboard Overview {recruiterVerified && <VerifiedBadge size={16} />}
                  </h1>
                  <p className="text-sm text-slate-400">Tech Solutions Inc. · Software Development & IT Services</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <StatCard label="Active Job Posts" value={jobsState.filter((j) => j.status === "Active").length} icon={Briefcase} />
                <StatCard label="Total Candidates" value={candidatesState.length + Object.values(jobApplicants).reduce((n, l) => n + l.length, 0)} icon={Users} />
                <StatCard label="New Applications" value={candidatesState.filter((c) => c.status === "New").length + 8} sub="This week" icon={ClipboardList} />
                <StatCard label="Interviews Scheduled" value={interviews.length} icon={Clock} />
                <StatCard label="Hiring Progress" value="62 / 120" sub="52% of quarter goal" icon={CheckCircle2} />
                <StatCard label="Verification Status" value={recruiterVerified ? "Verified" : "Pending"} sub={recruiterVerified ? "Trusted recruiter" : "Awaiting admin review"} icon={Shield} />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Hiring Funnel</h3>
                  <div className="space-y-2">
                    {[["Applied", 2140], ["Screened", 980], ["Interviewed", 310], ["Offered", 90], ["Hired", 62]].map(([label, val], i, arr) => (
                      <div key={label} className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 w-20">{label}</span>
                        <div className="flex-1 h-6 rounded-lg bg-blue-600" style={{ width: `${(val / arr[0][1]) * 100}%`, opacity: 1 - i * 0.14 }} />
                        <span className="text-xs font-medium text-slate-700 w-10">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Applicants Trend</h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={TREND}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="m" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Line type="monotone" dataKey="applicants" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {view === "rec-jobs" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Job Postings</h2>
                <button
                  onClick={() => setCreateJobOpen(true)}
                  className="flex items-center gap-1.5 bg-blue-600 text-white text-xs font-medium px-3.5 py-2 rounded-xl"
                >
                  <Plus size={14} />Create Job
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-400 text-xs uppercase">
                    <tr>
                      <th className="text-left px-5 py-3 font-medium">Job Title</th>
                      <th className="text-left px-5 py-3 font-medium">Department</th>
                      <th className="text-left px-5 py-3 font-medium">Applicants</th>
                      <th className="text-left px-5 py-3 font-medium">Status</th>
                      <th className="text-left px-5 py-3 font-medium">Created</th>
                      <th className="text-left px-5 py-3 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredJobs.map((j) => (
                      <tr key={j.id} className="hover:bg-slate-50/60">
                        <td className="px-5 py-3 font-medium text-slate-800">{j.title}</td>
                        <td className="px-5 py-3 text-slate-500">{j.dept}</td>
                        <td className="px-5 py-3">
                          <button
                            onClick={() => setApplicantsModalJobId(j.id)}
                            className="text-blue-600 font-semibold hover:underline"
                          >
                            {j.applicants}
                          </button>
                        </td>
                        <td className="px-5 py-3"><StatusPill status={j.status} /></td>
                        <td className="px-5 py-3 text-slate-400">{j.created}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <button onClick={() => setEditJob({ ...j })} className="text-xs text-slate-600 font-medium hover:underline">Edit</button>
                            <button onClick={() => duplicateJob(j.id)} className="text-xs text-slate-600 font-medium hover:underline">Duplicate</button>
                            {j.status !== "Closed" && (
                              <button onClick={() => toggleJobStatus(j.id)} className="text-xs text-blue-600 font-medium flex items-center gap-1">
                                {j.status === "Active" ? <><PauseCircle size={13} />Pause</> : <><PlayCircle size={13} />Activate</>}
                              </button>
                            )}
                            {j.status === "Closed" ? (
                              <button onClick={() => reopenJob(j.id)} className="text-xs text-emerald-600 font-medium flex items-center gap-1 hover:underline">
                                <PlayCircle size={13} />Reopen
                              </button>
                            ) : (
                              <button onClick={() => closeJob(j.id)} className="text-xs text-red-600 font-medium flex items-center gap-1 hover:underline">
                                <XCircle size={13} />Close
                              </button>
                            )}
                            <button onClick={() => deleteJob(j.id)} className="text-xs text-red-500 font-medium hover:underline">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {view === "rec-candidates" && (() => {
            const selJob = jobsState.find((j) => j.id === selectedJobId) || jobsState[0];
            const isPrimary = selJob && selJob.id === 1;
            const primaryList = filteredCandidates.filter((c) => c.status !== "Rejected");
            const otherList = (applicantsFor(selJob) || []).filter((a) =>
              a.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            return (
              <div className="grid grid-cols-4 gap-5">
                <div className="col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-3 h-fit">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide px-2 py-2">Job Postings</p>
                  <div className="space-y-1 max-h-[560px] overflow-y-auto">
                    {jobsState.map((j) => {
                      const count = j.id === 1 ? primaryList.length : (jobApplicants[j.id] || generateApplicantsFor(j)).length;
                      const active = j.id === selJob.id;
                      return (
                        <button
                          key={j.id}
                          onClick={() => setSelectedJobId(j.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors ${active ? "bg-blue-50 border border-blue-200" : "hover:bg-slate-50 border border-transparent"}`}
                        >
                          <p className={`text-sm font-medium ${active ? "text-blue-700" : "text-slate-800"}`}>{j.title}</p>
                          <p className="text-[11px] text-slate-400 flex items-center justify-between mt-0.5">
                            <span>{j.dept}</span>
                            <span className="font-semibold text-slate-500">{count} applicants</span>
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="col-span-3 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-bold text-slate-900">Candidates · {selJob.title}</h2>
                      <p className="text-xs text-slate-400 mt-0.5">{selJob.dept} · {isPrimary ? primaryList.length : otherList.length} active applicants</p>
                    </div>
                    <StatusPill status={selJob.status} />
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 text-slate-400 text-xs uppercase">
                        <tr>
                          <th className="text-left px-5 py-3 font-medium">Candidate</th>
                          <th className="text-left px-5 py-3 font-medium">Match Score</th>
                          <th className="text-left px-5 py-3 font-medium">Status</th>
                          <th className="text-left px-5 py-3 font-medium"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {isPrimary && primaryList.map((c) => (
                          <tr key={c.id} className="hover:bg-slate-50/60">
                            <td className="px-5 py-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center">{initials(c.name)}</div>
                                <div>
                                  <p className="font-medium text-slate-800">{c.name}</p>
                                  <p className="text-[11px] text-slate-400">{c.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-3 font-semibold text-blue-600">{c.overall}%</td>
                            <td className="px-5 py-3"><StatusPill status={c.status} /></td>
                            <td className="px-5 py-3">
                              <div className="flex items-center gap-2 flex-wrap">
                                <label className="text-[11px] flex items-center gap-1 text-slate-500 cursor-pointer">
                                  <input type="checkbox" className="accent-blue-600" checked={compareIds.includes(c.id)} onChange={() => toggleCompare(c.id)} />
                                  Compare
                                </label>
                                <button onClick={() => { setSelectedCandidateId(c.id); setView("rec-candidate-profile"); }} className="text-xs text-blue-600 font-medium flex items-center gap-1">Profile <ArrowRight size={12} /></button>
                                <button onClick={() => setExplainFor(c)} className="text-xs text-slate-600 font-medium hover:underline">Explain</button>
                                <button onClick={() => { setScheduleFor(c); setScheduleForm({ day: "", time: "" }); }} className="text-xs text-indigo-600 font-medium">Interview</button>
                                <button onClick={() => { const t = messageThreads.find((t) => t.name === c.name); if (t) { setActiveThreadId(t.id); } else { const nid = Date.now(); setMessageThreads((ts) => [...ts, { id: nid, name: c.name, msgs: [] }]); setActiveThreadId(nid); } setView("rec-messages"); }} className="text-xs text-slate-600 font-medium">Message</button>
                                <button onClick={() => { setCandidateStatus(c.id, "Shortlisted"); showToast(`${c.name} shortlisted`); }} className="text-xs text-emerald-600 font-medium">Shortlist</button>
                                <button onClick={() => { setCandidateStatus(c.id, "Rejected"); showToast(`${c.name} rejected & removed`); }} className="text-xs text-red-500 font-medium">Reject</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {!isPrimary && otherList.map((a) => (
                          <tr key={a.id} className="hover:bg-slate-50/60">
                            <td className="px-5 py-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center">{initials(a.name)}</div>
                                <div>
                                  <p className="font-medium text-slate-800">{a.name}</p>
                                  <p className="text-[11px] text-slate-400">{a.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-3 font-semibold text-blue-600">{a.match}%</td>
                            <td className="px-5 py-3"><StatusPill status={a.status} /></td>
                            <td className="px-5 py-3">
                              <div className="flex items-center gap-3">
                                <button onClick={() => { setJobApplicantStatus(selJob.id, a.id, "Shortlisted"); showToast(`${a.name} shortlisted`); }} className="text-xs text-emerald-600 font-medium">Shortlist</button>
                                <button onClick={() => { removeJobApplicant(selJob.id, a.id); showToast(`${a.name} rejected & removed`); }} className="text-xs text-red-500 font-medium">Reject</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {((isPrimary && primaryList.length === 0) || (!isPrimary && otherList.length === 0)) && (
                          <tr><td colSpan={4} className="px-5 py-6 text-center text-slate-400 text-sm">No candidates for this job.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            );
          })()}

          {view === "rec-candidate-profile" && selectedCandidate && (
            <div className="space-y-5">
              <button onClick={() => setView("rec-candidates")} className="text-xs text-slate-400 flex items-center gap-1"><ChevronLeft size={14} />Back to candidates</button>
              <div className="grid grid-cols-3 gap-5">
                <div className="col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">{initials(selectedCandidate.name)}</div>
                      <div>
                        <h3 className="font-bold text-slate-900">{selectedCandidate.name}</h3>
                        <p className="text-xs text-slate-400">{selectedCandidate.role} · {selectedCandidate.location}</p>
                        <p className="text-xs text-blue-600 flex items-center gap-1 mt-0.5"><Linkedin size={11} />{selectedCandidate.linkedin}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="text-center">
                        <ScoreRing value={Math.round(selectedCandidate.overall)} size={70} />
                        <p className="text-[10px] text-slate-400 mt-1">Overall Compatibility</p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <button onClick={() => showToast("Resume PDF downloaded")} className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1 text-slate-600 hover:bg-slate-50">
                          <Download size={12} />PDF
                        </button>
                        <div className="relative">
                          <button onClick={() => setCandidateMenuOpen((o) => !o)} className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1 text-slate-600 hover:bg-slate-50 w-full justify-center">
                            <MoreHorizontal size={12} />More
                          </button>
                          {candidateMenuOpen && (
                            <div className="absolute right-0 top-9 w-44 bg-white border border-slate-100 rounded-xl shadow-lg z-20 overflow-hidden">
                              <button onClick={() => { showToast(`Message sent to ${selectedCandidate.name}`); setCandidateMenuOpen(false); }} className="w-full text-left px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 flex items-center gap-2"><MessageSquare size={12} />Message Candidate</button>
                              <button onClick={() => { setCandidateStatus(selectedCandidate.id, "Shortlisted"); showToast(`${selectedCandidate.name} added to shortlist`); setCandidateMenuOpen(false); }} className="w-full text-left px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 flex items-center gap-2"><Star size={12} />Add to Shortlist</button>
                              <button onClick={() => { setCandidateStatus(selectedCandidate.id, "Rejected"); showToast(`${selectedCandidate.name} rejected`); setCandidateMenuOpen(false); }} className="w-full text-left px-3 py-2 text-xs text-red-500 hover:bg-red-50 flex items-center gap-2"><Ban size={12} />Reject Candidate</button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Score Breakdown</p>
                  <div className="space-y-3 mb-5">
                    {Object.entries(selectedCandidate.scores).map(([k, v]) => (
                      <div key={k}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="capitalize text-slate-600 font-medium">{k}</span>
                          <span className="text-slate-800 font-semibold">{v}%</span>
                        </div>
                        <Bar1 value={v} />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Explanation</p>
                  <ul className="space-y-1.5 mb-5">
                    {selectedCandidate.explanation.map((e, i) => (
                      <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                        <CheckCircle2 size={13} className="text-emerald-500 mt-0.5 shrink-0" />{e}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <button onClick={() => { setCandidateStatus(selectedCandidate.id, "Shortlisted"); showToast(`${selectedCandidate.name} shortlisted`); }} className="flex-1 bg-emerald-600 text-white text-xs font-medium py-2.5 rounded-xl">Shortlist Candidate</button>
                    <button onClick={() => { setScheduleFor(selectedCandidate); setScheduleForm({ day: "", time: "" }); }} className="flex-1 bg-blue-600 text-white text-xs font-medium py-2.5 rounded-xl">Schedule Interview</button>
                    <button onClick={() => { setCandidateStatus(selectedCandidate.id, "Rejected"); showToast(`${selectedCandidate.name} rejected`); }} className="flex-1 bg-red-50 text-red-600 text-xs font-medium py-2.5 rounded-xl">Reject</button>
                  </div>
                </div>
                <div className="space-y-5">
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                    <h4 className="font-semibold text-sm text-slate-800 mb-3">Skill Gap Analysis</h4>
                    <div className="space-y-2">
                      {selectedCandidate.skillGap.map((s) => (
                        <div key={s.skill} className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">{s.skill}</span>
                          {s.status === "match" && <CheckCircle2 size={14} className="text-emerald-500" />}
                          {s.status === "partial" && <AlertTriangle size={14} className="text-amber-500" />}
                          {s.status === "missing" && <XCircle size={14} className="text-red-500" />}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                    <h4 className="font-semibold text-sm text-slate-800 mb-3">Key Info</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between"><span className="text-slate-400">Total Experience</span><span className="font-medium text-slate-700">{selectedCandidate.experience} years</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Relevant Experience</span><span className="font-medium text-slate-700">{selectedCandidate.relevant} years</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Management Experience</span><span className="font-medium text-slate-700">{selectedCandidate.management} years</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Career Growth Index</span><span className="font-medium text-slate-700">{selectedCandidate.growth}/100</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === "rec-ranking" && (
            <div className="grid grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4">
                <h3 className="font-semibold text-sm text-slate-800">Adjust the weights to see rankings change</h3>
                {Object.keys(weights).map((k) => (
                  <div key={k}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="capitalize text-slate-600 font-medium">{k}</span>
                      <span className="text-blue-600 font-semibold">{weights[k]}%</span>
                    </div>
                    <input
                      type="range" min={0} max={100} value={weights[k]}
                      onChange={(e) => setWeights((w) => ({ ...w, [k]: Number(e.target.value) }))}
                      className="w-full accent-blue-600"
                    />
                  </div>
                ))}
                <button
                  onClick={() => { setWeights({ skills: 35, experience: 30, education: 20, certifications: 10, languages: 5 }); showToast("Weights reset to defaults"); }}
                  className="w-full text-xs font-medium border border-slate-200 rounded-xl py-2 text-slate-600 hover:bg-slate-50"
                >
                  Reset Weights
                </button>
              </div>
              <div className="col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <h3 className="font-semibold text-sm text-slate-800 mb-4">Live Ranking Preview</h3>
                <div className="space-y-2.5">
                  {rankedCandidates.map((c, i) => (
                    <div key={c.id} className="flex items-center gap-3 border border-slate-100 rounded-xl p-3">
                      <span className="text-xs font-semibold text-slate-400 w-4">{i + 1}</span>
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center">{initials(c.name)}</div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-800">{c.name}</p>
                        <p className="text-[11px] text-slate-400">{c.role}</p>
                      </div>
                      <span className="text-sm font-bold text-blue-600">{c.overall}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {view === "rec-analytics" && (
            <div className="space-y-5">
              <h2 className="font-bold text-slate-900">Analytics Dashboard</h2>
              <div className="grid grid-cols-4 gap-4">
                <StatCard label="New Applicants" value="1,024" />
                <StatCard label="Interview Rate" value="25.6%" />
                <StatCard label="Offer Rate" value="9.3%" />
                <StatCard label="Avg. Time-to-Hire" value="18 days" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Applicants by Source</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={APPLICANT_SOURCE} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={2}>
                        {APPLICANT_SOURCE.map((_, i) => <Cell key={i} fill={SOURCE_COLORS[i]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Top Skills</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={TOP_SKILLS} layout="vertical" margin={{ left: 10 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="skill" type="category" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={80} />
                      <Tooltip />
                      <Bar dataKey="pct" fill="#2563eb" radius={[0, 6, 6, 0]} barSize={16} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Hiring Funnel</h3>
                  <div className="space-y-2">
                    {[["Applied", 2140], ["Screened", 980], ["Interviewed", 310], ["Offered", 90], ["Hired", 62]].map(([label, val], i, arr) => (
                      <div key={label} className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 w-20">{label}</span>
                        <div className="flex-1 h-6 rounded-lg bg-blue-600" style={{ width: `${(val / arr[0][1]) * 100}%`, opacity: 1 - i * 0.14 }} />
                        <span className="text-xs font-medium text-slate-700 w-10">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-4">Top Universities</h3>
                  <div className="space-y-2">
                    {[
                      { u: "INSAT Tunis", pct: 22 },
                      { u: "ENIT", pct: 18 },
                      { u: "ESPRIT", pct: 15 },
                      { u: "Université de Sfax", pct: 11 },
                      { u: "INP-HB Yamoussoukro", pct: 9 },
                    ].map((r) => (
                      <div key={r.u}>
                        <div className="flex justify-between text-xs mb-1"><span className="text-slate-600">{r.u}</span><span className="text-slate-800 font-semibold">{r.pct}%</span></div>
                        <Bar1 value={r.pct * 3} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ---------------- COMPARE CANDIDATES ---------------- */}
          {view === "rec-compare" && (() => {
            const selected = rankedCandidates.filter((c) => compareIds.includes(c.id));
            return (
              <div className="space-y-4">
                <div>
                  <h2 className="font-bold text-slate-900">Compare Candidates</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Pick 2–4 candidates below, or from the Candidates view.</p>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase mb-2">Select candidates</p>
                  <div className="flex flex-wrap gap-2">
                    {rankedCandidates.map((c) => (
                      <button key={c.id} onClick={() => toggleCompare(c.id)} className={`text-xs px-3 py-1.5 rounded-lg border ${compareIds.includes(c.id) ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}>{c.name}</button>
                    ))}
                    {compareIds.length > 0 && <button onClick={() => setCompareIds([])} className="text-xs text-red-500 font-medium ml-2">Clear</button>}
                  </div>
                </div>
                {selected.length < 2 ? (
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center text-sm text-slate-400">Select at least 2 candidates to see the side-by-side comparison.</div>
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 text-slate-400 text-xs uppercase">
                        <tr>
                          <th className="text-left px-4 py-3 font-medium">Criteria</th>
                          {selected.map((c) => (<th key={c.id} className="text-left px-4 py-3 font-medium text-slate-700">{c.name}</th>))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {[
                          ["AI Match", (c) => `${c.overall}%`],
                          ["Skills", (c) => `${c.scores.skills}%`],
                          ["Experience", (c) => `${c.experience} yrs`],
                          ["Relevant Exp.", (c) => `${c.relevant} yrs`],
                          ["Education", (c) => `${c.scores.education}%`],
                          ["Certifications", (c) => `${c.scores.certifications}%`],
                          ["Languages", (c) => `${c.scores.languages}%`],
                          ["Career Growth", (c) => `${c.growth}/100`],
                          ["Missing Skills", (c) => c.skillGap.filter((s) => s.status === "missing").map((s) => s.skill).join(", ") || "—"],
                          ["Status", (c) => c.status],
                        ].map(([label, fn]) => (
                          <tr key={label}>
                            <td className="px-4 py-3 text-slate-500 font-medium">{label}</td>
                            {selected.map((c) => (<td key={c.id} className="px-4 py-3 text-slate-800">{fn(c)}</td>))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })()}

          {/* ---------------- MESSAGES ---------------- */}
          {view === "rec-messages" && (() => {
            const thread = messageThreads.find((t) => t.id === activeThreadId) || messageThreads[0];
            return (
              <div className="grid grid-cols-3 gap-5 h-[70vh]">
                <div className="col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-2 overflow-y-auto">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase px-3 py-2">Conversations</p>
                  {messageThreads.map((t) => {
                    const last = t.msgs[t.msgs.length - 1];
                    return (
                      <button key={t.id} onClick={() => setActiveThreadId(t.id)} className={`w-full text-left px-3 py-2.5 rounded-xl mb-1 ${t.id === activeThreadId ? "bg-blue-50 border border-blue-200" : "hover:bg-slate-50 border border-transparent"}`}>
                        <p className="text-sm font-medium text-slate-800">{t.name}</p>
                        <p className="text-[11px] text-slate-400 truncate">{last ? `${last.from === "me" ? "You: " : ""}${last.text}` : "No messages yet"}</p>
                      </button>
                    );
                  })}
                </div>
                <div className="col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col">
                  <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center">{thread ? initials(thread.name) : "?"}</div>
                      <p className="font-semibold text-sm text-slate-800">{thread?.name}</p>
                    </div>
                    <button onClick={() => showToast("Interview invitation sent")} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg">Send interview invite</button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-5 space-y-2">
                    {thread?.msgs.length === 0 && <p className="text-xs text-slate-400 text-center">No messages yet — say hi.</p>}
                    {thread?.msgs.map((m, i) => (
                      <div key={i} className={`max-w-[70%] px-3 py-2 rounded-2xl text-sm ${m.from === "me" ? "ml-auto bg-blue-600 text-white" : "bg-slate-100 text-slate-800"}`}>
                        <p>{m.text}</p>
                        <p className={`text-[10px] mt-0.5 ${m.from === "me" ? "text-blue-100" : "text-slate-400"}`}>{m.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-slate-100 flex items-center gap-2">
                    <input value={messageDraft} onChange={(e) => setMessageDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }} placeholder="Type a message…" className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
                    <button onClick={sendMessage} className="bg-blue-600 text-white text-xs font-medium px-4 py-2 rounded-xl">Send</button>
                  </div>
                </div>
              </div>
            );
          })()}

          {view === "rec-verify" && (
            <div className="max-w-2xl">
              <h2 className="font-bold text-slate-900 mb-1">Recruiter Verification</h2>
              <p className="text-sm text-slate-400 mb-5">Get verified so candidates can trust your job offers.</p>
              {recruiterVerified ? (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 size={30} className="text-emerald-500" />
                  </div>
                  <h3 className="font-bold text-slate-900">Verification Approved</h3>
                  <p className="text-sm text-slate-400 mt-1">Your verified badge is now visible to candidates <VerifiedBadge size={14} /></p>
                </div>
              ) : verifSubmitted ? (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
                  <Clock size={28} className="text-amber-500 mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-800">Verification Pending</h3>
                  <p className="text-sm text-slate-400 mt-1">An admin is reviewing your submission.</p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Identity Verification</p>
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="Full legal name" value={verifForm.name} onChange={(e) => setVerifForm((f) => ({ ...f, name: e.target.value }))} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
                    <input placeholder="CIN / National ID number" value={verifForm.cin} onChange={(e) => setVerifForm((f) => ({ ...f, cin: e.target.value }))} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <label
                      className={`border-2 border-dashed rounded-xl p-4 text-center text-xs cursor-pointer block ${uploadedDocs.recto ? "border-emerald-300 bg-emerald-50 text-emerald-600" : "border-slate-200 text-slate-400 hover:bg-slate-50"}`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await readFileAsDataUrl(f);
                          setUploadedDocs((d) => ({ ...d, recto: url }));
                          showToast("CIN (Recto) uploaded");
                        }}
                      />
                      {uploadedDocs.recto ? <CheckCircle2 size={16} className="mx-auto mb-1" /> : <Upload size={16} className="mx-auto mb-1" />}
                      {uploadedDocs.recto ? "CIN Recto uploaded" : "Upload CIN (Recto)"}
                    </label>
                    <label
                      className={`border-2 border-dashed rounded-xl p-4 text-center text-xs cursor-pointer block ${uploadedDocs.verso ? "border-emerald-300 bg-emerald-50 text-emerald-600" : "border-slate-200 text-slate-400 hover:bg-slate-50"}`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await readFileAsDataUrl(f);
                          setUploadedDocs((d) => ({ ...d, verso: url }));
                          showToast("CIN (Verso) uploaded");
                        }}
                      />
                      {uploadedDocs.verso ? <CheckCircle2 size={16} className="mx-auto mb-1" /> : <Upload size={16} className="mx-auto mb-1" />}
                      {uploadedDocs.verso ? "CIN Verso uploaded" : "Upload CIN (Verso)"}
                    </label>
                  </div>
                  <p className="text-[11px] text-slate-400 -mt-1">Your CIN photos are private — only platform admins can view them for verification.</p>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide pt-2">Company Verification</p>
                  <input placeholder="Company full legal name" value={verifForm.company} onChange={(e) => setVerifForm((f) => ({ ...f, company: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
                  <input placeholder="Business activity" value={verifForm.business} onChange={(e) => setVerifForm((f) => ({ ...f, business: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
                  <input placeholder="Company registration number" value={verifForm.reg} onChange={(e) => setVerifForm((f) => ({ ...f, reg: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
                  <label
                    className={`w-full border-2 border-dashed rounded-xl p-4 text-center text-xs cursor-pointer block ${uploadedDocs.biz ? "border-emerald-300 bg-emerald-50 text-emerald-600" : "border-slate-200 text-slate-400 hover:bg-slate-50"}`}
                  >
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await readFileAsDataUrl(f);
                        setUploadedDocs((d) => ({ ...d, biz: url }));
                        showToast("Business registration document uploaded");
                      }}
                    />
                    {uploadedDocs.biz ? <CheckCircle2 size={16} className="mx-auto mb-1" /> : <Upload size={16} className="mx-auto mb-1" />}
                    {uploadedDocs.biz ? "Business document uploaded" : "Business registration document (optional)"}
                  </label>
                  <button
                    disabled={!verifForm.name || !verifForm.cin || !verifForm.company || !uploadedDocs.recto || !uploadedDocs.verso}
                    onClick={() => {
                      const newId = Math.max(...requests.map((r) => r.id)) + 1;
                      setRequests((r) => [...r, {
                        id: newId,
                        name: verifForm.name,
                        cin: verifForm.cin,
                        company: verifForm.company,
                        business: verifForm.business || "Not specified",
                        reg: verifForm.reg || "Pending",
                        submitted: "Today",
                        status: "pending",
                        cinRecto: uploadedDocs.recto,
                        cinVerso: uploadedDocs.verso,
                        bizDoc: uploadedDocs.biz,
                      }]);
                      setVerifSubmitted(true);
                      showToast("Verification request submitted to admin");
                    }}
                    className="w-full bg-blue-600 text-white text-sm font-medium py-2.5 rounded-xl disabled:bg-slate-200 disabled:text-slate-400"
                  >
                    Submit for Verification
                  </button>
                </div>
              )}
            </div>
          )}

          {view === "rec-company" && (
            <div className="max-w-2xl bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">TS</div>
                <div>
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5">Tech Solutions Inc. {recruiterVerified && <VerifiedBadge size={16} />}</h3>
                  <p className="text-xs text-slate-400">Software Development & IT Services · Tunis, Tunisia</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-4">Tech Solutions Inc. is a software development company delivering innovative IT solutions to businesses worldwide. We specialize in web development, mobile apps, cloud solutions and digital transformation.</p>
              {recruiterVerified ? (
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center gap-2 text-sm text-emerald-700">
                  <CheckCircle2 size={16} />This recruiter and company have been verified by SmartHire AI.
                </div>
              ) : (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-center justify-between gap-2 text-sm text-amber-700">
                  <span className="flex items-center gap-2"><AlertTriangle size={16} />Not verified yet.</span>
                  <button onClick={() => setView("rec-verify")} className="underline font-medium">Get verified</button>
                </div>
              )}
            </div>
          )}

          {/* ---------------- ADMIN VIEWS ---------------- */}
          {view === "admin-dashboard" && !selectedRequestId && (
            <div className="space-y-4">
              <h2 className="font-bold text-slate-900">Pending Verifications</h2>
              <div className="grid grid-cols-3 gap-4">
                {requests.filter((r) => r.status === "pending").map((r) => (
                  <div key={r.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center">{initials(r.name)}</div>
                      <div>
                        <p className="font-semibold text-sm text-slate-800">{r.name}</p>
                        <p className="text-[11px] text-slate-400">{r.company}</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-3">Submitted {r.submitted}</p>
                    <button onClick={() => setSelectedRequestId(r.id)} className="w-full text-xs font-medium bg-slate-900 text-white py-2 rounded-lg">View Details</button>
                  </div>
                ))}
                {requests.filter((r) => r.status === "pending").length === 0 && (
                  <p className="text-sm text-slate-400 col-span-3">No pending verification requests.</p>
                )}
              </div>
            </div>
          )}

          {view === "admin-dashboard" && selectedRequestId && (
            (() => {
              const r = requests.find((x) => x.id === selectedRequestId);
              if (!r) return null;
              return (
                <div className="max-w-3xl space-y-4">
                  <button onClick={() => setSelectedRequestId(null)} className="text-xs text-slate-400 flex items-center gap-1"><ChevronLeft size={14} />Back</button>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-3">
                      <h3 className="font-semibold text-sm text-slate-800">Submitted Info</h3>
                      <div className="text-xs space-y-2">
                        <div className="flex justify-between"><span className="text-slate-400">Full Name</span><span className="font-medium">{r.name}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">CIN</span><span className="font-medium">{r.cin}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">Company</span><span className="font-medium">{r.company}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">Business Activity</span><span className="font-medium">{r.business}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">Registration No.</span><span className="font-medium">{r.reg}</span></div>
                      </div>
                      <div className="pt-2">
                        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1"><Shield size={11} />Admin-only: CIN Photos</p>
                        <div className="grid grid-cols-2 gap-2">
                          {r.cinRecto ? (
                            <a href={r.cinRecto} target="_blank" rel="noreferrer" className="block">
                              <img src={r.cinRecto} alt="CIN Recto" className="w-full h-24 object-cover rounded-lg border border-slate-200" />
                              <p className="text-[10px] text-slate-400 mt-1 text-center">CIN Recto</p>
                            </a>
                          ) : (
                            <div className="bg-slate-100 rounded-lg h-24 flex items-center justify-center text-[10px] text-slate-400">CIN Recto (sample)</div>
                          )}
                          {r.cinVerso ? (
                            <a href={r.cinVerso} target="_blank" rel="noreferrer" className="block">
                              <img src={r.cinVerso} alt="CIN Verso" className="w-full h-24 object-cover rounded-lg border border-slate-200" />
                              <p className="text-[10px] text-slate-400 mt-1 text-center">CIN Verso</p>
                            </a>
                          ) : (
                            <div className="bg-slate-100 rounded-lg h-24 flex items-center justify-center text-[10px] text-slate-400">CIN Verso (sample)</div>
                          )}
                        </div>
                        {r.bizDoc && (
                          <a href={r.bizDoc} target="_blank" rel="noreferrer" className="text-[11px] text-blue-600 underline mt-2 inline-block">View business document</a>
                        )}
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-3">
                      <h3 className="font-semibold text-sm text-slate-800">Review Checklist</h3>
                      {["CIN is valid", "CIN matches photo & name", "Company is registered", "Business activity is valid", "All documents are clear"].map((c) => (
                        <div key={c} className="flex items-center gap-2 text-xs text-slate-600"><CheckCircle2 size={14} className="text-emerald-500" />{c}</div>
                      ))}
                      <textarea placeholder="Admin notes (optional)" className="w-full text-xs border border-slate-200 rounded-lg p-2 mt-2 outline-none" rows={2} />
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => {
                            setRequests((rs) => rs.map((x) => x.id === r.id ? { ...x, status: "approved" } : x));
                            setRecruiterVerified(true);
                            setSelectedRequestId(null);
                            showToast(`${r.name} approved and verified`);
                          }}
                          className="flex-1 bg-emerald-600 text-white text-xs font-medium py-2 rounded-lg flex items-center justify-center gap-1"
                        >
                          <CheckCircle2 size={13} />Approve & Verify
                        </button>
                        <button
                          onClick={() => {
                            setRequests((rs) => rs.map((x) => x.id === r.id ? { ...x, status: "rejected" } : x));
                            setSelectedRequestId(null);
                            showToast(`${r.name}'s verification rejected`);
                          }}
                          className="flex-1 bg-red-50 text-red-600 text-xs font-medium py-2 rounded-lg flex items-center justify-center gap-1"
                        >
                          <XCircle size={13} />Reject
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()
          )}

          {view === "admin-users" && (
            <div className="space-y-4">
              <h2 className="font-bold text-slate-900">Users</h2>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-400 text-xs uppercase">
                    <tr><th className="text-left px-5 py-3 font-medium">Name</th><th className="text-left px-5 py-3 font-medium">Role</th><th className="text-left px-5 py-3 font-medium">Status</th><th className="text-left px-5 py-3 font-medium"></th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {usersState.map((u) => (
                      <tr key={u.name}>
                        <td className="px-5 py-3 font-medium text-slate-800">{u.name}</td>
                        <td className="px-5 py-3 text-slate-500">{u.role}</td>
                        <td className="px-5 py-3"><StatusPill status={u.accountStatus} /></td>
                        <td className="px-5 py-3">
                          <button onClick={() => toggleUserStatus(u.name)} className={`text-xs font-medium flex items-center gap-1 ${u.accountStatus === "Active" ? "text-red-500" : "text-emerald-600"}`}>
                            {u.accountStatus === "Active" ? <><Ban size={12} />Suspend</> : <><CheckCircle2 size={12} />Reactivate</>}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {view === "admin-jobs" && (
            <div className="space-y-4">
              <h2 className="font-bold text-slate-900">Reported Jobs</h2>
              <p className="text-sm text-slate-400">No jobs have been reported by candidates.</p>
            </div>
          )}

          {view === "settings" && role === "candidate" && (
            <CandidateSettings showToast={showToast} onLogout={logout} theme={theme} setTheme={setTheme} uiFontSize={uiFontSize} setUiFontSize={setUiFontSize} />
          )}

          {view === "settings" && role !== "candidate" && (
            <div className="max-w-lg bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
              <h2 className="font-bold text-slate-900">Settings</h2>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Full name</label>
                <input defaultValue={role === "recruiter" ? "Sarah Ben Ali" : "Admin"} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Email notifications</label>
                <div className="flex items-center justify-between border border-slate-200 rounded-xl px-3.5 py-2.5">
                  <span className="text-sm text-slate-600">Enable email notifications</span>
                  <input type="checkbox" defaultChecked className="accent-blue-600 w-4 h-4" />
                </div>
              </div>
              <button onClick={() => showToast("Settings saved")} className="bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl">Save Changes</button>
            </div>
          )}
        </main>
      </div>

      {createJobOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setCreateJobOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900">Create Job Posting</h3>
                <p className="text-xs text-slate-400 mt-0.5">The AI will use the requirements below to score each CV.</p>
              </div>
              <button onClick={() => setCreateJobOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Job Title</label>
                <input
                  autoFocus
                  value={newJob.title}
                  onChange={(e) => setNewJob((n) => ({ ...n, title: e.target.value }))}
                  placeholder="e.g. Senior Backend Engineer"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Department</label>
                <select
                  value={newJob.dept}
                  onChange={(e) => setNewJob((n) => ({ ...n, dept: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 bg-white"
                >
                  {["Engineering", "Data Science", "Product", "Design", "Operations", "People", "Marketing"].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Requirements the AI must detect on the CV</label>
                <textarea
                  value={newJob.requirements}
                  onChange={(e) => setNewJob((n) => ({ ...n, requirements: e.target.value }))}
                  placeholder="e.g. Python, AWS, Docker, Kubernetes, 3+ years experience, Bachelor's degree"
                  rows={4}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 resize-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">Separate each requirement with a comma. Each one becomes part of the AI match score.</p>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setCreateJobOpen(false)} className="text-sm font-medium text-slate-600 px-4 py-2.5 rounded-xl hover:bg-slate-50">Cancel</button>
                <button onClick={submitNewJob} className="bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl">Post Job</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {applicantsModalJobId !== null && (() => {
        const job = jobsState.find((j) => j.id === applicantsModalJobId);
        if (!job) return null;
        const list = job.id === 1
          ? rankedCandidates.filter((c) => c.status !== "Rejected").map((c) => ({ id: c.id, name: c.name, email: c.email, match: c.overall, status: c.status }))
          : applicantsFor(job);
        return (
          <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setApplicantsModalJobId(null)}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <div>
                  <h3 className="font-bold text-slate-900">Applicants · {job.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{list.length} candidates · ranked by AI match score</p>
                </div>
                <button onClick={() => setApplicantsModalJobId(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
              </div>
              <div className="overflow-y-auto p-5 space-y-2">
                {list.map((a, i) => (
                  <div key={a.id} className="flex items-center gap-3 border border-slate-100 rounded-xl p-3">
                    <span className="text-xs font-semibold text-slate-400 w-5">{i + 1}</span>
                    <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center">{initials(a.name)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">{a.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{a.email}</p>
                    </div>
                    <StatusPill status={a.status} />
                    <span className="text-sm font-semibold text-blue-600 w-14 text-right">{a.match}%</span>
                  </div>
                ))}
                {list.length === 0 && (
                  <p className="text-sm text-slate-400 text-center py-8">No applicants yet for this job.</p>
                )}
              </div>
              <div className="flex justify-between items-center p-4 border-t border-slate-100">
                <button
                  onClick={() => { setSelectedJobId(job.id); setApplicantsModalJobId(null); setView("rec-candidates"); }}
                  className="text-xs text-blue-600 font-medium hover:underline"
                >
                  Open in Candidates view →
                </button>
                <button onClick={() => setApplicantsModalJobId(null)} className="text-sm font-medium text-slate-600 px-4 py-2 rounded-xl hover:bg-slate-50">Close</button>
              </div>
            </div>
          </div>
        );
      })()}

      {scheduleFor && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setScheduleFor(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900">Schedule Interview</h3>
                <p className="text-xs text-slate-400 mt-0.5">Invite {scheduleFor.name} — they'll get a notification with a confirm button.</p>
              </div>
              <button onClick={() => setScheduleFor(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Date</label>
                <input type="date" value={scheduleForm.day} onChange={(e) => setScheduleForm((s) => ({ ...s, day: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Time</label>
                <input type="time" value={scheduleForm.time} onChange={(e) => setScheduleForm((s) => ({ ...s, time: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setScheduleFor(null)} className="text-sm font-medium text-slate-600 px-4 py-2.5 rounded-xl hover:bg-slate-50">Cancel</button>
                <button
                  onClick={() => {
                    if (!scheduleForm.day || !scheduleForm.time) { showToast("Please pick a date and time"); return; }
                    const d = new Date(scheduleForm.day);
                    const day = d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
                    scheduleInterviewFor(scheduleFor, day, scheduleForm.time);
                    setScheduleFor(null);
                  }}
                  className="bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl"
                >Send invite</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {explainFor && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setExplainFor(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900">Why {explainFor.name} scored {Math.round(explainFor.overall)}%</h3>
                <p className="text-xs text-slate-400">Weighted breakdown across all criteria</p>
              </div>
              <button onClick={() => setExplainFor(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3 mb-4">
              {Object.entries(explainFor.scores).map(([k, v]) => (
                <div key={k}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="capitalize text-slate-600 font-medium">{k} <span className="text-slate-400">· weight {weights[k]}%</span></span>
                    <span className="text-slate-800 font-semibold">{v}%</span>
                  </div>
                  <Bar1 value={v} />
                </div>
              ))}
            </div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Reasoning</p>
            <ul className="space-y-1.5">
              {explainFor.explanation.map((e, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                  <CheckCircle2 size={13} className="text-emerald-500 mt-0.5 shrink-0" />{e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {editJob && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setEditJob(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">Edit Job Posting</h3>
              <button onClick={() => setEditJob(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Job Title</label>
                <input value={editJob.title} onChange={(e) => setEditJob({ ...editJob, title: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Department</label>
                <select value={editJob.dept} onChange={(e) => setEditJob({ ...editJob, dept: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 bg-white">
                  {["Engineering", "Data Science", "Product", "Design", "Operations", "People", "Marketing"].map((d) => (<option key={d}>{d}</option>))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Requirements (comma-separated)</label>
                <textarea rows={3} value={(editJob.requirements || []).join(", ")} onChange={(e) => setEditJob({ ...editJob, requirements: e.target.value.split(",").map((r) => r.trim()).filter(Boolean) })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 resize-none" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setEditJob(null)} className="text-sm font-medium text-slate-600 px-4 py-2.5 rounded-xl hover:bg-slate-50">Cancel</button>
                <button onClick={saveEditedJob} className="bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl">Save changes</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {profileMissingOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setProfileMissingOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">Complete your profile</h3>
              <button onClick={() => setProfileMissingOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <p className="text-xs text-slate-500 mb-3">Add these to reach 100% profile completion:</p>
            <ul className="space-y-2">
              {profileMissing.map((m, i) => (
                <li key={i} className="flex items-center gap-2 border border-slate-100 rounded-xl px-3 py-2 text-sm text-slate-700">
                  <AlertTriangle size={14} className="text-amber-500 shrink-0" />{m}
                </li>
              ))}
            </ul>
            <button onClick={() => setProfileMissingOpen(false)} className="mt-4 w-full bg-blue-600 text-white text-sm font-medium py-2.5 rounded-xl">Got it</button>
          </div>
        </div>
      )}

      {interviewsOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setInterviewsOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900">Interview Calendar</h3>
                <p className="text-xs text-slate-400 mt-0.5">All scheduled interviews</p>
              </div>
              <button onClick={() => setInterviewsOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            {interviews.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-8">No interviews scheduled yet.</p>
            ) : (
              <div className="space-y-2">
                {interviews.map((iv) => (
                  <div key={iv.id} className="border border-slate-100 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{iv.role}</p>
                      <p className="text-xs text-slate-400">{iv.company}</p>
                      <p className="text-xs text-slate-600 mt-1 flex items-center gap-1"><Clock size={12} />{iv.day} · {iv.time}</p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${iv.confirmed ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                      {iv.confirmed ? "Confirmed" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Toast({ message, onClose }) {
  return (
    <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-[fadeIn_0.2s_ease-out]">
      <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
      <span>{message}</span>
      <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={14} /></button>
    </div>
  );
}

/* ---------------------------- CANDIDATE SETTINGS ---------------------------- */

const SETTINGS_SECTIONS = [
  { id: "account", label: "Account", icon: UserCog },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "resume", label: "Resume & AI", icon: FileText },
  { id: "jobs", label: "Job Preferences", icon: Briefcase },
  { id: "notif", label: "Notifications", icon: Bell },
  { id: "region", label: "Language & Region", icon: MapPin },
  { id: "security", label: "Security", icon: Shield },
  { id: "docs", label: "Documents", icon: FileCheck2 },
  { id: "insights", label: "AI Insights", icon: TrendingUp },
  { id: "apps", label: "Application Prefs", icon: ClipboardList },
  { id: "connect", label: "Connected Accounts", icon: Linkedin },
  { id: "access", label: "Accessibility", icon: Cog },
  { id: "support", label: "Support", icon: MessageSquare },
];

function CandidateSettings({ showToast, onLogout, theme, setTheme, uiFontSize, setUiFontSize }) {
  const [section, setSection] = useState("account");
  const [profile, setProfile] = useState({
    avatar: "",
    name: "Youssef Ahmed",
    email: "youssef.ahmed@email.com",
    phone: "+216 98 765 432",
  });
  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    hidePhone: false,
    hideEmail: false,
    hideEmployer: false,
    hideSalary: true,
    discoverable: true,
    searchable: true,
  });
  const [ai, setAi] = useState({
    defaultCv: "Youssef_Ahmed_Resume.pdf",
    autoUpdate: true,
    review: true,
    recommend: true,
    improve: true,
  });
  const [jobs, setJobs] = useState({
    title: "Senior Cloud Engineer",
    industries: "Tech, SaaS, Fintech",
    locations: "Tunis, Remote",
    mode: "Hybrid",
    types: { full: true, part: false, intern: false, contract: true },
    salaryMin: 45000,
    salaryMax: 75000,
    years: 4,
    relocate: false,
  });
  const [notif, setNotif] = useState({
    channels: { recs: true, msgs: true, invites: true, status: true, verif: true, ai: true, digest: false },
    delivery: { email: true, sms: false, push: true },
  });
  const [region, setRegion] = useState({
    language: "English", country: "Tunisia", tz: "Africa/Tunis", dateFormat: "DD/MM/YYYY", currency: "USD",
  });
  const [appPrefs, setAppPrefs] = useState({
    autofill: true, drafts: true, oneClick: false, confirm: true, autoAttach: true,
  });
  const [connected, setConnected] = useState({
    linkedin: true, github: false, portfolio: false, behance: false, dribbble: false, google: true,
  });
  const [access, setAccess] = useState({
    theme: "Light", fontSize: 14, contrast: false, reduceMotion: false,
  });
  const [twoFa, setTwoFa] = useState(false);

  const avatarInput = useRef(null);

  function save(msg = "Settings saved") { showToast(msg); }

  const nav = (
    <aside className="w-56 shrink-0">
      <nav className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2">
        {SETTINGS_SECTIONS.map((s) => {
          const Icon = s.icon;
          const active = section === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left ${active ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <Icon size={14} />{s.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );

  return (
    <div className="flex gap-5 items-start">
      {nav}
      <div className="flex-1 min-w-0 space-y-4">
        {section === "account" && (
          <Panel title="Account Settings">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold overflow-hidden">
                {profile.avatar ? <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" /> : initials(profile.name)}
              </div>
              <div>
                <input
                  ref={avatarInput}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0]; if (!f) return;
                    const reader = new FileReader();
                    reader.onload = () => { setProfile((p) => ({ ...p, avatar: reader.result })); showToast("Profile picture updated"); };
                    reader.readAsDataURL(f);
                  }}
                />
                <button onClick={() => avatarInput.current?.click()} className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded-lg">Change photo</button>
                {profile.avatar && (
                  <button onClick={() => { setProfile((p) => ({ ...p, avatar: "" })); showToast("Photo removed"); }} className="text-xs text-slate-500 ml-2">Remove</button>
                )}
              </div>
            </div>
            <Field label="Full name"><input value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} className={inputCls} /></Field>
            <Field label="Email address"><input value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} className={inputCls} /></Field>
            <Field label="Phone number"><input value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} className={inputCls} /></Field>
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <button onClick={() => showToast("Password reset email sent")} className="text-xs font-medium text-blue-600">Change password</button>
              <Toggle label="Two-Factor Authentication (2FA)" checked={twoFa} onChange={(v) => { setTwoFa(v); showToast(v ? "2FA enabled" : "2FA disabled"); }} />
              <button
                onClick={() => { if (confirm("Delete your account? This cannot be undone.")) { showToast("Account deletion requested"); onLogout(); } }}
                className="text-xs font-medium text-red-500"
              >
                Delete account
              </button>
            </div>
            <SaveBtn onClick={() => save()} />
          </Panel>
        )}

        {section === "privacy" && (
          <Panel title="Privacy Settings">
            <Toggle label="Public profile" checked={privacy.publicProfile} onChange={(v) => setPrivacy((p) => ({ ...p, publicProfile: v }))} />
            <Toggle label="Hide phone number from recruiters" checked={privacy.hidePhone} onChange={(v) => setPrivacy((p) => ({ ...p, hidePhone: v }))} />
            <Toggle label="Hide email address" checked={privacy.hideEmail} onChange={(v) => setPrivacy((p) => ({ ...p, hideEmail: v }))} />
            <Toggle label="Hide current employer" checked={privacy.hideEmployer} onChange={(v) => setPrivacy((p) => ({ ...p, hideEmployer: v }))} />
            <Toggle label="Hide salary expectations" checked={privacy.hideSalary} onChange={(v) => setPrivacy((p) => ({ ...p, hideSalary: v }))} />
            <Toggle label="Allow recruiters to discover my profile" checked={privacy.discoverable} onChange={(v) => setPrivacy((p) => ({ ...p, discoverable: v }))} />
            <Toggle label="Make profile searchable" checked={privacy.searchable} onChange={(v) => setPrivacy((p) => ({ ...p, searchable: v }))} />
            <SaveBtn onClick={() => save("Privacy preferences saved")} />
          </Panel>
        )}

        {section === "resume" && (
          <Panel title="Resume & AI Preferences">
            <Field label="Default resume for applications">
              <select value={ai.defaultCv} onChange={(e) => setAi((a) => ({ ...a, defaultCv: e.target.value }))} className={inputCls}>
                <option>Youssef_Ahmed_Resume.pdf</option>
                <option>Youssef_Ahmed_Resume_v2.pdf</option>
                <option>Youssef_Ahmed_Resume.docx</option>
              </select>
            </Field>
            <Toggle label="Auto-update extracted information after uploading a new CV" checked={ai.autoUpdate} onChange={(v) => setAi((a) => ({ ...a, autoUpdate: v }))} />
            <Toggle label="Enable AI Resume Review" checked={ai.review} onChange={(v) => setAi((a) => ({ ...a, review: v }))} />
            <Toggle label="Enable AI Job Recommendations" checked={ai.recommend} onChange={(v) => setAi((a) => ({ ...a, recommend: v }))} />
            <Toggle label="Receive Resume Improvement Suggestions" checked={ai.improve} onChange={(v) => setAi((a) => ({ ...a, improve: v }))} />
            <SaveBtn onClick={() => save("Resume preferences saved")} />
          </Panel>
        )}

        {section === "jobs" && (
          <Panel title="Job Preferences">
            <Field label="Preferred job title"><input value={jobs.title} onChange={(e) => setJobs((j) => ({ ...j, title: e.target.value }))} className={inputCls} /></Field>
            <Field label="Preferred industries"><input value={jobs.industries} onChange={(e) => setJobs((j) => ({ ...j, industries: e.target.value }))} className={inputCls} /></Field>
            <Field label="Preferred locations"><input value={jobs.locations} onChange={(e) => setJobs((j) => ({ ...j, locations: e.target.value }))} className={inputCls} /></Field>
            <Field label="Work mode">
              <div className="flex gap-2">
                {["Remote", "Hybrid", "On-site"].map((m) => (
                  <button key={m} onClick={() => setJobs((j) => ({ ...j, mode: m }))} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${jobs.mode === m ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}>{m}</button>
                ))}
              </div>
            </Field>
            <Field label="Employment type">
              <div className="grid grid-cols-2 gap-2">
                <Toggle inline label="Full-time" checked={jobs.types.full} onChange={(v) => setJobs((j) => ({ ...j, types: { ...j.types, full: v } }))} />
                <Toggle inline label="Part-time" checked={jobs.types.part} onChange={(v) => setJobs((j) => ({ ...j, types: { ...j.types, part: v } }))} />
                <Toggle inline label="Internship" checked={jobs.types.intern} onChange={(v) => setJobs((j) => ({ ...j, types: { ...j.types, intern: v } }))} />
                <Toggle inline label="Contract" checked={jobs.types.contract} onChange={(v) => setJobs((j) => ({ ...j, types: { ...j.types, contract: v } }))} />
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Salary min (USD)"><input type="number" value={jobs.salaryMin} onChange={(e) => setJobs((j) => ({ ...j, salaryMin: +e.target.value }))} className={inputCls} /></Field>
              <Field label="Salary max (USD)"><input type="number" value={jobs.salaryMax} onChange={(e) => setJobs((j) => ({ ...j, salaryMax: +e.target.value }))} className={inputCls} /></Field>
            </div>
            <Field label="Years of experience"><input type="number" value={jobs.years} onChange={(e) => setJobs((j) => ({ ...j, years: +e.target.value }))} className={inputCls} /></Field>
            <Toggle label="Willing to relocate" checked={jobs.relocate} onChange={(v) => setJobs((j) => ({ ...j, relocate: v }))} />
            <SaveBtn onClick={() => save("Job preferences saved")} />
          </Panel>
        )}

        {section === "notif" && (
          <Panel title="Notification Settings">
            <p className="text-xs font-semibold text-slate-500 uppercase">Notify me about</p>
            <Toggle label="New job recommendations" checked={notif.channels.recs} onChange={(v) => setNotif((n) => ({ ...n, channels: { ...n.channels, recs: v } }))} />
            <Toggle label="Recruiter messages" checked={notif.channels.msgs} onChange={(v) => setNotif((n) => ({ ...n, channels: { ...n.channels, msgs: v } }))} />
            <Toggle label="Interview invitations" checked={notif.channels.invites} onChange={(v) => setNotif((n) => ({ ...n, channels: { ...n.channels, invites: v } }))} />
            <Toggle label="Application status updates" checked={notif.channels.status} onChange={(v) => setNotif((n) => ({ ...n, channels: { ...n.channels, status: v } }))} />
            <Toggle label="Verification alerts" checked={notif.channels.verif} onChange={(v) => setNotif((n) => ({ ...n, channels: { ...n.channels, verif: v } }))} />
            <Toggle label="AI Resume Feedback" checked={notif.channels.ai} onChange={(v) => setNotif((n) => ({ ...n, channels: { ...n.channels, ai: v } }))} />
            <Toggle label="Weekly job digest" checked={notif.channels.digest} onChange={(v) => setNotif((n) => ({ ...n, channels: { ...n.channels, digest: v } }))} />
            <p className="text-xs font-semibold text-slate-500 uppercase pt-2">Delivery methods</p>
            <Toggle label="Email" checked={notif.delivery.email} onChange={(v) => setNotif((n) => ({ ...n, delivery: { ...n.delivery, email: v } }))} />
            <Toggle label="SMS (optional)" checked={notif.delivery.sms} onChange={(v) => setNotif((n) => ({ ...n, delivery: { ...n.delivery, sms: v } }))} />
            <Toggle label="Push notifications" checked={notif.delivery.push} onChange={(v) => setNotif((n) => ({ ...n, delivery: { ...n.delivery, push: v } }))} />
            <SaveBtn onClick={() => save("Notification preferences saved")} />
          </Panel>
        )}

        {section === "region" && (
          <Panel title="Language & Region">
            <Field label="Application language">
              <select value={region.language} onChange={(e) => setRegion((r) => ({ ...r, language: e.target.value }))} className={inputCls}>
                {["English", "Français", "العربية", "Español"].map((l) => <option key={l}>{l}</option>)}
              </select>
            </Field>
            <Field label="Country">
              <select value={region.country} onChange={(e) => setRegion((r) => ({ ...r, country: e.target.value }))} className={inputCls}>
                {["Tunisia", "France", "Côte d'Ivoire", "Morocco", "United States", "United Kingdom"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Time zone">
              <select value={region.tz} onChange={(e) => setRegion((r) => ({ ...r, tz: e.target.value }))} className={inputCls}>
                {["Africa/Tunis", "Europe/Paris", "Africa/Abidjan", "America/New_York"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Date format">
              <select value={region.dateFormat} onChange={(e) => setRegion((r) => ({ ...r, dateFormat: e.target.value }))} className={inputCls}>
                {["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"].map((d) => <option key={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Preferred currency">
              <select value={region.currency} onChange={(e) => setRegion((r) => ({ ...r, currency: e.target.value }))} className={inputCls}>
                {["USD", "EUR", "TND", "GBP", "XOF"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <SaveBtn onClick={() => save("Regional preferences saved")} />
          </Panel>
        )}

        {section === "security" && (
          <Panel title="Security">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Login history</p>
              <ul className="text-xs space-y-2">
                <li className="flex justify-between border-b border-slate-100 pb-2"><span>Chrome · Tunis, TN</span><span className="text-slate-400">Today, 09:12</span></li>
                <li className="flex justify-between border-b border-slate-100 pb-2"><span>Safari · iPhone</span><span className="text-slate-400">Yesterday, 20:41</span></li>
                <li className="flex justify-between"><span>Firefox · Tunis, TN</span><span className="text-slate-400">May 09, 2026</span></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Active sessions</p>
              <ul className="text-xs space-y-2">
                <li className="flex justify-between items-center"><span>MacBook Pro · Chrome</span><span className="text-emerald-600 text-[10px] font-medium">This device</span></li>
                <li className="flex justify-between items-center"><span>iPhone 15 · Safari</span><button onClick={() => showToast("Session revoked")} className="text-red-500 text-[11px]">Revoke</button></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Trusted devices</p>
              <p className="text-xs text-slate-500">2 trusted devices</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button onClick={() => showToast("Logged out from all other devices")} className="text-xs bg-slate-900 text-white px-3 py-2 rounded-lg">Logout from all devices</button>
              <button onClick={() => showToast("Password reset email sent")} className="text-xs bg-blue-600 text-white px-3 py-2 rounded-lg">Change password</button>
            </div>
            <Toggle label="Enable biometric login (mobile)" checked={false} onChange={(v) => showToast(v ? "Biometric login enabled" : "Biometric login disabled")} />
          </Panel>
        )}

        {section === "docs" && (
          <Panel title="Documents">
            {[
              { name: "CVs", count: 3 },
              { name: "Cover letters", count: 2 },
              { name: "Portfolio", count: 1 },
              { name: "Certificates", count: 4 },
              { name: "Diplomas", count: 2 },
              { name: "Recommendation letters", count: 1 },
            ].map((d) => (
              <div key={d.name} className="flex items-center justify-between border border-slate-100 rounded-xl px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-slate-800">{d.name}</p>
                  <p className="text-[11px] text-slate-400">{d.count} file{d.count === 1 ? "" : "s"}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => showToast(`${d.name} — manage view opened`)} className="text-xs text-blue-600 font-medium">Manage</button>
                  <button onClick={() => showToast(`Uploading new ${d.name.toLowerCase()}`)} className="text-xs bg-blue-600 text-white px-2.5 py-1 rounded-md">Upload</button>
                </div>
              </div>
            ))}
          </Panel>
        )}

        {section === "insights" && (
          <Panel title="AI Insights">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Resume Quality Score", value: 92 },
                { label: "Career Growth Index", value: 84 },
                { label: "Learning Potential", value: 91 },
                { label: "Resume Confidence", value: 96 },
                { label: "Profile Completion", value: 88 },
              ].map((s) => (
                <div key={s.label} className="border border-slate-100 rounded-xl p-3 flex items-center gap-3">
                  <ScoreRing value={s.value} size={52} />
                  <div>
                    <p className="text-[11px] text-slate-400">{s.label}</p>
                    <p className="text-sm font-semibold text-slate-800">{s.value}%</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button onClick={() => showToast("Opening resume improvement suggestions")} className="text-xs bg-blue-600 text-white px-3 py-2 rounded-lg">Improve Resume</button>
              <button onClick={() => showToast("Recalculating AI score...")} className="text-xs bg-slate-900 text-white px-3 py-2 rounded-lg">Recalculate AI Score</button>
              <button onClick={() => showToast("Loading AI feedback")} className="text-xs border border-slate-200 text-slate-700 px-3 py-2 rounded-lg">View AI Feedback</button>
            </div>
          </Panel>
        )}

        {section === "apps" && (
          <Panel title="Application Preferences">
            <Toggle label="Auto-fill applications" checked={appPrefs.autofill} onChange={(v) => setAppPrefs((a) => ({ ...a, autofill: v }))} />
            <Toggle label="Save draft applications" checked={appPrefs.drafts} onChange={(v) => setAppPrefs((a) => ({ ...a, drafts: v }))} />
            <Toggle label="One-click apply" checked={appPrefs.oneClick} onChange={(v) => setAppPrefs((a) => ({ ...a, oneClick: v }))} />
            <Toggle label="Require confirmation before applying" checked={appPrefs.confirm} onChange={(v) => setAppPrefs((a) => ({ ...a, confirm: v }))} />
            <Toggle label="Auto-attach default CV" checked={appPrefs.autoAttach} onChange={(v) => setAppPrefs((a) => ({ ...a, autoAttach: v }))} />
            <SaveBtn onClick={() => save("Application preferences saved")} />
          </Panel>
        )}

        {section === "connect" && (
          <Panel title="Connected Accounts">
            {[
              { key: "linkedin", label: "LinkedIn" },
              { key: "github", label: "GitHub" },
              { key: "portfolio", label: "Portfolio Website" },
              { key: "behance", label: "Behance" },
              { key: "dribbble", label: "Dribbble" },
              { key: "google", label: "Google Account" },
            ].map((c) => (
              <div key={c.key} className="flex items-center justify-between border border-slate-100 rounded-xl px-3.5 py-2.5">
                <span className="text-sm text-slate-700">{c.label}</span>
                <button
                  onClick={() => { setConnected((s) => ({ ...s, [c.key]: !s[c.key] })); showToast(`${c.label} ${connected[c.key] ? "disconnected" : "connected"}`); }}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg ${connected[c.key] ? "bg-emerald-50 text-emerald-600" : "bg-blue-600 text-white"}`}
                >
                  {connected[c.key] ? "Connected" : "Connect"}
                </button>
              </div>
            ))}
          </Panel>
        )}

        {section === "access" && (
          <Panel title="Accessibility">
            <Field label="Theme">
              <div className="flex gap-2">
                {["Light", "Dark"].map((t) => (
                  <button key={t} onClick={() => { setTheme(t); setAccess((a) => ({ ...a, theme: t })); showToast(`${t} mode applied`); }} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${theme === t ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}>{t}</button>
                ))}
              </div>
            </Field>
            <Field label={`Font size (${uiFontSize}px)`}>
              <input type="range" min={12} max={20} value={uiFontSize} onChange={(e) => { const v = +e.target.value; setUiFontSize(v); setAccess((a) => ({ ...a, fontSize: v })); }} className="w-full accent-blue-600" />
            </Field>
            <Toggle label="High contrast mode" checked={access.contrast} onChange={(v) => setAccess((a) => ({ ...a, contrast: v }))} />
            <Toggle label="Reduce animations" checked={access.reduceMotion} onChange={(v) => setAccess((a) => ({ ...a, reduceMotion: v }))} />
            <SaveBtn onClick={() => save("Accessibility preferences saved")} />
          </Panel>
        )}

        {section === "support" && (
          <Panel title="Support">
            {[
              "Help Center", "FAQ", "Contact Support", "Report a Problem", "Send Feedback",
            ].map((s) => (
              <button
                key={s}
                onClick={() => showToast(`${s} opened`)}
                className="w-full flex items-center justify-between border border-slate-100 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
              >
                <span>{s}</span>
                <ArrowRight size={14} className="text-slate-400" />
              </button>
            ))}
          </Panel>
        )}
      </div>
    </div>
  );
}

const inputCls = "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/40";

function Panel({ title, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
      <h2 className="font-bold text-slate-900">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-500 block mb-1">{label}</label>
      {children}
    </div>
  );
}

function Toggle({ label, checked, onChange, inline = false }) {
  return (
    <label className={`flex items-center justify-between gap-3 ${inline ? "border border-slate-100 rounded-lg px-2.5 py-1.5" : "border border-slate-100 rounded-xl px-3.5 py-2.5"} cursor-pointer`}>
      <span className="text-sm text-slate-700">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`w-9 h-5 rounded-full relative transition-colors shrink-0 ${checked ? "bg-blue-600" : "bg-slate-200"}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-4" : ""}`} />
      </button>
    </label>
  );
}

function SaveBtn({ onClick }) {
  return (
    <button onClick={onClick} className="bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl">
      Save Changes
    </button>
  );
}

