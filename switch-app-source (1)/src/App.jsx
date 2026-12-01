import React, { useState, useEffect, useRef } from "react";
import {
  Home, Calendar, Users, MessageCircle, BookOpen, ChevronRight,
  Bell, Gift, ArrowLeft, Heart, MessageSquare, Link2, BarChart2, Check, Camera, User, GraduationCap
} from "lucide-react";

const INK = "#F5F4F0";
const PAPER = "#0B0B0D";
const SURFACE = "#1A1A1E";
const EMBER = "#FFFFFF";
const EMBER_TEXT = "#0B0B0D";
const CORAL = "#FF6B57";
const ATTEND_GREEN = "#4ADE80";
const ATTEND_YELLOW = "#FBBF24";
const MUTED = "#8A8D9A";

const TEAMS = [
  { id: "leadership", label: "Leadership Team" },
  { id: "small-group-guys", label: "Boys Small Group Leader" },
  { id: "small-group-girls", label: "Girls Small Group Leader" },
  { id: "host", label: "Host Team" },
  { id: "ops", label: "Ops Team" },
  { id: "cover2", label: "Cover 2" },
  { id: "tech", label: "Tech Team" },
];
const LEADERSHIP_ROLES = ["Coach", "Community Lead", "Pastor"];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const GRADES = ["6th Grade","7th Grade","8th Grade","9th Grade","10th Grade","11th Grade","12th Grade"];
const SERVING_YEARS = Array.from({ length: 20 }, (_, i) => 2026 - i);

const STUDENT_GENDERS = [
  { id: "guys", label: "Boys", teamId: "small-group-guys" },
  { id: "girls", label: "Girls", teamId: "small-group-girls" },
];
const STUDENT_GROUPS = STUDENT_GENDERS.flatMap((g) =>
  GRADES.map((grade) => ({
    id: `${g.id}-${grade.toLowerCase().replace(" ", "-")}`,
    genderId: g.id, genderLabel: g.label, teamId: g.teamId, grade,
    label: `${g.label} — ${grade}`,
  }))
);
const SEED_STUDENTS = [];
const SEED_SMALL_GROUPS = [];

const SCHEDULE = [
  { date: "Sep 23", title: "No Switch IRL — Family Reunion", time: "—", note: "No in-person Switch this week (Family Reunion). Intern Orientation Sept 29." },
  { date: "Sep 30", title: "Switch — SwitchFest: Silent Disco", time: "6:30–8:00pm", note: "Video · Leaders huddle 6:20pm" },
  { date: "Oct 7", title: "Switch — regular night", time: "6:30–8:00pm", note: "Series: Gospel Shaped Relationships (Acts) · Live Speak · Leaders huddle 6:20pm" },
  { date: "Oct 14", title: "Switch — Worship Night", time: "6:30–8:00pm", note: "Series: Gospel Shaped Relationships (Acts) · Combined Switch night · Video · Leaders huddle 6:20pm" },
  { date: "Oct 21", title: "Switch — regular night", time: "6:30–8:00pm", note: "Series: Gospel Shaped Relationships (Acts) · Video · Leaders huddle 6:20pm · GIE Oct 26" },
  { date: "Oct 28", title: "Switch — Small Group Theme Night", time: "6:30–8:00pm", note: "Dress up like a celebrity / tribe war · Video · Leaders huddle 6:20pm · Fall Fest Oct 31–Nov 1" },
  { date: "Nov 4", title: "Switch — regular night", time: "6:30–8:00pm", note: "Series: The Priorities of Heaven (Epistle) · Live Speak · Leaders huddle 6:20pm · Q4 Baptism Nov 7–9" },
  { date: "Nov 11", title: "Switch — regular night", time: "6:30–8:00pm", note: "Series: The Priorities of Heaven (Epistle) · Video · Leaders huddle 6:20pm" },
  { date: "Nov 18", title: "Switch — SwitchGiving", time: "6:30–8:00pm", note: "Series: The Priorities of Heaven (Epistle) · Video · Leaders huddle 6:20pm · Thanksgiving Break Nov 25–27" },
  { date: "Nov 25", title: "No Switch IRL — Thanksgiving Week", time: "—", note: "No in-person Switch this week. Inside Out Nov 30–Dec 1." },
  { date: "Dec 2", title: "Switch — regular night", time: "6:30–8:00pm", note: "Series: Final Phase (Revelation) · Live Speak · Leaders huddle 6:20pm · GIE Dec 7" },
  { date: "Dec 9", title: "Switch — regular night", time: "6:30–8:00pm", note: "Series: Final Phase (Revelation) · Video · Leaders huddle 6:20pm" },
  { date: "Dec 16", title: "Switch — The Switchies Awards", time: "6:30–8:00pm", note: "Series: Final Phase (Revelation) · Combined Switch night · Video · Leaders huddle 6:20pm" },
];

const LEADERSHIP_TEAM = [];

const SWITCH_TEAM = [];

const POSTS = [];

const PRAYER_REQUESTS = [];

const CELEBRATIONS = [];

const RESOURCES_ESSENTIAL = ["Leader handbook", "Background check portal", "Emergency procedures"];
const RESOURCES_LINKS = [
  { label: "The Switch Leader Podcast", url: "https://switchleader.podbean.com/" },
  { label: "How to Understand the Bible", url: "https://finds.life.church/can-actually-understand-bible/" },
  { label: "Culture Translator", url: "https://axis.org/the-culture-translator/" },
  { label: "Axis Parent Guides", url: "https://axis.org/parent-guides/" },
  { label: "Parenting Tools", url: "https://www.life.church/parentingtools/" },
  { label: "Craig Groeschel Leadership Podcast", url: "https://www.life.church/leadershippodcast/" },
  { label: "Stay Here Training", url: "https://www.stayherenetwork.com/" },
  { label: "The Bible Project", url: "https://bibleproject.com/" },
];

const TEEN_FAQS = [
  {
    q: "How do I know God is real?",
    a: "Faith isn't blind — Romans 1:20 points to creation itself as evidence, and Psalm 34:8 invites us to 'taste and see' God's goodness for ourselves. Faith tends to grow through experience, community, and time in Scripture, not from having every question answered first.",
  },
  {
    q: "Why does God let bad things happen?",
    a: "God doesn't promise a pain-free life, but He promises to be close in it (Psalm 34:18) and to work good even through hard things (Romans 8:28). A lot of suffering traces back to a broken world and human choices, not God wanting us to hurt — and Jesus himself wept with people in their grief (John 11:35).",
  },
  {
    q: "Is it wrong to doubt my faith?",
    a: "No — doubt shows up in every honest faith journey. Even John the Baptist, who baptized Jesus, sent someone to ask, 'Are you really the one?' (Matthew 11:2-3). God can handle our questions; bring them to Him and to a trusted leader instead of hiding them.",
  },
  {
    q: "Can I actually trust the Bible?",
    a: "It was written by dozens of authors across roughly 1,500 years, yet tells one consistent story, and its manuscripts are more numerous and better preserved than almost any other ancient text. More than that, 2 Timothy 3:16 says Scripture is 'God-breathed' — not just a history book, but something God speaks through.",
  },
  {
    q: "What happens when I die?",
    a: "For anyone who trusts in Jesus, death isn't the end. He promises eternal life with Him (John 11:25-26), and Paul describes being away from the body as being at home with the Lord (2 Corinthians 5:8).",
  },
  {
    q: "Why do I need church if I can just believe on my own?",
    a: "Faith was never meant to be a solo thing. Hebrews 10:25 tells us not to give up meeting together, and the earliest believers devoted themselves to real community (Acts 2:42). We're built to encourage and be encouraged — church is where a lot of that happens.",
  },
  {
    q: "What about other religions — are they wrong?",
    a: "Jesus made a direct claim: 'I am the way, the truth, and the life; no one comes to the Father except through me' (John 14:6). That's worth wrestling with honestly — but it also means Christianity isn't about being 'better' than anyone else, it's about a relationship only Jesus offers.",
  },
  {
    q: "Why can't I do what my friends are doing?",
    a: "God's boundaries aren't there to make life boring — they're there to protect us (1 Corinthians 6:19-20, Proverbs 4:23). Following Jesus sometimes means looking different from the crowd, but that's for our good, not a punishment.",
  },
  {
    q: "How do I know God forgives me?",
    a: "1 John 1:9 says if we confess our sins, God is faithful and just to forgive us and cleanse us. It's a promise, not a feeling — His forgiveness doesn't depend on how guilty we still feel afterward.",
  },
  {
    q: "Why didn't God answer my prayer?",
    a: "Sometimes the answer is 'not yet' or 'not that way.' Even Jesus asked God to take away His suffering and was instead given strength to endure it (Matthew 26:39). God hears every prayer (1 John 5:14-15), even when the answer isn't what we hoped for.",
  },
  {
    q: "Does God still love me if I mess up?",
    a: "Nothing can separate us from God's love (Romans 8:38-39) — not even our own failures. Romans 5:8 says Christ died for us while we were still sinners, meaning His love was never a reward for good behavior. It came first.",
  },
  {
    q: "How do I find my purpose?",
    a: "Ephesians 2:10 says we're God's handiwork, created to do good works He planned in advance. Purpose starts with knowing whose you are before it's about what you do — a good next step is simply asking God to show you your gifts and calling.",
  },
];

const API_BASE = "/api/data";

async function apiGet(key) {
  try {
    const res = await fetch(`${API_BASE}?key=${key}`);
    if (!res.ok) return undefined;
    return await res.json();
  } catch (e) {
    return undefined;
  }
}

// True only if the value has real data in it. Used to stop an empty/not-yet-synced
// server response from wiping out real data already sitting on this device.
function hasContent(v) {
  if (!v) return false;
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === "object") {
    return Object.values(v).some((x) => (Array.isArray(x) ? x.length > 0 : !!x));
  }
  return true;
}

async function apiSet(key, value) {
  try {
    await fetch(`${API_BASE}?key=${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value),
    });
  } catch (e) {
    // offline, or the shared backend isn't deployed yet — local copy is still saved
  }
}

function parseScheduleDate(dateStr, year) {
  const [monAbbr, dayStr] = dateStr.split(" ");
  const monthIndex = MONTHS.indexOf(monAbbr);
  const day = parseInt(dayStr, 10);
  if (monthIndex === -1 || isNaN(day)) return null;
  return new Date(year, monthIndex, day);
}

function relativeTime(timestamp) {
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}

// Prefers a real stored timestamp so the label actually counts up over time.
// Falls back to the old frozen label for anything created before this fix.
function displayTime(entry) {
  return entry.createdAt ? relativeTime(entry.createdAt) : entry.time;
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function daysSinceLastAttended(student) {
  if (!student.attendance || student.attendance.length === 0) return Infinity;
  const todayMidnight = new Date();
  todayMidnight.setHours(0, 0, 0, 0);
  const lastTime = Math.max(...student.attendance.map((d) => new Date(d + "T00:00:00").getTime()));
  return Math.floor((todayMidnight.getTime() - lastTime) / 86400000);
}

function attendanceColor(days) {
  if (days <= 14) return ATTEND_GREEN;
  if (days <= 34) return ATTEND_YELLOW;
  return CORAL;
}

function attendanceLabel(days) {
  if (days === Infinity) return "Never attended";
  if (days === 0) return "Attended today";
  if (days === 1) return "Attended yesterday";
  return `Last attended ${days} days ago`;
}

function Logo() {
  return (
    <div style={{ textAlign: "center", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
      <svg viewBox="0 0 300 300" width="44" height="44">
        <circle cx="150" cy="150" r="136" fill="none" stroke={INK} strokeWidth="18.5" />
        <path d="M98.8,114.1 L169.6,114.1 L179.1,111.8 L188.2,106.5 L196.2,97.3 L200.4,87.4 L201.2,76.8 L128.9,76.8 L121.3,78.7 L111.0,84.8 L103.4,93.9 L99.2,104.9 Z" fill={INK} />
        <path d="M98.8,131.6 L99.2,140.3 L103.8,152.1 L111.4,160.8 L120.1,166.2 L128.1,168.4 L201.2,168.4 L200.8,159.7 L196.2,147.9 L188.6,139.2 L179.9,133.8 L171.9,131.6 Z" fill={INK} />
        <path d="M98.8,223.2 L171.1,223.2 L178.7,221.3 L189.0,215.2 L196.6,206.1 L200.4,196.6 L201.2,185.9 L130.4,185.9 L120.9,188.2 L109.5,195.4 L103.8,202.7 L99.6,212.6 Z" fill={INK} />
      </svg>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 30, fontWeight: 700, color: INK }}>Switch</div>
    </div>
  );
}

function Screen({ children }) {
  return (
    <div style={{
      width: 380, maxWidth: "100%", margin: "0 auto", background: PAPER,
      borderRadius: 28, overflow: "hidden", fontFamily: "'Inter', system-ui, sans-serif",
      boxShadow: "0 1px 0 rgba(0,0,0,0.06)", border: `1px solid ${INK}14`,
      minHeight: 700, display: "flex", flexDirection: "column", position: "relative",
    }}>
      {children}
    </div>
  );
}

function Header({ title, onBack, action }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "18px 20px 14px", background: PAPER, color: INK, borderBottom: `1px solid ${INK}14`,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {onBack && (
          <button onClick={onBack} aria-label="Back" style={{
            background: "none", border: "none", color: INK, cursor: "pointer",
            padding: 4, display: "flex",
          }}><ArrowLeft size={20} /></button>
        )}
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 600 }}>{title}</span>
      </div>
      {action}
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: "100%", padding: "14px 0", borderRadius: 14, border: "none",
      background: disabled ? `${INK}1f` : EMBER, color: disabled ? MUTED : EMBER_TEXT, fontWeight: 600,
      fontSize: 16, cursor: disabled ? "default" : "pointer", fontFamily: "inherit",
    }}>{children}</button>
  );
}

function TextField({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label style={{ display: "block", marginBottom: 18 }}>
      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: MUTED, marginBottom: 6 }}>{label}</div>
      <input
        type={type} value={value} placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: 14,
          border: "none", fontSize: 16, fontFamily: "inherit", background: SURFACE, color: INK,
        }}
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options, placeholder }) {
  return (
    <label style={{ display: "block", marginBottom: 18 }}>
      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: MUTED, marginBottom: 6 }}>{label}</div>
      <select value={value} onChange={(e) => onChange(e.target.value)} style={{
        width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: 14,
        border: "none", fontSize: 16, fontFamily: "inherit", background: SURFACE, color: value ? INK : MUTED,
      }}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </label>
  );
}

function Card({ children, style }) {
  return (
    <div style={{
      background: SURFACE, borderRadius: 16, padding: "16px 18px", marginBottom: 14,
      border: `1px solid ${INK}14`, ...style,
    }}>{children}</div>
  );
}

function compressPhoto(file, onDone) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new window.Image();
    img.onload = () => {
      const maxDim = 220;
      let { width, height } = img;
      if (width > height && width > maxDim) { height = Math.round(height * (maxDim / width)); width = maxDim; }
      else if (height >= width && height > maxDim) { width = Math.round(width * (maxDim / height)); height = maxDim; }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      onDone(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function PhotoUpload({ photo, onChange }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
      <label style={{ position: "relative", cursor: "pointer", display: "block" }}>
        <div style={{
          width: 88, height: 88, borderRadius: 44, background: SURFACE, overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${INK}22`,
        }}>
          {photo
            ? <img src={photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <User size={36} color={MUTED} />}
        </div>
        <div style={{
          position: "absolute", bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14,
          background: EMBER, display: "flex", alignItems: "center", justifyContent: "center",
          border: `2px solid ${PAPER}`,
        }}>
          <Camera size={14} color={EMBER_TEXT} />
        </div>
        <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => {
          const file = e.target.files[0];
          if (!file) return;
          compressPhoto(file, onChange);
          e.target.value = "";
        }} />
      </label>
    </div>
  );
}

export default function SwitchLeaderApp() {
  const [screen, setScreen] = useState("welcome");
  const [tab, setTab] = useState("home");
  const [form, setForm] = useState({
    name: "", phone: "", photo: "", team: null, grade: "", leadershipRole: "", smallGroupName: "", month: "", day: "", started: "", startedMonth: "", startedYear: "", startedUnsure: false,
    drink: "", coffee: "", snack: "", notifications: null,
  });
  const [error, setError] = useState("");
  const [teamDetail, setTeamDetail] = useState(null);
  const [expandedPerson, setExpandedPerson] = useState(null);
  const [draft, setDraft] = useState("");
  const [posts, setPosts] = useState(POSTS);
  const [openReplyIndex, setOpenReplyIndex] = useState(null);
  const [replyDraft, setReplyDraft] = useState("");
  const [chatSubTab, setChatSubTab] = useState("updates");
  const [prayerDraft, setPrayerDraft] = useState("");
  const [prayerAnon, setPrayerAnon] = useState(false);
  const [prayerRequests, setPrayerRequests] = useState(PRAYER_REQUESTS);
  const [celebrationDraft, setCelebrationDraft] = useState("");
  const [celebrations, setCelebrations] = useState(CELEBRATIONS);
  const [smallGroups, setSmallGroups] = useState(SEED_SMALL_GROUPS);
  const [schedule, setSchedule] = useState(SCHEDULE);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLogin, setAdminLogin] = useState(false);
  const [adminCode, setAdminCode] = useState("");
  const [adminError, setAdminError] = useState("");
  const [showAddHome, setShowAddHome] = useState(false);
  const [viewingImage, setViewingImage] = useState(null);
  const [eventDetail, setEventDetail] = useState(null);
  const [editingEvent, setEditingEvent] = useState(false);
  const [addingEvent, setAddingEvent] = useState(false);
  const [confirmDeleteEvent, setConfirmDeleteEvent] = useState(false);
  const [eventDraft, setEventDraft] = useState({ title: "", date: "", time: "", note: "" });
  const [eventGuides, setEventGuides] = useState({});
  const [announcements, setAnnouncements] = useState([
    { body: "Welcome to the new Switch Leader app! Check here for anything urgent leadership needs you to know.", time: "1d ago" },
  ]);
  const [announcementDraft, setAnnouncementDraft] = useState("");
  const [resourcesSubTab, setResourcesSubTab] = useState("links");
  const [openFaq, setOpenFaq] = useState(null);
  const [confirmRemove, setConfirmRemove] = useState(null);
  const [students, setStudents] = useState(SEED_STUDENTS);
  const [studentGroupDetail, setStudentGroupDetail] = useState(null);
  const [expandedStudent, setExpandedStudent] = useState(null);
  const [addingStudent, setAddingStudent] = useState(false);
  const [studentDraft, setStudentDraft] = useState({ name: "", studentPhone: "", parentName: "", parentPhone: "" });
  const [confirmRemoveStudent, setConfirmRemoveStudent] = useState(null);
  const [takingAttendance, setTakingAttendance] = useState(false);
  const [attendanceDraft, setAttendanceDraft] = useState({});
  const [selectedSmallGroupId, setSelectedSmallGroupId] = useState(null);
  const [combiningGroups, setCombiningGroups] = useState(false);
  const [combineSelection, setCombineSelection] = useState([]);
  const [showCombineNameStep, setShowCombineNameStep] = useState(false);
  const [combineName, setCombineName] = useState("");
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [showImportLeaders, setShowImportLeaders] = useState(false);
  const [importLeadersText, setImportLeadersText] = useState(
    "Casey Holloway, 9188640250, Leadership Team\n" +
    "Jared Walker, 5022912538, Leadership Team\n" +
    "Brittney Smith, 9186362062, Leadership Team\n" +
    "Miranda McDonald, 7023761854, Leadership Team\n" +
    "Jared Heck, 3174305415, Leadership Team\n" +
    "Laura Ortiz, 7167254049, Leadership Team\n" +
    "Tina Robins, 9186984847, Host Team\n" +
    "Tammy Shepherd, 9187402988, Host Team\n" +
    "Natalie King, 9188129322, Host Team\n" +
    "Jennifer Cox, 9187240721, Host Team\n" +
    "Emily Richwine, 9188055933, Host Team\n" +
    "Carisa Champion-Eiler, 7275106593, Host Team\n" +
    "Alex Bisignani, 2057890789, Host Team\n" +
    "Valerie White, 9182828624, Host Team\n" +
    "Deb Ashley, 3033041289, Host Team\n" +
    "Alexis Galbraith, 9183194959, Ops Team\n" +
    "Courtney Taylor, 9186913978, Ops Team\n" +
    "Michelle Akers, 4052693316, Ops Team\n" +
    "Michelle King, 9182327982, Ops Team\n" +
    "Robert Hert, 9185196886, Ops Team\n" +
    "Mike Haskins, 9188829430, Boys Small Group Leader, 6th Grade\n" +
    "Cannon Marth, 9183575433, Boys Small Group Leader, 6th Grade\n" +
    "Josh Burrus, 9185503155, Boys Small Group Leader, 7th Grade\n" +
    "Tyler Hosier, 4056974054, Boys Small Group Leader, 7th Grade\n" +
    "Trey Powell, 5804023175, Boys Small Group Leader, 7th Grade\n" +
    "Michael Robles, 9188051967, Boys Small Group Leader, 7th Grade\n" +
    "Kayden Depew, 3378880398, Boys Small Group Leader, 7th Grade\n" +
    "Logan Bridgeman, 5398326619, Boys Small Group Leader, 7th Grade\n" +
    "Karl Stone, 5392387799, Boys Small Group Leader, 8th Grade\n" +
    "Beau Ortiz, 9186373125, Boys Small Group Leader, 8th Grade\n" +
    "Gracie Salyers, 9186008776, Girls Small Group Leader, 6th Grade\n" +
    "Madison Stokes, 6198797477, Girls Small Group Leader, 6th Grade\n" +
    "Emma Franco, 9187706144, Girls Small Group Leader, 7th Grade\n" +
    "Kate Woodhouse, 9132584449, Girls Small Group Leader, 7th Grade\n" +
    "Christy North, 9183696171, Girls Small Group Leader, 7th Grade\n" +
    "Molly Hardaway, 4052499608, Girls Small Group Leader, 7th Grade\n" +
    "Michelle Hudson, 9189957696, Girls Small Group Leader, 8th Grade\n" +
    "Rayln Scarbrough, 9189518884, Girls Small Group Leader, 9th Grade\n" +
    "Bethanie Tyson, 9187100134, Girls Small Group Leader, 9th Grade\n" +
    "Addy Gleckler, 4029835050, Girls Small Group Leader, 7th Grade\n" +
    "Abby Deslatte, 8329220457, Girls Small Group Leader, 9th Grade\n" +
    "Lisa Manns, 9183828126, Girls Small Group Leader, 8th Grade\n" +
    "Julian Tyson, 9187798841, Boys Small Group Leader, 9th Grade\n" +
    "Todd Humphrey, 9188104492, Boys Small Group Leader, 9th Grade\n" +
    "Maurice McMullen, 9189048999, Boys Small Group Leader, 9th Grade\n" +
    "Noah Jones, 9186457341, Boys Small Group Leader, 11th Grade\n" +
    "Craig Cook, 9182315635, Boys Small Group Leader, 11th Grade\n" +
    "Billy Duncan, 9186947929, Boys Small Group Leader, 12th Grade\n" +
    "Kaitlin Westhoff, 9187041505, Girls Small Group Leader, 10th Grade\n" +
    "Elizabeth Dilldine, 9186716270, Girls Small Group Leader, 10th Grade\n" +
    "Kelsie Norvell, 9183971919, Girls Small Group Leader, 11th Grade\n" +
    "Abbie Owens, 5016729830, Girls Small Group Leader, 12th Grade\n" +
    "Maggie Schoeling, 8173070994, Girls Small Group Leader, 12th Grade\n" +
    "Mads Bisignani, 5712717445, Girls Small Group Leader, 12th Grade"
  );
  const [importResult, setImportResult] = useState(null);
  const [checkedStorage, setCheckedStorage] = useState(false);
  // Set right before applying a server-fetched update, so the matching save effect
  // knows to just cache it locally instead of re-broadcasting it back to the server.
  const skipRosterSync = useRef(false);
  const skipStudentsSync = useRef(false);
  const skipPostsSync = useRef(false);
  const skipPrayerSync = useRef(false);
  const skipCelebrationsSync = useRef(false);
  const skipSmallGroupsSync = useRef(false);
  const skipEventGuidesSync = useRef(false);
  const skipScheduleSync = useRef(false);
  // Tracks when this device last pushed its own change for each dataset, so a
  // background check-in that happens right after can be ignored if it looks
  // like it might be a split-second-stale copy of the shared storage.
  const rosterWrittenAt = useRef(0);
  const studentsWrittenAt = useRef(0);
  const postsWrittenAt = useRef(0);
  const prayerWrittenAt = useRef(0);
  const celebrationsWrittenAt = useRef(0);
  const announcementsWrittenAt = useRef(0);
  const smallGroupsWrittenAt = useRef(0);
  const eventGuidesWrittenAt = useRef(0);
  const scheduleWrittenAt = useRef(0);
  const RECENT_WRITE_GUARD_MS = 30000;
  const skipAnnouncementsSync = useRef(false);
  const [roster, setRoster] = useState({
    leadership: [...LEADERSHIP_TEAM],
    switch: [...SWITCH_TEAM],
  });

  function teamLabel(teamId) {
    const found = TEAMS.find((t) => t.id === teamId);
    return found ? found.label : "Switch Team";
  }

  function upsert(list, entry) {
    const idx = list.findIndex((p) => p.phone && entry.phone && p.phone === entry.phone);
    if (idx >= 0) {
      const copy = [...list];
      copy[idx] = { ...copy[idx], ...entry };
      return copy;
    }
    return [...list, entry];
  }

  function parseImportLine(line) {
    const [name, phoneRaw, teamText, gradeText, groupNameText] = line.split(",").map((s) => (s || "").trim());
    if (!name || !phoneRaw || !teamText) return null;
    const phone = phoneRaw.replace(/\D/g, "");
    const team = TEAMS.find((t) => t.label.toLowerCase() === teamText.toLowerCase());
    if (!team || !phone) return null;
    const isSmallGroup = team.id === "small-group-guys" || team.id === "small-group-girls";
    return {
      name, phone, teamId: team.id,
      grade: isSmallGroup ? gradeText || "" : null,
      groupName: isSmallGroup ? groupNameText || "" : "",
    };
  }

  function exportAllData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      roster, students, smallGroups, posts, prayerRequests, celebrations, announcements, eventGuides,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `switch-app-backup-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function runImportLeaders() {
    const lines = importLeadersText.split("\n").map((l) => l.trim()).filter(Boolean);
    const parsedAll = lines.map((l) => ({ line: l, parsed: parseImportLine(l) }));
    const skipped = parsedAll.filter((x) => !x.parsed).map((x) => x.line);
    const parsed = parsedAll.map((x) => x.parsed).filter(Boolean);

    let newRoster = { leadership: [...roster.leadership], switch: [...roster.switch] };
    let newSmallGroups = [...smallGroups];

    parsed.forEach((p) => {
      let smallGroupId = null;
      const isSmallGroup = p.teamId === "small-group-guys" || p.teamId === "small-group-girls";
      if (isSmallGroup) {
        const existing = newRoster.switch.find((x) => x.phone === p.phone && x.smallGroupId);
        if (existing && existing.teamId === p.teamId && existing.grade === p.grade) {
          smallGroupId = existing.smallGroupId;
          if (p.groupName) {
            newSmallGroups = newSmallGroups.map((sg) => (sg.id === smallGroupId ? { ...sg, name: p.groupName } : sg));
          }
        } else {
          smallGroupId = `sg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
          newSmallGroups.push({ id: smallGroupId, name: p.groupName || `${p.name.split(" ")[0]}'s Group`, teamId: p.teamId, grade: p.grade });
        }
      }
      const entry = {
        name: p.name, phone: p.phone, photo: null,
        role: p.teamId === "leadership" ? "Leadership Team" : teamLabel(p.teamId),
        teamId: p.teamId, grade: isSmallGroup ? p.grade : null, smallGroupId,
        birthday: "—", started: "—", drink: "—", coffee: "—", snack: "—",
      };
      if (p.teamId === "leadership") {
        newRoster = { ...newRoster, leadership: upsert(newRoster.leadership, entry) };
      } else {
        newRoster = { ...newRoster, switch: upsert(newRoster.switch, entry) };
      }
    });

    setRoster(newRoster);
    setSmallGroups(newSmallGroups);
    setImportResult({ added: parsed.length, skipped });
  }

  function removeFromRoster(person, listKey) {
    const matches = (p) => (person.phone ? p.phone === person.phone : p.name === person.name);
    setRoster((r) => ({ ...r, [listKey]: r[listKey].filter((p) => !matches(p)) }));
    setExpandedPerson(null);
  }

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("switchLeaderProfile");
      if (saved) {
        const parsed = JSON.parse(saved);
        setForm((f) => ({ ...f, ...parsed }));
        setScreen("app");
      }
      const savedRoster = window.localStorage.getItem("switchTeamRoster");
      if (savedRoster) setRoster(JSON.parse(savedRoster));
      const savedGuides = window.localStorage.getItem("switchEventGuides");
      if (savedGuides) setEventGuides(JSON.parse(savedGuides));
      const savedAnnouncements = window.localStorage.getItem("switchAnnouncements");
      if (savedAnnouncements) setAnnouncements(JSON.parse(savedAnnouncements));
      const savedStudents = window.localStorage.getItem("switchStudents");
      if (savedStudents) setStudents(JSON.parse(savedStudents));
      const savedPosts = window.localStorage.getItem("switchPosts");
      if (savedPosts) setPosts(JSON.parse(savedPosts));
      const savedPrayer = window.localStorage.getItem("switchPrayerRequests");
      if (savedPrayer) setPrayerRequests(JSON.parse(savedPrayer));
      const savedCelebrations = window.localStorage.getItem("switchCelebrations");
      if (savedCelebrations) setCelebrations(JSON.parse(savedCelebrations));
      const savedSmallGroups = window.localStorage.getItem("switchSmallGroups");
      if (savedSmallGroups) setSmallGroups(JSON.parse(savedSmallGroups));
      const savedSchedule = window.localStorage.getItem("switchSchedule");
      if (savedSchedule) setSchedule(JSON.parse(savedSchedule));
    } catch (e) {
      // storage unavailable — just start at onboarding with seed data
    }

    // Pull the shared, server-side copy if it's available (once the backend is deployed).
    // Falls back to whatever was just loaded from this device if the server has nothing yet.
    (async () => {
      const [r, s, p, pr, c, a, sg, eg, sc] = await Promise.all([
        apiGet("roster"), apiGet("students"), apiGet("posts"),
        apiGet("prayerRequests"), apiGet("celebrations"), apiGet("announcements"), apiGet("smallGroups"), apiGet("eventGuides"), apiGet("schedule"),
      ]);
      if (hasContent(r)) { skipRosterSync.current = true; setRoster(r); }
      if (hasContent(s)) { skipStudentsSync.current = true; setStudents(s); }
      if (hasContent(p)) { skipPostsSync.current = true; setPosts(p); }
      if (hasContent(pr)) { skipPrayerSync.current = true; setPrayerRequests(pr); }
      if (hasContent(c)) { skipCelebrationsSync.current = true; setCelebrations(c); }
      if (hasContent(a)) { skipAnnouncementsSync.current = true; setAnnouncements(a); }
      if (hasContent(sg)) { skipSmallGroupsSync.current = true; setSmallGroups(sg); }
      if (hasContent(eg)) { skipEventGuidesSync.current = true; setEventGuides(eg); }
      if (hasContent(sc)) { skipScheduleSync.current = true; setSchedule(sc); }
      setCheckedStorage(true);
    })();
  }, []);

  // Poll the shared backend every 20s so everyone's phone stays reasonably in sync.
  useEffect(() => {
    if (!checkedStorage) return;
    const interval = setInterval(async () => {
      const [r, s, p, pr, c, a, sg, eg, sc] = await Promise.all([
        apiGet("roster"), apiGet("students"), apiGet("posts"),
        apiGet("prayerRequests"), apiGet("celebrations"), apiGet("announcements"), apiGet("smallGroups"), apiGet("eventGuides"), apiGet("schedule"),
      ]);
      const now = Date.now();
      const recent = (writtenAtRef) => now - writtenAtRef.current < RECENT_WRITE_GUARD_MS;
      // Roster, students, small groups, schedule, and leader guides are never trusted empty from a
      // background check-in — an empty result for these almost always means a sync hiccup,
      // not a real mass-deletion, and the cost of being wrong (wiping real data) is too high.
      if (hasContent(r) && !recent(rosterWrittenAt)) { skipRosterSync.current = true; setRoster(r); }
      if (hasContent(s) && !recent(studentsWrittenAt)) { skipStudentsSync.current = true; setStudents(s); }
      if (hasContent(sg) && !recent(smallGroupsWrittenAt)) { skipSmallGroupsSync.current = true; setSmallGroups(sg); }
      if (hasContent(eg) && !recent(eventGuidesWrittenAt)) { skipEventGuidesSync.current = true; setEventGuides(eg); }
      if (hasContent(sc) && !recent(scheduleWrittenAt)) { skipScheduleSync.current = true; setSchedule(sc); }
      // Chat-style feeds DO trust an empty result here, once the device has already synced once —
      // deleting everything in a feed is a normal, expected outcome, not a sign something broke.
      if (p !== undefined && !recent(postsWrittenAt)) { skipPostsSync.current = true; setPosts(p || []); }
      if (pr !== undefined && !recent(prayerWrittenAt)) { skipPrayerSync.current = true; setPrayerRequests(pr || []); }
      if (c !== undefined && !recent(celebrationsWrittenAt)) { skipCelebrationsSync.current = true; setCelebrations(c || []); }
      if (a !== undefined && !recent(announcementsWrittenAt)) { skipAnnouncementsSync.current = true; setAnnouncements(a || []); }
    }, 20000);
    return () => clearInterval(interval);
  }, [checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchTeamRoster", JSON.stringify(roster));
    } catch (e) {
      // storage unavailable — roster changes won't survive a refresh
    }
    if (skipRosterSync.current) { skipRosterSync.current = false; return; }
    rosterWrittenAt.current = Date.now();
    apiSet("roster", roster);
  }, [roster, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchEventGuides", JSON.stringify(eventGuides));
    } catch (e) {
      // storage unavailable — guide list won't survive a refresh
    }
    if (skipEventGuidesSync.current) { skipEventGuidesSync.current = false; return; }
    eventGuidesWrittenAt.current = Date.now();
    apiSet("eventGuides", eventGuides);
  }, [eventGuides, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchAnnouncements", JSON.stringify(announcements));
    } catch (e) {
      // storage unavailable — announcements won't survive a refresh
    }
    if (skipAnnouncementsSync.current) { skipAnnouncementsSync.current = false; return; }
    announcementsWrittenAt.current = Date.now();
    apiSet("announcements", announcements);
  }, [announcements, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchStudents", JSON.stringify(students));
    } catch (e) {
      // storage unavailable — student roster won't survive a refresh
    }
    if (skipStudentsSync.current) { skipStudentsSync.current = false; return; }
    studentsWrittenAt.current = Date.now();
    apiSet("students", students);
  }, [students, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchPosts", JSON.stringify(posts));
    } catch (e) {}
    if (skipPostsSync.current) { skipPostsSync.current = false; return; }
    postsWrittenAt.current = Date.now();
    apiSet("posts", posts);
  }, [posts, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchPrayerRequests", JSON.stringify(prayerRequests));
    } catch (e) {}
    if (skipPrayerSync.current) { skipPrayerSync.current = false; return; }
    prayerWrittenAt.current = Date.now();
    apiSet("prayerRequests", prayerRequests);
  }, [prayerRequests, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchCelebrations", JSON.stringify(celebrations));
    } catch (e) {}
    if (skipCelebrationsSync.current) { skipCelebrationsSync.current = false; return; }
    celebrationsWrittenAt.current = Date.now();
    apiSet("celebrations", celebrations);
  }, [celebrations, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchSmallGroups", JSON.stringify(smallGroups));
    } catch (e) {}
    if (skipSmallGroupsSync.current) { skipSmallGroupsSync.current = false; return; }
    smallGroupsWrittenAt.current = Date.now();
    apiSet("smallGroups", smallGroups);
  }, [smallGroups, checkedStorage]);

  useEffect(() => {
    if (!checkedStorage) return;
    try {
      window.localStorage.setItem("switchSchedule", JSON.stringify(schedule));
    } catch (e) {}
    if (skipScheduleSync.current) { skipScheduleSync.current = false; return; }
    scheduleWrittenAt.current = Date.now();
    apiSet("schedule", schedule);
  }, [schedule, checkedStorage]);

  function findByPhone(phone) {
    const normalize = (p) => (p || "").replace(/\D/g, "");
    const target = normalize(phone);
    if (!target) return undefined;
    const all = [
      ...roster.leadership.map((p) => ({ ...p, listId: "leadership" })),
      ...roster.switch.map((p) => ({ ...p, listId: "switch" })),
    ];
    return all.find((p) => normalize(p.phone) === target);
  }

  function reconnectDevice(phone) {
    const match = findByPhone(phone);
    if (!match) return false;
    const updated = { name: match.name, phone: match.phone, team: match.teamId || (match.listId === "leadership" ? "leadership" : null) };
    setForm((f) => ({ ...f, ...updated }));
    try {
      window.localStorage.setItem("switchLeaderProfile", JSON.stringify({ ...form, ...updated }));
    } catch (e) {}
    setScreen("app");
    return true;
  }

  function finishOnboarding() {
    try {
      window.localStorage.setItem("switchLeaderProfile", JSON.stringify(form));
    } catch (e) {
      // storage unavailable — app still works, just won't remember next visit
    }
    const isSmallGroupTeam = form.team === "small-group-guys" || form.team === "small-group-girls";
    let smallGroupId = null;
    if (isSmallGroupTeam) {
      const existing = roster.switch.find((p) => p.phone === form.phone && p.smallGroupId);
      if (existing && existing.teamId === form.team && existing.grade === form.grade) {
        smallGroupId = existing.smallGroupId;
        const newName = form.smallGroupName.trim();
        if (newName) {
          setSmallGroups((sgs) => sgs.map((sg) => (sg.id === smallGroupId ? { ...sg, name: newName } : sg)));
        }
      } else {
        smallGroupId = `sg-${Date.now()}`;
        setSmallGroups((sgs) => [...sgs, {
          id: smallGroupId,
          name: form.smallGroupName.trim() || `${form.name.split(" ")[0]}'s Group`,
          teamId: form.team, grade: form.grade,
        }]);
      }
    }
    const entry = {
      name: form.name, phone: form.phone, photo: form.photo || null,
      role: form.team === "leadership" ? form.leadershipRole : teamLabel(form.team), teamId: form.team,
      grade: isSmallGroupTeam ? form.grade : null,
      smallGroupId,
      birthday: form.month && form.day ? `${form.month} ${form.day}` : "—",
      started: form.startedUnsure ? "Not sure" : (form.startedMonth && form.startedYear ? `${form.startedMonth} ${form.startedYear}` : "—"),
      drink: form.drink || "—", coffee: form.coffee || "—", snack: form.snack || "—",
    };
    setRoster((r) => form.team === "leadership"
      ? { ...r, leadership: upsert(r.leadership, entry) }
      : { ...r, switch: upsert(r.switch, entry) });
    setScreen("app");
  }

  function clearAllTestData() {
    try {
      window.localStorage.removeItem("switchTeamRoster");
      window.localStorage.removeItem("switchStudents");
      window.localStorage.removeItem("switchEventGuides");
      window.localStorage.removeItem("switchAnnouncements");
      window.localStorage.removeItem("switchPosts");
      window.localStorage.removeItem("switchPrayerRequests");
      window.localStorage.removeItem("switchCelebrations");
      window.localStorage.removeItem("switchSmallGroups");
    } catch (e) {}
    setRoster({ leadership: [], switch: [] });
    setStudents([]);
    setEventGuides({});
    setAnnouncements([]);
    setPosts([]);
    setPrayerRequests([]);
    setCelebrations([]);
    setSmallGroups([]);
    apiSet("roster", { leadership: [], switch: [] });
    apiSet("students", []);
    apiSet("announcements", []);
    apiSet("posts", []);
    apiSet("prayerRequests", []);
    apiSet("celebrations", []);
    apiSet("smallGroups", []);
    apiSet("eventGuides", {});
  }

  function resetDevice() {
    try { window.localStorage.removeItem("switchLeaderProfile"); } catch (e) {}
    setForm({
      name: "", phone: "", photo: "", team: null, grade: "", leadershipRole: "", smallGroupName: "", month: "", day: "", started: "", startedMonth: "", startedYear: "", startedUnsure: false,
      drink: "", coffee: "", snack: "", notifications: null,
    });
    setIsAdmin(false);
    setAdminLogin(false);
    setAdminCode("");
    setTab("home");
    setScreen("welcome");
  }

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const steps = ["welcome", "profile", "notifications", "done"];
  const stepIndex = steps.indexOf(screen);

  function next() {
    if (screen === "welcome" && !adminLogin) {
      if (!form.phone.trim()) {
        setError("Enter your phone number first.");
        return;
      }
      setError("");
      const matched = reconnectDevice(form.phone);
      if (matched) return; // reconnectDevice already moved to the app
      setScreen("profile");
      return;
    }
    if (screen === "profile" && !form.team) {
      setError("Pick a team to continue.");
      return;
    }
    if (screen === "profile" && (!form.month || !form.day)) {
      setError("Add your birth month and day.");
      return;
    }
    if (screen === "profile" && (form.team === "small-group-guys" || form.team === "small-group-girls") && !form.grade) {
      setError("Choose the grade you lead a small group for.");
      return;
    }
    if (screen === "profile" && form.team === "leadership" && !form.leadershipRole) {
      setError("Choose your leadership role.");
      return;
    }
    setError("");
    setScreen(steps[stepIndex + 1]);
  }

  function StepDots() {
    return (
      <div style={{ display: "flex", gap: 6, justifyContent: "center", margin: "6px 0 18px" }}>
        {steps.slice(0, 3).map((s, i) => (
          <div key={s} style={{
            width: 8, height: 8, borderRadius: 4,
            background: i <= stepIndex ? EMBER : `${INK}22`,
          }} />
        ))}
      </div>
    );
  }

  // ---- Onboarding screens ----
  if (!checkedStorage) {
    return <Screen><div style={{ flex: 1 }} /></Screen>;
  }

  if (screen !== "app") {
    return (
      <Screen>
        <div style={{ padding: "32px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
          <Logo />

          {screen !== "done" && screen !== "reconnect" && !(screen === "welcome" && adminLogin) && <StepDots />}

          {screen === "welcome" && !adminLogin && (
            <>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", color: MUTED, marginBottom: 8 }}>WELCOME</div>
              <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, fontWeight: 700, color: INK, margin: "0 0 20px" }}>
                What's your phone number?
              </h1>
              <p style={{ fontSize: 13, color: MUTED, margin: "-12px 0 18px" }}>
                Already got a profile? We'll pull it right up. First time here? We'll get you set up.
              </p>
              <TextField label="Phone number" value={form.phone} onChange={set("phone")} placeholder="(405) 555-1234" type="tel" />
            </>
          )}

          {screen === "welcome" && adminLogin && (
            <>
              <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 600, color: INK, margin: "12px 0 20px" }}>
                Leadership access
              </h1>
              <p style={{ fontSize: 13, color: MUTED, margin: "0 0 16px" }}>
                Enter the leadership access code to unlock the admin roster (birthdays, anniversaries, favorites for the whole team).
              </p>
              <TextField label="Access code" value={adminCode} onChange={setAdminCode} placeholder="Ask Casey for this" />
              {adminError && <div style={{ color: CORAL, fontSize: 13, margin: "0 0 12px" }}>{adminError}</div>}
              <button onClick={() => setAdminLogin(false)} style={{
                background: "none", border: "none", color: MUTED, fontSize: 13, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit", padding: 0,
              }}><ArrowLeft size={14} /> Back</button>
            </>
          )}

          {screen === "profile" && (
            <>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: MUTED, marginBottom: 16 }}>LEADER PROFILE</div>
              <div style={{ background: SURFACE, borderRadius: 20, padding: "20px 18px", border: `1px solid ${INK}14` }}>
                <PhotoUpload photo={form.photo} onChange={set("photo")} />
                <TextField label="Name" value={form.name} onChange={set("name")} placeholder="First and last name" />
                <TextField label="Phone number" value={form.phone} onChange={set("phone")} placeholder="(405) 555-1234" type="tel" />
                <SelectField label="Team" value={form.team} onChange={(v) => {
                  setForm((f) => ({
                    ...f, team: v,
                    smallGroupName: (v === "small-group-guys" || v === "small-group-girls") && !f.smallGroupName && f.name
                      ? `${f.name.split(" ")[0]}'s Group` : f.smallGroupName,
                  }));
                }} options={TEAMS} placeholder="Choose your team" />
                {form.team === "leadership" && (
                  <SelectField label="Leadership role" value={form.leadershipRole} onChange={set("leadershipRole")}
                    options={LEADERSHIP_ROLES.map((r) => ({ id: r, label: r }))} placeholder="Which role?" />
                )}
                {(form.team === "small-group-guys" || form.team === "small-group-girls") && (
                  <>
                    <SelectField label="Grade" value={form.grade} onChange={set("grade")}
                      options={GRADES.map((g) => ({ id: g, label: g }))} placeholder="Which grade do you lead?" />
                    <TextField label="Your group's name" value={form.smallGroupName} onChange={set("smallGroupName")}
                      placeholder="e.g. Casey's Group" />
                  </>
                )}
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <SelectField label="Birthday month" value={form.month} onChange={set("month")}
                      options={MONTHS.map((m) => ({ id: m, label: m }))} placeholder="Month" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <SelectField label="Day" value={form.day} onChange={set("day")}
                      options={Array.from({ length: 31 }, (_, i) => i + 1).map((d) => ({ id: String(d), label: String(d) }))} placeholder="Day" />
                  </div>
                </div>
                {StartedField()}
                <TextField label="Favorite drink" value={form.drink} onChange={set("drink")} placeholder="e.g., Dr Pepper" />
                <TextField label="Coffee order" value={form.coffee} onChange={set("coffee")} placeholder="e.g., Iced vanilla latte" />
                <TextField label="Favorite snack" value={form.snack} onChange={set("snack")} placeholder="e.g., Hot Cheetos" />
              </div>
            </>
          )}

          {screen === "notifications" && (
            <div style={{ textAlign: "center", paddingTop: 20 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 28, background: `${EMBER}33`, margin: "0 auto 16px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}><Bell size={26} color={INK} /></div>
              <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 600, color: INK, margin: "0 0 8px" }}>
                Turn on Switch alerts
              </h1>
              <p style={{ fontSize: 14, color: MUTED, margin: "0 0 24px" }}>
                Get a heads-up about huddles, schedule changes, and prayer needs.
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => { set("notifications")(false); setScreen("done"); }} style={{
                  flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${INK}33`,
                  background: SURFACE, color: INK, fontFamily: "inherit", cursor: "pointer",
                }}>Not now</button>
                <button onClick={() => { set("notifications")(true); setScreen("done"); }} style={{
                  flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
                  background: EMBER, color: EMBER_TEXT, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                }}>Turn on</button>
              </div>
            </div>
          )}

          {screen === "done" && (
            <div style={{ textAlign: "center", paddingTop: 20 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 28, background: `${EMBER}33`, margin: "0 auto 16px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}><Check size={26} color={INK} /></div>
              <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 600, color: INK, margin: "0 0 8px" }}>
                You're all set
              </h1>
              <p style={{ fontSize: 14, color: MUTED, margin: "0 0 24px" }}>
                The Switch leader app is ready for {form.name.split(" ")[0] || "you"}.
              </p>
            </div>
          )}

          {error && <div style={{ color: CORAL, fontSize: 13, margin: "0 0 12px" }}>{error}</div>}

          <div style={{ marginTop: "auto", paddingTop: 12 }}>
            <PrimaryButton
              disabled={
                screen === "welcome" && !adminLogin ? !form.phone.trim()
                : screen === "profile" ? !(form.team && form.month && form.day && ((form.team !== "small-group-guys" && form.team !== "small-group-girls") || form.grade) && (form.team !== "leadership" || form.leadershipRole))
                : false
              }
              onClick={
                screen === "done" ? finishOnboarding
                : screen === "welcome" && adminLogin ? () => {
                    if (adminCode.trim().toLowerCase() !== "switch") {
                      setAdminError("That code isn't right. Try 'switch' for this prototype.");
                      return;
                    }
                    setIsAdmin(true);
                    setForm((f) => ({ ...f, name: f.name || "Casey", team: f.team || "leadership" }));
                    setScreen("app");
                    setTab("teams");
                  }
                : next
              }>
              {screen === "done" ? "Start using the app" : screen === "welcome" && adminLogin ? "Sign in" : "Continue"}
            </PrimaryButton>
          </div>

          {screen === "welcome" && !adminLogin && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 22, textAlign: "center" }}>
              <button onClick={() => { setAdminLogin(true); setAdminError(""); }} style={{
                background: "none", border: "none", color: MUTED, fontWeight: 600, fontSize: 14,
                textDecoration: "underline", cursor: "pointer", fontFamily: "inherit",
              }}>Staff or leadership? Sign in</button>
            </div>
          )}
        </div>
      </Screen>
    );
  }

  // ---- Main app ----
  const firstName = form.name.split(" ")[0] || "there";

  function TabButton({ id, icon: Icon, label }) {
    const active = tab === id;
    return (
      <button onClick={() => { setTab(id); setTeamDetail(null); setStudentGroupDetail(null); setSelectedSmallGroupId(null); setCombiningGroups(false); setCombineSelection([]); setShowCombineNameStep(false); setEventDetail(null); setEditingEvent(false); setAddingEvent(false); setConfirmDeleteEvent(false); }} style={{
        flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
        padding: "10px 0 8px", background: "none", border: "none", cursor: "pointer",
        color: active ? EMBER : `${INK}66`, fontFamily: "inherit", minWidth: 0,
      }}>
        <Icon size={19} />
        <span style={{ fontSize: 10, whiteSpace: "nowrap" }}>{label}</span>
      </button>
    );
  }



  function renderWithMentions(text) {
    const allNames = [...roster.leadership, ...roster.switch].map((p) => p.name.split(" ")[0]);
    const parts = text.split(/(@[A-Za-z]+)/g);
    return parts.map((part, i) => {
      if (part.startsWith("@")) {
        const match = allNames.find((n) => n.toLowerCase() === part.slice(1).toLowerCase());
        if (match) return <span key={i} style={{ color: EMBER, fontWeight: 700 }}>{part}</span>;
      }
      return part;
    });
  }

  function StartedField() {
    return (
      <div style={{ marginBottom: 4 }}>
        {!form.startedUnsure && (
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}>
              <SelectField label="Started month" value={form.startedMonth} onChange={set("startedMonth")}
                options={MONTHS.map((m) => ({ id: m, label: m }))} placeholder="Month" />
            </div>
            <div style={{ flex: 1 }}>
              <SelectField label="Started year" value={form.startedYear} onChange={set("startedYear")}
                options={SERVING_YEARS.map((y) => ({ id: String(y), label: String(y) }))} placeholder="Year" />
            </div>
          </div>
        )}
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: form.startedUnsure ? 0 : -6, marginBottom: 18, color: MUTED, fontSize: 13, cursor: "pointer" }}>
          <input type="checkbox" checked={form.startedUnsure} onChange={(e) => set("startedUnsure")(e.target.checked)} />
          I'm not quite sure
        </label>
      </div>
    );
  }

  function HomeTab() {
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const currentMonthAbbr = MONTHS[now.getMonth()];

    function daysUntil(monthIndex, day) {
      let target = new Date(todayMidnight.getFullYear(), monthIndex, day);
      if (target < todayMidnight) target = new Date(todayMidnight.getFullYear() + 1, monthIndex, day);
      return Math.round((target - todayMidnight) / 86400000);
    }

    const allPeople = [...roster.leadership, ...roster.switch];

    const birthdayEntries = allPeople.map((p) => {
      if (!p.birthday || p.birthday === "—") return null;
      const [monAbbr, dayStr] = p.birthday.split(" ");
      const monthIndex = MONTHS.indexOf(monAbbr);
      const day = parseInt(dayStr, 10);
      if (monthIndex === -1 || isNaN(day)) return null;
      const days = daysUntil(monthIndex, day);
      if (days > 6) return null;
      return { name: p.name, type: "birthday", days, dateLabel: p.birthday };
    }).filter(Boolean);

    const anniversaryEntries = allPeople.map((p) => {
      if (!p.started || p.started === "—" || p.started === "Not sure") return null;
      const [monAbbr, yearStr] = p.started.split(" ");
      if (monAbbr !== currentMonthAbbr) return null;
      const year = parseInt(yearStr, 10);
      if (isNaN(year)) return null;
      const years = now.getFullYear() - year;
      if (years <= 0) return null;
      return { name: p.name, type: "anniversary", years, dateLabel: `${monAbbr} ${now.getFullYear()}` };
    }).filter(Boolean);

    const thisWeekBirthdays = birthdayEntries
      .sort((a, b) => a.days - b.days)
      .map((e) => ({ ...e, isToday: e.days === 0 }));

    const thisMonthAnniversaries = anniversaryEntries.sort((a, b) => a.years - b.years);

    const upcomingEvent = schedule.find((s) => {
      const d = parseScheduleDate(s.date, now.getFullYear());
      return d && d >= todayMidnight;
    }) || schedule[schedule.length - 1] || { title: "Nothing scheduled", date: "", time: "", note: "" };

    const allLeaderEntries = [...roster.leadership, ...roster.switch];
    const myEntry = allLeaderEntries.find((p) => p.phone && form.phone && p.phone === form.phone);
    const amConfirmed = myEntry && myEntry.confirmedDate === upcomingEvent.date;
    const confirmedCount = allLeaderEntries.filter((p) => p.confirmedDate === upcomingEvent.date).length;

    function toggleMyConfirmation() {
      const dateKey = upcomingEvent.date;
      setRoster((r) => {
        const updateList = (list) => list.map((p) => {
          if (p.phone && form.phone && p.phone === form.phone) {
            const isConfirmed = p.confirmedDate === dateKey;
            return { ...p, confirmedDate: isConfirmed ? null : dateKey };
          }
          return p;
        });
        return { leadership: updateList(r.leadership), switch: updateList(r.switch) };
      });
    }

    return (
      <div style={{ padding: "18px 18px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg viewBox="0 0 300 300" width="38" height="38">
              <circle cx="150" cy="150" r="136" fill="none" stroke={INK} strokeWidth="18.5" />
              <path d="M98.8,114.1 L169.6,114.1 L179.1,111.8 L188.2,106.5 L196.2,97.3 L200.4,87.4 L201.2,76.8 L128.9,76.8 L121.3,78.7 L111.0,84.8 L103.4,93.9 L99.2,104.9 Z" fill={INK} />
              <path d="M98.8,131.6 L99.2,140.3 L103.8,152.1 L111.4,160.8 L120.1,166.2 L128.1,168.4 L201.2,168.4 L200.8,159.7 L196.2,147.9 L188.6,139.2 L179.9,133.8 L171.9,131.6 Z" fill={INK} />
              <path d="M98.8,223.2 L171.1,223.2 L178.7,221.3 L189.0,215.2 L196.6,206.1 L200.4,196.6 L201.2,185.9 L130.4,185.9 L120.9,188.2 L109.5,195.4 L103.8,202.7 L99.6,212.6 Z" fill={INK} />
            </svg>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700, color: INK }}>Switch</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: MUTED, lineHeight: 1.5 }}>
            SOUTH TULSA<br />SWITCH LEADER APP
          </div>
        </div>

        {(announcements.length > 0 || isAdmin) && (
          <>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: MUTED, marginBottom: 10 }}>ANNOUNCEMENTS</div>
            {announcements.length === 0 && (
              <div style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>No announcements right now.</div>
            )}
            {announcements.map((a, i) => (
              <Card key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ fontSize: 14, color: INK, flex: 1 }}>{a.body}</div>
                  {isAdmin && (
                    <button onClick={() => setAnnouncements(announcements.filter((_, idx) => idx !== i))} style={{
                      background: "none", border: "none", color: MUTED, cursor: "pointer",
                      fontFamily: "inherit", fontSize: 16, padding: 0, lineHeight: 1, flexShrink: 0,
                    }}>×</button>
                  )}
                </div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 6 }}>{displayTime(a)}</div>
              </Card>
            ))}
            {isAdmin && (
              <Card>
                <textarea value={announcementDraft} onChange={(e) => setAnnouncementDraft(e.target.value)}
                  placeholder="Post an announcement to all leaders..."
                  style={{
                    width: "100%", minHeight: 48, border: "none", resize: "none", fontFamily: "inherit",
                    fontSize: 14, outline: "none", boxSizing: "border-box", background: "transparent", color: INK,
                  }} />
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                  <button onClick={() => {
                    if (!announcementDraft.trim()) return;
                    setAnnouncements([{ body: announcementDraft, time: "just now", createdAt: Date.now() }, ...announcements]);
                    setAnnouncementDraft("");
                  }} style={{
                    padding: "8px 16px", borderRadius: 10, border: "none", background: EMBER,
                    color: EMBER_TEXT, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", fontSize: 13,
                  }}>Post</button>
                </div>
              </Card>
            )}
          </>
        )}

        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: MUTED, marginBottom: 10 }}>THIS WEEK AT SWITCH</div>
        <Card>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{
              width: 18, height: 18, borderRadius: 5, border: `2px solid ${INK}55`, flexShrink: 0, marginTop: 3,
            }} />
            <div>
              <div style={{ fontWeight: 700, color: INK, marginBottom: 2 }}>{upcomingEvent.title}</div>
              <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>{upcomingEvent.date} · {upcomingEvent.time}</div>
              <div style={{ fontSize: 14, color: MUTED }}>{upcomingEvent.note}</div>
            </div>
          </div>
        </Card>

        {(eventGuides[upcomingEvent.date] || []).length > 0 && (
          <Card>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: MUTED, marginBottom: 10 }}>LEADER GUIDES</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {(eventGuides[upcomingEvent.date] || []).map((g, i) => {
                const isLegacy = typeof g === "string";
                const name = isLegacy ? g : g.name;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <BookOpen size={16} color={MUTED} />
                    {isLegacy ? (
                      <span style={{ flex: 1, fontSize: 14, color: MUTED, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {name} <span style={{ fontSize: 11 }}>(needs re-upload)</span>
                      </span>
                    ) : g.dataUrl.startsWith("data:image/") ? (
                      <button onClick={() => setViewingImage(g)} style={{
                        flex: 1, fontSize: 14, color: INK, overflow: "hidden", textOverflow: "ellipsis",
                        whiteSpace: "nowrap", textAlign: "left", background: "none", border: "none",
                        padding: 0, cursor: "pointer", fontFamily: "inherit",
                      }}>{name}</button>
                    ) : (
                      <a href={g.dataUrl} target="_blank" rel="noopener noreferrer" style={{
                        flex: 1, fontSize: 14, color: INK, overflow: "hidden", textOverflow: "ellipsis",
                        whiteSpace: "nowrap", textDecoration: "none",
                      }}>{name}</a>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {myEntry && (
          <button onClick={toggleMyConfirmation} style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "14px 0", borderRadius: 14, border: amConfirmed ? "none" : `1px solid ${INK}33`,
            background: amConfirmed ? EMBER : SURFACE, color: amConfirmed ? EMBER_TEXT : INK,
            fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", marginBottom: 18,
          }}>
            {amConfirmed ? `✅ You're confirmed for ${upcomingEvent.date}` : "I'll be there this week"}
          </button>
        )}

        {isAdmin && (
          <Card>
            <div style={{ fontWeight: 700, color: INK, marginBottom: 10 }}>
              {confirmedCount} of {allLeaderEntries.length} confirmed for {upcomingEvent.date}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {allLeaderEntries.map((p) => (
                <div key={p.phone || p.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: INK }}>{p.name}</span>
                  <span style={{ color: p.confirmedDate === upcomingEvent.date ? ATTEND_GREEN : MUTED, fontWeight: 600 }}>
                    {p.confirmedDate === upcomingEvent.date ? "Confirmed" : "Not yet"}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: MUTED, margin: "18px 0 10px" }}>BIRTHDAYS THIS WEEK</div>
        {thisWeekBirthdays.length === 0 && (
          <div style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>No birthdays this week.</div>
        )}
        {thisWeekBirthdays.map((b) => (
          <Card key={b.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px" }}>
            <span style={{ fontSize: 20 }}>🎂</span>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: INK }}>{b.name}</span>
            </div>
            {b.isToday
              ? <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.05em", color: CORAL }}>TODAY</span>
              : <span style={{ fontSize: 14, color: MUTED }}>{b.dateLabel}</span>}
          </Card>
        ))}

        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: MUTED, margin: "18px 0 10px" }}>
          {now.toLocaleString("en-US", { month: "long" }).toUpperCase()} SERVING ANNIVERSARIES
        </div>
        {thisMonthAnniversaries.length === 0 && (
          <div style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>No serving anniversaries this month.</div>
        )}
        {thisMonthAnniversaries.map((a) => (
          <Card key={a.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px" }}>
            <span style={{ fontSize: 20 }}>🎉</span>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: INK }}>{a.name}</span>
              <span style={{ fontSize: 14, color: MUTED, marginLeft: 8 }}>{a.years} yr{a.years !== 1 ? "s" : ""}</span>
            </div>
          </Card>
        ))}

        <button onClick={resetDevice} style={{
          background: "none", border: "none", color: MUTED, fontSize: 12, textDecoration: "underline",
          cursor: "pointer", fontFamily: "inherit", padding: "10px 0 6px", display: "block",
        }}>Not you? Reset this device</button>

        {isAdmin && (
          <button onClick={exportAllData} style={{
            background: "none", border: "none", color: MUTED, fontSize: 12, textDecoration: "underline",
            cursor: "pointer", fontFamily: "inherit", padding: "10px 0 6px", display: "block",
          }}>Download a full backup</button>
        )}

        {isAdmin && !showImportLeaders && (
          <button onClick={() => { setShowImportLeaders(true); setImportResult(null); }} style={{
            background: "none", border: "none", color: MUTED, fontSize: 12, textDecoration: "underline",
            cursor: "pointer", fontFamily: "inherit", padding: "10px 0 6px", display: "block",
          }}>Import leaders from a list</button>
        )}
        {isAdmin && showImportLeaders && (
          <Card>
            <div style={{ fontWeight: 700, color: INK, marginBottom: 6 }}>Import leaders</div>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 10, lineHeight: 1.5 }}>
              One leader per line: Name, Phone, Team — and for small group leaders only, add Grade and Group Name too.
              Team must match exactly: Leadership Team, Host Team, Ops Team, Cover 2, Tech Team, Boys Small Group Leader, Girls Small Group Leader.
              Importing someone who's already on the roster (matched by phone) just updates them — it won't create a duplicate.
            </div>
            <textarea value={importLeadersText} onChange={(e) => setImportLeadersText(e.target.value)} rows={10} style={{
              width: "100%", background: PAPER, border: `1px solid ${INK}22`, borderRadius: 10, color: INK,
              fontSize: 12, fontFamily: "monospace", padding: 10, marginBottom: 12, resize: "vertical",
            }} />
            {importResult && (
              <div style={{ fontSize: 13, color: ATTEND_GREEN, fontWeight: 600, marginBottom: 10 }}>
                Added/updated {importResult.added} leader{importResult.added !== 1 ? "s" : ""}.
                {importResult.skipped.length > 0 && (
                  <div style={{ color: CORAL, fontWeight: 600, marginTop: 6 }}>
                    Couldn't read {importResult.skipped.length} line{importResult.skipped.length !== 1 ? "s" : ""} — check the team name is spelled exactly right:
                    {importResult.skipped.map((l, i) => <div key={i} style={{ fontWeight: 400, fontSize: 12, marginTop: 2 }}>{l}</div>)}
                  </div>
                )}
              </div>
            )}
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setShowImportLeaders(false); setImportResult(null); }} style={{
                flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${INK}33`,
                background: "none", color: INK, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
              }}>Close</button>
              <button onClick={runImportLeaders} style={{
                flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
                background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontFamily: "inherit", cursor: "pointer",
              }}>Import</button>
            </div>
          </Card>
        )}

        {isAdmin && !confirmClearAll && (
          <button onClick={() => setConfirmClearAll(true)} style={{
            background: "none", border: "none", color: CORAL, fontSize: 12, textDecoration: "underline",
            cursor: "pointer", fontFamily: "inherit", padding: "4px 0 6px", display: "block",
          }}>Clear all test data (roster, students, chat)</button>
        )}
        {isAdmin && confirmClearAll && (
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 13, color: INK, marginBottom: 10 }}>
              This removes every leader, student, chat post, prayer request, celebration, and announcement — for everyone on this device. This can't be undone. Are you sure?
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setConfirmClearAll(false)} style={{
                flex: 1, padding: "10px 0", borderRadius: 10, border: `1px solid ${INK}33`,
                background: "none", color: INK, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
              }}>Cancel</button>
              <button onClick={() => { clearAllTestData(); setConfirmClearAll(false); }} style={{
                flex: 1, padding: "10px 0", borderRadius: 10, border: "none",
                background: CORAL, color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
              }}>Clear everything</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  function EditProfileTab() {
    return (
      <div style={{ padding: "18px 18px 8px" }}>
        <div style={{ background: SURFACE, borderRadius: 20, padding: "20px 18px", border: `1px solid ${INK}14` }}>
          <PhotoUpload photo={form.photo} onChange={set("photo")} />
          <TextField label="Name" value={form.name} onChange={set("name")} placeholder="First and last name" />
          <TextField label="Phone number" value={form.phone} onChange={set("phone")} placeholder="(405) 555-1234" type="tel" />
          <SelectField label="Team" value={form.team} onChange={(v) => {
            setForm((f) => ({
              ...f, team: v,
              smallGroupName: (v === "small-group-guys" || v === "small-group-girls") && !f.smallGroupName && f.name
                ? `${f.name.split(" ")[0]}'s Group` : f.smallGroupName,
            }));
          }} options={TEAMS} placeholder="Choose your team" />
          {form.team === "leadership" && (
            <SelectField label="Leadership role" value={form.leadershipRole} onChange={set("leadershipRole")}
              options={LEADERSHIP_ROLES.map((r) => ({ id: r, label: r }))} placeholder="Which role?" />
          )}
          {(form.team === "small-group-guys" || form.team === "small-group-girls") && (
            <>
              <SelectField label="Grade" value={form.grade} onChange={set("grade")}
                options={GRADES.map((g) => ({ id: g, label: g }))} placeholder="Which grade do you lead?" />
              <TextField label="Your group's name" value={form.smallGroupName} onChange={set("smallGroupName")}
                placeholder="e.g. Casey's Group" />
            </>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}>
              <SelectField label="Birthday month" value={form.month} onChange={set("month")}
                options={MONTHS.map((m) => ({ id: m, label: m }))} placeholder="Month" />
            </div>
            <div style={{ flex: 1 }}>
              <SelectField label="Day" value={form.day} onChange={set("day")}
                options={Array.from({ length: 31 }, (_, i) => i + 1).map((d) => ({ id: String(d), label: String(d) }))} placeholder="Day" />
            </div>
          </div>
          {StartedField()}
          <TextField label="Favorite drink" value={form.drink} onChange={set("drink")} placeholder="e.g., Dr Pepper" />
          <TextField label="Coffee order" value={form.coffee} onChange={set("coffee")} placeholder="e.g., Iced vanilla latte" />
          <TextField label="Favorite snack" value={form.snack} onChange={set("snack")} placeholder="e.g., Hot Cheetos" />
        </div>
        <div style={{ marginTop: 16 }}>
          <PrimaryButton onClick={() => { finishOnboarding(); setTab("home"); }}>Save changes</PrimaryButton>
        </div>
      </div>
    );
  }

  function CalendarTab() {
    if (eventDetail) {
      const event = schedule.find((s) => s.date === eventDetail);
      if (!event) {
        return (
          <div style={{ padding: "18px 18px 8px" }}>
            <button onClick={() => setEventDetail(null)} style={{
              background: "none", border: "none", color: MUTED, fontSize: 13, marginBottom: 12,
              cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit", padding: 0,
            }}><ArrowLeft size={14} /> Back</button>
            <div style={{ fontSize: 14, color: MUTED }}>This event isn't on the schedule anymore.</div>
          </div>
        );
      }
      const guides = eventGuides[eventDetail] || [];
      return (
        <div style={{ padding: "18px 18px 8px" }}>
          <button onClick={() => { setEventDetail(null); setEditingEvent(false); setConfirmDeleteEvent(false); }} style={{
            background: "none", border: "none", color: MUTED, fontSize: 13, marginBottom: 12,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit", padding: 0,
          }}><ArrowLeft size={14} /> Back</button>

          {isAdmin && !editingEvent && (
            <Card>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontWeight: 700, color: INK, fontSize: 16 }}>{event.title}</div>
                <div style={{ fontSize: 13, color: MUTED }}>{event.date}</div>
              </div>
              <div style={{ fontSize: 13, color: MUTED, marginTop: 2 }}>{event.time}</div>
              <div style={{ fontSize: 13, color: INK, marginTop: 6 }}>{event.note}</div>
              <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
                <button onClick={() => {
                  setEventDraft({ title: event.title, date: event.date, time: event.time, note: event.note });
                  setEditingEvent(true);
                }} style={{
                  background: "none", border: "none", color: INK, fontSize: 13, fontWeight: 600,
                  cursor: "pointer", fontFamily: "inherit", padding: 0,
                }}>Edit</button>
                <button onClick={() => setConfirmDeleteEvent(true)} style={{
                  background: "none", border: "none", color: CORAL, fontSize: 13, fontWeight: 600,
                  cursor: "pointer", fontFamily: "inherit", padding: 0,
                }}>Delete event</button>
              </div>
              {confirmDeleteEvent && (
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${INK}14` }}>
                  <div style={{ fontSize: 13, color: INK, marginBottom: 10 }}>Delete this event? This also removes any leader guides attached to it.</div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => setConfirmDeleteEvent(false)} style={{
                      flex: 1, padding: "10px 0", borderRadius: 10, border: `1px solid ${INK}33`,
                      background: "none", color: INK, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                    }}>Cancel</button>
                    <button onClick={() => {
                      setSchedule((sch) => sch.filter((s) => s.date !== event.date));
                      setEventGuides((eg) => {
                        const copy = { ...eg };
                        delete copy[event.date];
                        return copy;
                      });
                      setConfirmDeleteEvent(false);
                      setEventDetail(null);
                    }} style={{
                      flex: 1, padding: "10px 0", borderRadius: 10, border: "none",
                      background: CORAL, color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                    }}>Delete</button>
                  </div>
                </div>
              )}
            </Card>
          )}

          {isAdmin && editingEvent && (
            <Card>
              <TextField label="Title" value={eventDraft.title} onChange={(v) => setEventDraft((d) => ({ ...d, title: v }))} placeholder="e.g. Switch Night" />
              <TextField label="Date (e.g. Sep 23)" value={eventDraft.date} onChange={(v) => setEventDraft((d) => ({ ...d, date: v }))} placeholder="Mon D" />
              <TextField label="Time" value={eventDraft.time} onChange={(v) => setEventDraft((d) => ({ ...d, time: v }))} placeholder="e.g. 6:30 PM" />
              <TextField label="Note" value={eventDraft.note} onChange={(v) => setEventDraft((d) => ({ ...d, note: v }))} placeholder="What's happening this night" />
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button onClick={() => setEditingEvent(false)} style={{
                  flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${INK}33`,
                  background: "none", color: INK, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                }}>Cancel</button>
                <button onClick={() => {
                  const oldDate = event.date;
                  const newDate = eventDraft.date.trim() || oldDate;
                  setSchedule((sch) => sch.map((s) => (s.date === oldDate
                    ? { title: eventDraft.title.trim() || s.title, date: newDate, time: eventDraft.time.trim(), note: eventDraft.note.trim() }
                    : s)));
                  if (newDate !== oldDate) {
                    setEventGuides((eg) => {
                      if (!eg[oldDate]) return eg;
                      const copy = { ...eg };
                      copy[newDate] = copy[oldDate];
                      delete copy[oldDate];
                      return copy;
                    });
                    setEventDetail(newDate);
                  }
                  setEditingEvent(false);
                }} style={{
                  flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
                  background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontFamily: "inherit", cursor: "pointer",
                }}>Save</button>
              </div>
            </Card>
          )}

          {!isAdmin && (
            <Card>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontWeight: 700, color: INK, fontSize: 16 }}>{event.title}</div>
                <div style={{ fontSize: 13, color: MUTED }}>{event.date}</div>
              </div>
              <div style={{ fontSize: 13, color: MUTED, marginTop: 2 }}>{event.time}</div>
              <div style={{ fontSize: 13, color: INK, marginTop: 6 }}>{event.note}</div>
            </Card>
          )}

          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: MUTED, margin: "18px 0 10px" }}>
            LEADER GUIDES
          </div>

          {guides.length === 0 && (
            <div style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>No leader guides uploaded for this night yet.</div>
          )}
          {guides.map((g, i) => {
            const isLegacy = typeof g === "string";
            const name = isLegacy ? g : g.name;
            return (
              <Card key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px" }}>
                <BookOpen size={16} color={MUTED} />
                {isLegacy ? (
                  <span style={{ flex: 1, fontSize: 14, color: MUTED, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {name} <span style={{ fontSize: 11 }}>(needs re-upload)</span>
                  </span>
                ) : g.dataUrl.startsWith("data:image/") ? (
                  <button onClick={() => setViewingImage(g)} style={{
                    flex: 1, fontSize: 14, color: INK, overflow: "hidden", textOverflow: "ellipsis",
                    whiteSpace: "nowrap", textAlign: "left", background: "none", border: "none",
                    padding: 0, cursor: "pointer", fontFamily: "inherit",
                  }}>{name}</button>
                ) : (
                  <a href={g.dataUrl} target="_blank" rel="noopener noreferrer" style={{
                    flex: 1, fontSize: 14, color: INK, overflow: "hidden", textOverflow: "ellipsis",
                    whiteSpace: "nowrap", textDecoration: "none",
                  }}>{name}</a>
                )}
                {isAdmin && (
                  <button onClick={() => {
                    setEventGuides((eg) => ({ ...eg, [eventDetail]: eg[eventDetail].filter((_, idx) => idx !== i) }));
                  }} style={{
                    background: "none", border: "none", color: MUTED, cursor: "pointer", fontFamily: "inherit", fontSize: 16, padding: 0,
                  }}>×</button>
                )}
              </Card>
            );
          })}

          {isAdmin ? (
            <label style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              background: SURFACE, border: `1px dashed ${INK}33`, borderRadius: 14,
              padding: "16px 18px", cursor: "pointer", fontFamily: "inherit", color: INK, fontWeight: 700, fontSize: 15,
            }}>
              <BookOpen size={18} color={INK} />
              Upload a leader guide
              <input type="file" multiple style={{ display: "none" }} onChange={(e) => {
                const files = Array.from(e.target.files);
                e.target.value = "";
                if (files.length === 0) return;
                const maxSize = 4 * 1024 * 1024;
                const okFiles = files.filter((f) => f.size <= maxSize);
                const tooBig = files.filter((f) => f.size > maxSize);
                if (tooBig.length > 0) {
                  alert(`${tooBig.map((f) => f.name).join(", ")} ${tooBig.length > 1 ? "are" : "is"} over 4MB and won't be uploaded. Try a smaller file.`);
                }
                if (okFiles.length === 0) return;
                Promise.all(okFiles.map((f) => new Promise((resolve, reject) => {
                  const reader = new FileReader();
                  reader.onload = (ev) => resolve({ name: f.name, dataUrl: ev.target.result });
                  reader.onerror = reject;
                  reader.readAsDataURL(f);
                }))).then((results) => {
                  setEventGuides((eg) => ({ ...eg, [eventDetail]: [...(eg[eventDetail] || []), ...results] }));
                });
              }} />
            </label>
          ) : (
            guides.length > 0 && (
              <div style={{ fontSize: 12, color: MUTED }}>Only leadership can upload or remove guides.</div>
            )
          )}
        </div>
      );
    }
    const today = new Date();
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const upcomingSchedule = schedule.filter((s) => {
      const d = parseScheduleDate(s.date, today.getFullYear());
      return d && d >= todayMidnight;
    });

    return (
      <div style={{ padding: "18px 18px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontSize: 12, color: MUTED }}>Semester schedule</div>
          {isAdmin && !addingEvent && (
            <button onClick={() => { setEventDraft({ title: "", date: "", time: "", note: "" }); setAddingEvent(true); }} style={{
              background: "none", border: "none", color: INK, fontSize: 13, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit", padding: 0,
            }}>+ Add event</button>
          )}
        </div>

        {isAdmin && addingEvent && (
          <Card>
            <TextField label="Title" value={eventDraft.title} onChange={(v) => setEventDraft((d) => ({ ...d, title: v }))} placeholder="e.g. Switch Night" />
            <TextField label="Date (e.g. Sep 23)" value={eventDraft.date} onChange={(v) => setEventDraft((d) => ({ ...d, date: v }))} placeholder="Mon D" />
            <TextField label="Time" value={eventDraft.time} onChange={(v) => setEventDraft((d) => ({ ...d, time: v }))} placeholder="e.g. 6:30 PM" />
            <TextField label="Note" value={eventDraft.note} onChange={(v) => setEventDraft((d) => ({ ...d, note: v }))} placeholder="What's happening this night" />
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <button onClick={() => setAddingEvent(false)} style={{
                flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${INK}33`,
                background: "none", color: INK, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
              }}>Cancel</button>
              <button onClick={() => {
                if (!eventDraft.date.trim()) return;
                setSchedule((sch) => [...sch, {
                  title: eventDraft.title.trim() || "Switch Night",
                  date: eventDraft.date.trim(),
                  time: eventDraft.time.trim(),
                  note: eventDraft.note.trim(),
                }]);
                setAddingEvent(false);
              }} style={{
                flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
                background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontFamily: "inherit", cursor: "pointer",
              }}>Save</button>
            </div>
          </Card>
        )}

        {upcomingSchedule.length === 0 && (
          <div style={{ fontSize: 13, color: MUTED }}>Nothing left on the schedule.</div>
        )}
        {upcomingSchedule.map((s) => (
          <button key={s.date} onClick={() => setEventDetail(s.date)} style={{
            display: "block", width: "100%", background: "none", border: "none", padding: 0,
            textAlign: "left", cursor: "pointer", fontFamily: "inherit",
          }}>
            <Card>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontWeight: 600, color: INK, fontSize: 14 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: MUTED }}>{s.date}</div>
              </div>
              <div style={{ fontSize: 13, color: MUTED, marginTop: 2 }}>{s.time}</div>
              <div style={{ fontSize: 13, color: INK, marginTop: 6 }}>{s.note}</div>
            </Card>
          </button>
        ))}
      </div>
    );
  }

  function groupsForBucket(bucket) {
    const explicit = smallGroups.filter((sg) => sg.teamId === bucket.teamId && sg.grade === bucket.grade);
    const legacyStudents = students.filter((s) => s.groupId === bucket.id);
    const legacyLeaders = roster.switch.filter((p) => p.teamId === bucket.teamId && p.grade === bucket.grade && !p.smallGroupId);
    const hasLegacy = legacyStudents.length > 0 || legacyLeaders.length > 0;
    const legacyEntry = hasLegacy ? [{ id: bucket.id, name: "Original Group", teamId: bucket.teamId, grade: bucket.grade, legacy: true }] : [];
    return [...legacyEntry, ...explicit];
  }

  function leadersForSmallGroup(sg) {
    if (sg.legacy) {
      return roster.switch.filter((p) => p.teamId === sg.teamId && p.grade === sg.grade && !p.smallGroupId);
    }
    return roster.switch.filter((p) => p.smallGroupId === sg.id);
  }

  function performGroupMerge(selectedIds, survivorName, bucket) {
    let survivorId = selectedIds.find((id) => smallGroups.some((sg) => sg.id === id));
    if (!survivorId) {
      survivorId = `sg-${Date.now()}`;
      setSmallGroups((sgs) => [...sgs, { id: survivorId, name: survivorName, teamId: bucket.teamId, grade: bucket.grade }]);
    } else {
      setSmallGroups((sgs) => sgs
        .filter((sg) => !selectedIds.includes(sg.id) || sg.id === survivorId)
        .map((sg) => (sg.id === survivorId ? { ...sg, name: survivorName } : sg)));
    }
    setStudents((sts) => sts.map((s) => (selectedIds.includes(s.groupId) ? { ...s, groupId: survivorId } : s)));
    setRoster((r) => ({
      ...r,
      switch: r.switch.map((p) => {
        const matchesExplicit = p.smallGroupId && selectedIds.includes(p.smallGroupId);
        const matchesLegacy = !p.smallGroupId && p.teamId === bucket.teamId && p.grade === bucket.grade && selectedIds.includes(bucket.id);
        return (matchesExplicit || matchesLegacy) ? { ...p, smallGroupId: survivorId } : p;
      }),
    }));
  }

  function StudentRosterTab() {
    if (studentGroupDetail) {
      const bucket = STUDENT_GROUPS.find((g) => g.id === studentGroupDetail);

      if (selectedSmallGroupId) {
        const groupsHere = groupsForBucket(bucket);
        const sg = groupsHere.find((g) => g.id === selectedSmallGroupId)
          || { id: selectedSmallGroupId, name: bucket.label, teamId: bucket.teamId, grade: bucket.grade, legacy: true };
        const groupStudents = students.filter((s) => s.groupId === selectedSmallGroupId);
        const leaders = leadersForSmallGroup(sg);
        const isMyGroup = leaders.some((l) => l.phone && form.phone && l.phone === form.phone);
        const canManage = isAdmin || isMyGroup;
        return (
          <div style={{ padding: "18px 18px 8px" }}>
            <button onClick={() => { setSelectedSmallGroupId(null); setExpandedStudent(null); setAddingStudent(false); setConfirmRemoveStudent(null); setTakingAttendance(false); }} style={{
              background: "none", border: "none", color: MUTED, fontSize: 13, marginBottom: 12,
              cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit",
            }}><ArrowLeft size={14} /> Back</button>

            <div style={{ fontWeight: 700, color: INK, fontSize: 18, marginBottom: 4 }}>{sg.name}</div>
            <div style={{ fontSize: 13, color: MUTED, marginBottom: 16 }}>
              {leaders.length > 0 ? `Led by ${leaders.map((l) => l.name).join(", ")}` : "No leader assigned yet"}
            </div>

            {canManage && groupStudents.length > 0 && !takingAttendance && (
              <button onClick={() => {
                const draft = {};
                groupStudents.forEach((s) => { draft[s.id] = (s.attendance || []).includes(todayISO()); });
                setAttendanceDraft(draft);
                setTakingAttendance(true);
              }} style={{
                width: "100%", padding: "14px 0", borderRadius: 14, border: "none",
                background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontSize: 15,
                cursor: "pointer", fontFamily: "inherit", marginBottom: 16,
              }}>Take Attendance for Today</button>
            )}

            {canManage && takingAttendance && (
              <Card>
                <div style={{ fontWeight: 700, color: INK, marginBottom: 2 }}>Who's here today?</div>
                <div style={{ fontSize: 12, color: MUTED, marginBottom: 14 }}>
                  {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
                </div>
                {groupStudents.map((s) => (
                  <label key={s.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", cursor: "pointer" }}>
                    <input type="checkbox" checked={!!attendanceDraft[s.id]}
                      onChange={(e) => setAttendanceDraft((d) => ({ ...d, [s.id]: e.target.checked }))} />
                    <span style={{ fontSize: 14, color: INK }}>{s.name}</span>
                  </label>
                ))}
                <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                  <button onClick={() => setTakingAttendance(false)} style={{
                    flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${INK}33`,
                    background: "none", color: INK, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                  }}>Cancel</button>
                  <button onClick={() => {
                    const today = todayISO();
                    setStudents(students.map((s) => {
                      if (s.groupId !== selectedSmallGroupId) return s;
                      const checked = !!attendanceDraft[s.id];
                      const existing = s.attendance || [];
                      const has = existing.includes(today);
                      let attendance = existing;
                      if (checked && !has) attendance = [...existing, today];
                      else if (!checked && has) attendance = existing.filter((d) => d !== today);
                      return { ...s, attendance };
                    }));
                    setTakingAttendance(false);
                  }} style={{
                    flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
                    background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontFamily: "inherit", cursor: "pointer",
                  }}>Save attendance</button>
                </div>
              </Card>
            )}

            {groupStudents.length === 0 && (
              <div style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>No students added to this group yet.</div>
            )}
            {groupStudents.map((s) => {
              const isOpen = expandedStudent === s.id;
              const daysSince = daysSinceLastAttended(s);
              const dotColor = attendanceColor(daysSince);
              return (
                <Card key={s.id} style={{ padding: 0, overflow: "hidden" }}>
                  <button onClick={() => setExpandedStudent(isOpen ? null : s.id)} style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 12, background: "none",
                    border: "none", cursor: "pointer", fontFamily: "inherit", padding: "14px 16px", textAlign: "left",
                  }}>
                    <div style={{ position: "relative", flexShrink: 0 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 18, background: `${EMBER}44`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 13, fontWeight: 600, color: INK,
                      }}>{s.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}</div>
                      <div style={{
                        position: "absolute", bottom: -2, right: -2, width: 12, height: 12, borderRadius: 6,
                        background: dotColor, border: `2px solid ${SURFACE}`,
                      }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, color: INK }}>{s.name}</div>
                      <div style={{ fontSize: 12, color: MUTED }}>{s.studentPhone || "No cell on file"}</div>
                    </div>
                    <ChevronRight size={16} color={MUTED} style={{ transform: isOpen ? "rotate(90deg)" : "none" }} />
                  </button>
                  {isOpen && (
                    <div style={{ padding: "0 16px 16px" }}>
                      <div style={{ fontSize: 13, marginBottom: 10, color: dotColor, fontWeight: 600 }}>
                        {attendanceLabel(daysSince)}
                      </div>
                      <div style={{ fontSize: 13, color: MUTED, marginBottom: 6 }}>
                        Student cell: <span style={{ color: INK }}>{s.studentPhone || "—"}</span>
                      </div>
                      <div style={{ fontSize: 13, color: MUTED, marginBottom: canManage ? 12 : 0 }}>
                        Parent: <span style={{ color: INK }}>{s.parentName || "—"}</span>
                        {s.parentPhone && <span style={{ color: INK }}> · {s.parentPhone}</span>}
                      </div>
                      {canManage && confirmRemoveStudent !== s.id && (
                        <button onClick={() => setConfirmRemoveStudent(s.id)} style={{
                          marginTop: 12, background: "none", border: "none", color: CORAL, fontSize: 13,
                          fontWeight: 600, cursor: "pointer", fontFamily: "inherit", padding: 0,
                        }}>Remove student</button>
                      )}
                      {canManage && confirmRemoveStudent === s.id && (
                        <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${INK}14` }}>
                          <div style={{ fontSize: 13, color: INK, marginBottom: 10 }}>Remove {s.name} from this group?</div>
                          <div style={{ display: "flex", gap: 10 }}>
                            <button onClick={() => setConfirmRemoveStudent(null)} style={{
                              flex: 1, padding: "10px 0", borderRadius: 10, border: `1px solid ${INK}33`,
                              background: "none", color: INK, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                            }}>Cancel</button>
                            <button onClick={() => {
                              setStudents(students.filter((st) => st.id !== s.id));
                              setConfirmRemoveStudent(null);
                              setExpandedStudent(null);
                            }} style={{
                              flex: 1, padding: "10px 0", borderRadius: 10, border: "none",
                              background: CORAL, color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                            }}>Remove</button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}

            {canManage && !addingStudent && (
              <button onClick={() => setAddingStudent(true)} style={{
                width: "100%", padding: "14px 0", borderRadius: 14, border: `1px dashed ${INK}33`,
                background: SURFACE, color: INK, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit",
              }}>+ Add a student</button>
            )}
            {canManage && addingStudent && (
              <Card>
                <TextField label="Student name" value={studentDraft.name} onChange={(v) => setStudentDraft((d) => ({ ...d, name: v }))} placeholder="First and last name" />
                <TextField label="Student cell phone" value={studentDraft.studentPhone} onChange={(v) => setStudentDraft((d) => ({ ...d, studentPhone: v }))} placeholder="(405) 555-1234" type="tel" />
                <TextField label="Parent name" value={studentDraft.parentName} onChange={(v) => setStudentDraft((d) => ({ ...d, parentName: v }))} placeholder="First and last name" />
                <TextField label="Parent cell phone" value={studentDraft.parentPhone} onChange={(v) => setStudentDraft((d) => ({ ...d, parentPhone: v }))} placeholder="(405) 555-1234" type="tel" />
                <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                  <button onClick={() => { setAddingStudent(false); setStudentDraft({ name: "", studentPhone: "", parentName: "", parentPhone: "" }); }} style={{
                    flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${INK}33`,
                    background: "none", color: INK, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                  }}>Cancel</button>
                  <button onClick={() => {
                    if (!studentDraft.name.trim()) return;
                    setStudents([...students, {
                      id: `s-${Date.now()}`, name: studentDraft.name, grade: bucket.grade,
                      studentPhone: studentDraft.studentPhone, parentName: studentDraft.parentName,
                      parentPhone: studentDraft.parentPhone, groupId: selectedSmallGroupId, attendance: [],
                    }]);
                    setStudentDraft({ name: "", studentPhone: "", parentName: "", parentPhone: "" });
                    setAddingStudent(false);
                  }} style={{
                    flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
                    background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontFamily: "inherit", cursor: "pointer",
                  }}>Save</button>
                </div>
              </Card>
            )}
          </div>
        );
      }

      // Middle level: the actual small groups that exist within this grade/gender bucket
      const groupsHere = groupsForBucket(bucket);
      return (
        <div style={{ padding: "18px 18px 8px" }}>
          <button onClick={() => { setStudentGroupDetail(null); setCombiningGroups(false); setCombineSelection([]); setShowCombineNameStep(false); }} style={{
            background: "none", border: "none", color: MUTED, fontSize: 13, marginBottom: 12,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit",
          }}><ArrowLeft size={14} /> Back</button>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div style={{ fontWeight: 700, color: INK, fontSize: 18 }}>{bucket.label}</div>
            {isAdmin && groupsHere.length >= 1 && !showCombineNameStep && (
              <button onClick={() => { setCombiningGroups(!combiningGroups); setCombineSelection([]); }} style={{
                background: "none", border: "none", color: combiningGroups ? CORAL : MUTED, fontSize: 13,
                fontWeight: 600, cursor: "pointer", fontFamily: "inherit", padding: 0,
              }}>{combiningGroups ? "Cancel" : "Manage Groups"}</button>
            )}
          </div>

          {groupsHere.length === 0 && (
            <div style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>No small groups here yet — they'll show up once a leader fills out their Leader Profile for this grade.</div>
          )}

          {groupsHere.map((sg) => {
            const leaders = leadersForSmallGroup(sg);
            const count = students.filter((s) => s.groupId === sg.id).length;
            const selected = combineSelection.includes(sg.id);
            return (
              <button key={sg.id} onClick={() => {
                if (combiningGroups) {
                  setCombineSelection((sel) => selected ? sel.filter((id) => id !== sg.id) : [...sel, sg.id]);
                } else {
                  setSelectedSmallGroupId(sg.id);
                }
              }} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 12, justifyContent: "space-between",
                background: SURFACE, border: selected ? `2px solid ${EMBER}` : `1px solid ${INK}14`, borderRadius: 14,
                padding: "14px 18px", marginBottom: 10, cursor: "pointer", fontFamily: "inherit", textAlign: "left",
              }}>
                <div>
                  <div style={{ fontWeight: 700, color: INK, fontSize: 15 }}>{sg.name}</div>
                  <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>
                    {leaders.length > 0 ? `Led by ${leaders.map((l) => l.name).join(", ")}` : "No leader"} · {count} student{count !== 1 ? "s" : ""}
                  </div>
                </div>
                {combiningGroups
                  ? <div style={{
                      width: 20, height: 20, borderRadius: 10, flexShrink: 0,
                      border: `2px solid ${selected ? EMBER : INK + "55"}`, background: selected ? EMBER : "transparent",
                    }} />
                  : <ChevronRight size={16} color={MUTED} />}
              </button>
            );
          })}

          {combiningGroups && combineSelection.length >= 1 && !showCombineNameStep && (
            <button onClick={() => {
              const first = groupsHere.find((g) => g.id === combineSelection[0]);
              setCombineName(first ? first.name : "Combined Group");
              setShowCombineNameStep(true);
            }} style={{
              width: "100%", padding: "14px 0", borderRadius: 14, border: "none",
              background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit",
            }}>
              {combineSelection.length === 1 ? "Rename Selected Group" : `Combine ${combineSelection.length} Selected Groups`}
            </button>
          )}

          {showCombineNameStep && (
            <Card>
              <TextField label={combineSelection.length === 1 ? "Group name" : "Combined group name"} value={combineName} onChange={setCombineName} placeholder="e.g. Kate's Group" />
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button onClick={() => setShowCombineNameStep(false)} style={{
                  flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${INK}33`,
                  background: "none", color: INK, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                }}>Cancel</button>
                <button onClick={() => {
                  performGroupMerge(combineSelection, combineName.trim() || "Combined Group", bucket);
                  setCombiningGroups(false);
                  setCombineSelection([]);
                  setShowCombineNameStep(false);
                }} style={{
                  flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
                  background: EMBER, color: EMBER_TEXT, fontWeight: 700, fontFamily: "inherit", cursor: "pointer",
                }}>Confirm Merge</button>
              </div>
            </Card>
          )}
        </div>
      );
    }

    return (
      <div style={{ padding: "18px 18px 8px" }}>
        <div style={{ fontSize: 12, color: MUTED, marginBottom: 16 }}>Tap a grade to see its small groups.</div>
        {STUDENT_GENDERS.map((g) => (
          <div key={g.id} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: MUTED, marginBottom: 10 }}>{g.label.toUpperCase()}</div>
            {STUDENT_GROUPS.filter((grp) => grp.genderId === g.id).map((grp) => {
              const groupsHere = groupsForBucket(grp);
              const count = groupsHere.reduce((sum, sg) => sum + students.filter((s) => s.groupId === sg.id).length, 0);
              return (
                <button key={grp.id} onClick={() => setStudentGroupDetail(grp.id)} style={{
                  width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
                  background: SURFACE, border: `1px solid ${INK}14`, borderRadius: 14,
                  padding: "14px 18px", marginBottom: 10, cursor: "pointer", fontFamily: "inherit",
                }}>
                  <span style={{ fontWeight: 700, color: INK, fontSize: 15 }}>{grp.grade}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 12, color: MUTED }}>{count} student{count !== 1 ? "s" : ""}</span>
                    <ChevronRight size={16} color={MUTED} />
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  function TeamsTab() {
    if (teamDetail) {
      const list = teamDetail === "leadership"
        ? roster.leadership
        : roster.switch.filter((p) => p.teamId === teamDetail);
      const teamLabelText = teamDetail === "leadership"
        ? "Switch Leadership Team"
        : (TEAMS.find((t) => t.id === teamDetail) || {}).label || "Team";
      return (
        <div style={{ padding: "18px 18px 8px" }}>
          <button onClick={() => { setTeamDetail(null); setExpandedPerson(null); setConfirmRemove(null); }} style={{
            background: "none", border: "none", color: MUTED, fontSize: 13, marginBottom: 12,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit",
          }}><ArrowLeft size={14} /> Back</button>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ fontWeight: 600, color: INK }}>{teamLabelText}</div>
            {isAdmin && (
              <span style={{
                fontSize: 11, color: INK, background: `${INK}1f`, padding: "3px 8px", borderRadius: 8,
              }}>Admin view</span>
            )}
          </div>
          {list.length === 0 && (
            <div style={{ fontSize: 13, color: MUTED }}>No one's signed up for this team yet.</div>
          )}
          {list.map((p) => {
            const isOpen = expandedPerson === p.name;
            return (
              <Card key={p.name} style={{ padding: 0, overflow: "hidden" }}>
                <button onClick={() => setExpandedPerson(isOpen ? null : p.name)} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 12, background: "none",
                  border: "none", cursor: "pointer", fontFamily: "inherit", padding: "16px 18px", textAlign: "left",
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 18, background: `${EMBER}44`, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
                    fontSize: 13, fontWeight: 600, color: INK,
                  }}>
                    {p.photo
                      ? <img src={p.photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      : p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, color: INK }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: MUTED }}>{p.role}</div>
                  </div>
                  <ChevronRight size={16} color={MUTED} style={{ transform: isOpen ? "rotate(90deg)" : "none" }} />
                </button>
                {isOpen && (
                  <div style={{ padding: "0 18px 16px" }}>
                    <div style={{ fontSize: 13, color: MUTED, marginBottom: 10 }}>
                      {p.phone || "No phone number on file"}
                    </div>
                    {p.phone && (
                      <div style={{ display: "flex", gap: 10, marginBottom: (isAdmin || p.grade) ? 12 : 0 }}>
                        <a href={`tel:${p.phone}`} style={{
                          flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 10,
                          background: EMBER, color: EMBER_TEXT, fontWeight: 600, fontSize: 13,
                          textDecoration: "none", fontFamily: "inherit",
                        }}>Call</a>
                        <a href={`sms:${p.phone}`} style={{
                          flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 10,
                          border: `1px solid ${INK}33`, color: INK, fontWeight: 600, fontSize: 13,
                          textDecoration: "none", fontFamily: "inherit",
                        }}>Text</a>
                      </div>
                    )}
                    {p.grade && (
                      <div style={{ fontSize: 13, color: MUTED, marginBottom: isAdmin ? 12 : 0 }}>
                        <span style={{ color: MUTED }}>Grade </span><span style={{ color: INK }}>{p.grade}</span>
                      </div>
                    )}
                    {isAdmin && (
                      <div style={{
                        paddingTop: 12, borderTop: `1px solid ${INK}14`,
                        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px", fontSize: 12,
                      }}>
                        <div><span style={{ color: MUTED }}>Birthday </span><span style={{ color: INK }}>{p.birthday}</span></div>
                        <div><span style={{ color: MUTED }}>Serving since </span><span style={{ color: INK }}>{p.started}</span></div>
                        <div><span style={{ color: MUTED }}>Drink </span><span style={{ color: INK }}>{p.drink}</span></div>
                        <div><span style={{ color: MUTED }}>Coffee </span><span style={{ color: INK }}>{p.coffee || "—"}</span></div>
                        <div><span style={{ color: MUTED }}>Snack </span><span style={{ color: INK }}>{p.snack}</span></div>
                      </div>
                    )}
                    {isAdmin && confirmRemove !== p.name && (
                      <button onClick={() => setConfirmRemove(p.name)} style={{
                        marginTop: 12, background: "none", border: "none", color: CORAL, fontSize: 13,
                        fontWeight: 600, cursor: "pointer", fontFamily: "inherit", padding: 0,
                      }}>Remove from team</button>
                    )}
                    {isAdmin && confirmRemove === p.name && (
                      <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${INK}14` }}>
                        <div style={{ fontSize: 13, color: INK, marginBottom: 10 }}>Remove {p.name} from this team?</div>
                        <div style={{ display: "flex", gap: 10 }}>
                          <button onClick={() => setConfirmRemove(null)} style={{
                            flex: 1, padding: "10px 0", borderRadius: 10, border: `1px solid ${INK}33`,
                            background: "none", color: INK, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                          }}>Cancel</button>
                          <button onClick={() => {
                            removeFromRoster(p, teamDetail === "leadership" ? "leadership" : "switch");
                            setConfirmRemove(null);
                          }} style={{
                            flex: 1, padding: "10px 0", borderRadius: 10, border: "none",
                            background: CORAL, color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                          }}>Remove</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      );
    }
    return (
      <div style={{ padding: "18px 18px 8px" }}>
        <button onClick={() => { setTeamDetail("leadership"); setExpandedPerson(null); setConfirmRemove(null); }} style={{
          width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
          background: SURFACE, border: `1px solid ${INK}14`, borderRadius: 14,
          padding: "16px 18px", marginBottom: 20, cursor: "pointer", fontFamily: "inherit",
        }}>
          <span style={{ fontWeight: 700, color: INK, fontSize: 16 }}>Switch Leadership Team</span>
          <ChevronRight size={18} color={MUTED} />
        </button>

        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: MUTED, marginBottom: 12 }}>
          TAP YOUR TEAM FOR MORE INFORMATION
        </div>
        {TEAMS.filter((t) => t.id !== "leadership").map((t) => (
          <button key={t.id} onClick={() => { setTeamDetail(t.id); setExpandedPerson(null); setConfirmRemove(null); }} style={{
            width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
            background: SURFACE, border: `1px solid ${INK}14`, borderRadius: 14,
            padding: "16px 18px", marginBottom: 12, cursor: "pointer", fontFamily: "inherit",
          }}>
            <span style={{ fontWeight: 700, color: INK, fontSize: 16 }}>{t.label}</span>
            <ChevronRight size={18} color={MUTED} />
          </button>
        ))}
      </div>
    );
  }

  function ChatTab() {
    return (
      <div style={{ padding: "18px 18px 8px" }}>
        <div style={{ display: "flex", gap: 6, background: SURFACE, borderRadius: 12, padding: 4, marginBottom: 14 }}>
          {[
            { id: "updates", label: "Updates" },
            { id: "prayer", label: "Prayer" },
            { id: "celebrations", label: "Celebrations" },
          ].map((t) => (
            <button key={t.id} onClick={() => setChatSubTab(t.id)} style={{
              flex: 1, padding: "9px 0", borderRadius: 9, border: "none", cursor: "pointer",
              fontFamily: "inherit", fontSize: 13, fontWeight: 700,
              background: chatSubTab === t.id ? EMBER : "transparent",
              color: chatSubTab === t.id ? EMBER_TEXT : MUTED,
            }}>{t.label}</button>
          ))}
        </div>

        {chatSubTab === "updates" && (
          <>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 12 }}>
              Only Switch leaders can post here. Everyone can read, like, and comment.
            </div>
            {posts.map((p, i) => (
              <Card key={i}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontWeight: 600, color: INK, fontSize: 14 }}>{p.author}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 12, color: MUTED }}>{displayTime(p)}</div>
                    {isAdmin && (
                      <button onClick={() => setPosts(posts.filter((_, idx) => idx !== i))} style={{
                        background: "none", border: "none", color: MUTED, cursor: "pointer",
                        fontFamily: "inherit", fontSize: 16, padding: 0, lineHeight: 1,
                      }}>×</button>
                    )}
                  </div>
                </div>
                <div style={{ fontSize: 14, color: INK, margin: "6px 0 10px" }}>{renderWithMentions(p.body)}</div>
                <div style={{ display: "flex", gap: 18, fontSize: 13 }}>
                  <button onClick={() => {
                    const updated = [...posts];
                    updated[i] = { ...updated[i], liked: !updated[i].liked, likes: updated[i].likes + (updated[i].liked ? -1 : 1) };
                    setPosts(updated);
                  }} style={{
                    display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                    color: p.liked ? CORAL : MUTED, cursor: "pointer", fontFamily: "inherit", padding: 0, fontSize: 13,
                  }}>
                    <Heart size={14} fill={p.liked ? CORAL : "none"} /> {p.likes}
                  </button>
                  <button onClick={() => { setOpenReplyIndex(openReplyIndex === i ? null : i); setReplyDraft(""); }} style={{
                    display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                    color: MUTED, cursor: "pointer", fontFamily: "inherit", padding: 0, fontSize: 13,
                  }}>
                    <MessageSquare size={14} /> {p.replies.length}
                  </button>
                </div>

                {p.replies.length > 0 && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${INK}14`, display: "flex", flexDirection: "column", gap: 10 }}>
                    {p.replies.map((r, ri) => (
                      <div key={ri}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{r.author} <span style={{ fontWeight: 400, color: MUTED }}>· {displayTime(r)}</span></div>
                        <div style={{ fontSize: 13, color: INK, marginTop: 2 }}>{renderWithMentions(r.body)}</div>
                      </div>
                    ))}
                  </div>
                )}

                {openReplyIndex === i && (
                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <input value={replyDraft} onChange={(e) => setReplyDraft(e.target.value)} placeholder="Write a reply..."
                      style={{
                        flex: 1, padding: "10px 12px", borderRadius: 10, border: "none",
                        background: PAPER, color: INK, fontFamily: "inherit", fontSize: 13, outline: "none",
                      }} />
                    <button onClick={() => {
                      if (!replyDraft.trim()) return;
                      const updated = [...posts];
                      updated[i] = { ...updated[i], replies: [...updated[i].replies, { author: firstName, body: replyDraft, time: "just now", createdAt: Date.now() }] };
                      setPosts(updated);
                      setReplyDraft("");
                      setOpenReplyIndex(null);
                    }} style={{
                      padding: "8px 14px", borderRadius: 10, border: "none", background: EMBER,
                      color: EMBER_TEXT, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", fontSize: 13,
                    }}>Send</button>
                  </div>
                )}
              </Card>
            ))}
            <Card>
              <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Post an update to Switch Updates..."
                style={{
                  width: "100%", minHeight: 56, border: "none", resize: "none", fontFamily: "inherit",
                  fontSize: 14, outline: "none", boxSizing: "border-box", background: "transparent", color: INK,
                }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <div style={{ display: "flex", gap: 14, color: MUTED }}>
                  <BarChart2 size={16} /><Link2 size={16} />
                </div>
                <button onClick={() => {
                  if (!draft.trim()) return;
                  setPosts([{ author: firstName, time: "just now", createdAt: Date.now(), body: draft, likes: 0, liked: false, replies: [] }, ...posts]);
                  setDraft("");
                }} style={{
                  padding: "8px 16px", borderRadius: 10, border: "none", background: EMBER,
                  color: EMBER_TEXT, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", fontSize: 13,
                }}>Send</button>
              </div>
            </Card>
          </>
        )}

        {chatSubTab === "prayer" && (
          <>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 12 }}>
              A quieter space for leaders to share and pray for each other and their students.
            </div>
            {prayerRequests.map((p, i) => (
              <Card key={i}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontWeight: 600, color: INK, fontSize: 14 }}>{p.author}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 12, color: MUTED }}>{displayTime(p)}</div>
                    {isAdmin && (
                      <button onClick={() => setPrayerRequests(prayerRequests.filter((_, idx) => idx !== i))} style={{
                        background: "none", border: "none", color: MUTED, cursor: "pointer",
                        fontFamily: "inherit", fontSize: 16, padding: 0, lineHeight: 1,
                      }}>×</button>
                    )}
                  </div>
                </div>
                <div style={{ fontSize: 14, color: INK, margin: "6px 0 10px" }}>{p.body}</div>
                <button onClick={() => {
                  const updated = [...prayerRequests];
                  updated[i] = { ...updated[i], praying: updated[i].praying + 1 };
                  setPrayerRequests(updated);
                }} style={{
                  display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
                  color: MUTED, fontSize: 13, cursor: "pointer", fontFamily: "inherit", padding: 0,
                }}>🙏 Praying ({p.praying})</button>
              </Card>
            ))}
            <Card>
              <textarea value={prayerDraft} onChange={(e) => setPrayerDraft(e.target.value)} placeholder="Share a prayer request..."
                style={{
                  width: "100%", minHeight: 56, border: "none", resize: "none", fontFamily: "inherit",
                  fontSize: 14, outline: "none", boxSizing: "border-box", background: "transparent", color: INK,
                }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, color: MUTED, fontSize: 13, cursor: "pointer" }}>
                  <input type="checkbox" checked={prayerAnon} onChange={(e) => setPrayerAnon(e.target.checked)} />
                  Post anonymously
                </label>
                <button onClick={() => {
                  if (!prayerDraft.trim()) return;
                  setPrayerRequests([{ author: prayerAnon ? "Anonymous" : firstName, time: "just now", createdAt: Date.now(), body: prayerDraft, praying: 0 }, ...prayerRequests]);
                  setPrayerDraft("");
                  setPrayerAnon(false);
                }} style={{
                  padding: "8px 16px", borderRadius: 10, border: "none", background: EMBER,
                  color: EMBER_TEXT, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", fontSize: 13,
                }}>Send</button>
              </div>
            </Card>
          </>
        )}

        {chatSubTab === "celebrations" && (
          <>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 12 }}>
              Share a win, a story, or shout out another leader.
            </div>
            {celebrations.map((c, i) => (
              <Card key={i}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontWeight: 600, color: INK, fontSize: 14 }}>{c.author}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 12, color: MUTED }}>{displayTime(c)}</div>
                    {isAdmin && (
                      <button onClick={() => setCelebrations(celebrations.filter((_, idx) => idx !== i))} style={{
                        background: "none", border: "none", color: MUTED, cursor: "pointer",
                        fontFamily: "inherit", fontSize: 16, padding: 0, lineHeight: 1,
                      }}>×</button>
                    )}
                  </div>
                </div>
                <div style={{ fontSize: 14, color: INK, margin: "6px 0 10px" }}>{renderWithMentions(c.body)}</div>
                <button onClick={() => {
                  const updated = [...celebrations];
                  updated[i] = { ...updated[i], cheers: updated[i].cheers + 1 };
                  setCelebrations(updated);
                }} style={{
                  display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
                  color: MUTED, fontSize: 13, cursor: "pointer", fontFamily: "inherit", padding: 0,
                }}>🙌 Cheers ({c.cheers})</button>
              </Card>
            ))}
            <Card>
              <textarea value={celebrationDraft} onChange={(e) => setCelebrationDraft(e.target.value)} placeholder="Share a win or shout out a leader..."
                style={{
                  width: "100%", minHeight: 56, border: "none", resize: "none", fontFamily: "inherit",
                  fontSize: 14, outline: "none", boxSizing: "border-box", background: "transparent", color: INK,
                }} />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button onClick={() => {
                  if (!celebrationDraft.trim()) return;
                  setCelebrations([{ author: firstName, time: "just now", createdAt: Date.now(), body: celebrationDraft, cheers: 0 }, ...celebrations]);
                  setCelebrationDraft("");
                }} style={{
                  padding: "8px 16px", borderRadius: 10, border: "none", background: EMBER,
                  color: EMBER_TEXT, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", fontSize: 13,
                }}>Send</button>
              </div>
            </Card>
          </>
        )}
      </div>
    );
  }

  function ResourcesTab() {
    const notifCards = [
      { id: "home-screen", emoji: "📲", label: "Add to Your Home Screen" },
      !form.notifications && { id: "alerts", emoji: "🔔", label: "Turn on Switch Alerts" },
      { id: "profile", emoji: "👤", label: "Set Up Your Profile" },
    ].filter(Boolean);

    return (
      <div style={{ padding: "18px 18px 8px" }}>
        <div style={{ display: "flex", gap: 6, background: SURFACE, borderRadius: 12, padding: 4, marginBottom: 16 }}>
          {[
            { id: "links", label: "Resources" },
            { id: "faq", label: "FAQ" },
          ].map((t) => (
            <button key={t.id} onClick={() => setResourcesSubTab(t.id)} style={{
              flex: 1, padding: "9px 0", borderRadius: 9, border: "none", cursor: "pointer",
              fontFamily: "inherit", fontSize: 14, fontWeight: 700,
              background: resourcesSubTab === t.id ? EMBER : "transparent",
              color: resourcesSubTab === t.id ? EMBER_TEXT : MUTED,
            }}>{t.label}</button>
          ))}
        </div>

        {resourcesSubTab === "links" && (
          <>
            {notifCards.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
                {notifCards.map((c) => (
                  <button key={c.id} onClick={() => {
                    if (c.id === "alerts") {
                      set("notifications")(true);
                      try {
                        window.localStorage.setItem("switchLeaderProfile", JSON.stringify({ ...form, notifications: true }));
                      } catch (e) {}
                    } else if (c.id === "home-screen") {
                      setShowAddHome(true);
                    } else if (c.id === "profile") {
                      setTab("editProfile");
                    }
                  }} style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 14,
                    background: SURFACE, border: "none", borderRadius: 16, padding: "16px 18px",
                    cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                  }}>
                    <span style={{ fontSize: 20 }}>{c.emoji}</span>
                    <span style={{ flex: 1, fontSize: 16, fontWeight: 700, color: INK }}>{c.label}</span>
                    <ChevronRight size={18} color={MUTED} />
                  </button>
                ))}
              </div>
            )}

            <div style={{ fontSize: 12, color: MUTED, marginBottom: 8 }}>Leader essentials</div>
            <Card>
              {RESOURCES_ESSENTIAL.map((r, i) => (
                <div key={r} style={{
                  display: "flex", justifyContent: "space-between", padding: "10px 0",
                  borderTop: i > 0 ? `1px solid ${INK}14` : "none",
                }}>
                  <span style={{ fontSize: 14, color: INK }}>{r}</span>
                  <ChevronRight size={16} color={MUTED} />
                </div>
              ))}
            </Card>
            <div style={{ fontSize: 12, color: MUTED, margin: "16px 0 8px" }}>Helpful resources</div>
            <Card>
              {RESOURCES_LINKS.map((r, i) => (
                <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer" style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0",
                  borderTop: i > 0 ? `1px solid ${INK}14` : "none", textDecoration: "none",
                }}>
                  <span style={{ fontSize: 14, color: INK }}>{r.label}</span>
                  <Link2 size={16} color={MUTED} />
                </a>
              ))}
            </Card>
          </>
        )}

        {resourcesSubTab === "faq" && (
          <>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 12 }}>
              Questions students often bring up, with a biblical starting point for each.
            </div>
            {TEEN_FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <Card key={i} style={{ padding: 0, overflow: "hidden" }}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 10, background: "none",
                    border: "none", cursor: "pointer", fontFamily: "inherit", padding: "14px 16px", textAlign: "left",
                  }}>
                    <span style={{ flex: 1, fontSize: 14, fontWeight: 700, color: INK }}>{f.q}</span>
                    <ChevronRight size={16} color={MUTED} style={{ transform: isOpen ? "rotate(90deg)" : "none", flexShrink: 0 }} />
                  </button>
                  {isOpen && (
                    <div style={{ padding: "0 16px 16px", fontSize: 13.5, color: MUTED, lineHeight: 1.5 }}>{f.a}</div>
                  )}
                </Card>
              );
            })}
          </>
        )}
      </div>
    );
  }

  return (
    <Screen>
      <Header
        title={tab === "editProfile" ? "Leader Profile" : (isAdmin ? "Switch · Admin" : "Switch")}
        onBack={tab === "editProfile" ? () => setTab("home") : undefined}
        action={<Bell size={18} color={INK} />}
      />
      <div style={{ flex: 1, overflowY: "auto", background: PAPER }}>
        {tab === "home" && HomeTab()}
        {tab === "calendar" && CalendarTab()}
        {tab === "teams" && TeamsTab()}
        {tab === "students" && StudentRosterTab()}
        {tab === "chat" && ChatTab()}
        {tab === "resources" && ResourcesTab()}
        {tab === "editProfile" && EditProfileTab()}
      </div>
      <div style={{ display: "flex", background: PAPER, borderTop: `1px solid ${INK}14` }}>
        <TabButton id="home" icon={Home} label="Home" />
        <TabButton id="calendar" icon={Calendar} label="Calendar" />
        <TabButton id="teams" icon={Users} label="Teams" />
        <TabButton id="students" icon={GraduationCap} label="Students" />
        <TabButton id="chat" icon={MessageCircle} label="Chat" />
        <TabButton id="resources" icon={BookOpen} label="Resources" />
      </div>

      {showAddHome && (
        <div style={{
          position: "absolute", inset: 0, background: PAPER, zIndex: 50,
          display: "flex", flexDirection: "column", padding: "48px 26px 24px", overflowY: "auto",
        }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
            <Logo />
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: MUTED, marginBottom: 14 }}>GET THE APP</div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 700, color: INK, margin: "0 0 14px", lineHeight: 1.2 }}>
            Add the Switch Leader App to your Home Screen
          </h2>
          <p style={{ fontSize: 15, color: MUTED, margin: "0 0 28px" }}>Takes 10 seconds, and it's how you'll get alerts.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 22, fontSize: 16, color: INK, marginBottom: 32 }}>
            <div>1. Tap the <strong>Share</strong> button at the bottom of Safari.</div>
            <div>2. Choose <strong>Add to Home Screen</strong>.</div>
            <div>3. Tap <strong>Add</strong>, then open the Switch Leader App from the new icon.</div>
          </div>
          <button onClick={() => setShowAddHome(false)} style={{
            background: "none", border: "none", color: MUTED, fontWeight: 700, fontSize: 16,
            textDecoration: "underline", cursor: "pointer", fontFamily: "inherit", alignSelf: "center",
          }}>Close</button>
        </div>
      )}

      {viewingImage && (
        <div style={{
          position: "absolute", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 60,
          display: "flex", flexDirection: "column",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 18px" }}>
            <span style={{ color: "#fff", fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginRight: 12 }}>
              {viewingImage.name}
            </span>
            <button onClick={() => setViewingImage(null)} style={{
              background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer",
              fontFamily: "inherit", padding: 0, lineHeight: 1, flexShrink: 0,
            }}>×</button>
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", overflow: "auto", padding: "0 12px 20px" }}>
            <img src={viewingImage.dataUrl} alt={viewingImage.name} style={{
              maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: 8,
            }} />
          </div>
        </div>
      )}
    </Screen>
  );
}
