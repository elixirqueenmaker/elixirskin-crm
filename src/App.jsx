import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  BarChart3, 
  Settings, 
  PlusCircle, 
  ShieldCheck, 
  Search,
  TrendingUp,
  CreditCard,
  ShoppingBag,
  CheckCircle2,
  Menu,
  X,
  LogOut,
  Package,
  Lock,
  Calendar,
  User,
  Crown,
  Edit2,
  Filter,
  Syringe,
  Sparkles,
  Zap,
  Activity,
  Calculator,
  Trash2,
  Plus,
  Download
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  query, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc
} from 'firebase/firestore';
import { 
  getAuth, 
  signInAnonymously, 
  signInWithCustomToken, 
  onAuthStateChanged 
} from 'firebase/auth';

// --- 🔒 ADMIN PASSWORD SETTING ---
// CHANGE THIS to whatever password you want!
const ADMIN_PASSWORD = "1234"; 

// --- CONFIGURATION ---
// ⚠️ IMPORTANT: If running locally, REPLACE the 'firebaseConfig' object below with your actual keys from Firebase Console!
let firebaseConfig = {
  apiKey: "AIzaSyBpPMUxq-kBD-hQhvvilD6Wx_7hvkGiepQ",
  authDomain: "elixirskin-crm.firebaseapp.com",
  projectId: "elixirskin-crm",
  storageBucket: "elixirskin-crm.firebasestorage.app",
  messagingSenderId: "979659640667",
  appId: "1:979659640667:web:7b225fb7d36f2a78c2947e"
};

try {
  // Checks if we are in the Canvas/Preview environment
  if (typeof __firebase_config !== 'undefined') {
    firebaseConfig = JSON.parse(__firebase_config);
  }
} catch (e) {
  console.error("Firebase Config Error:", e);
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'elixirskin-guatemala';

// --- CONSTANTS ---
const TREATMENTS = [
  "Botulinum Toxin", 
  "Hyaluronic Acid", 
  "Bio-stimulator", 
  "Facial Cleansing", 
  "Laser Therapy",
  "Chemical Peel",
  "Microneedling",
  "Mesotherapy"
];

const INTEREST_KEYS = [
  'injectables', 
  'skincare', 
  'laser', 
  'body', 
  'mesotherapy'
];

// --- TRANSLATIONS DATA ---
const translations = {
  en: {
    // Portal
    welcome: "Welcome to Elixir Skin",
    intake: "Client Registration",
    fullName: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    dob: "Date of Birth",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    allergies: "Known Allergies",
    conditions: "Medical Conditions",
    interestsLabel: "Areas of Interest",
    marketing: "I agree to receive personalized offers.",
    consentTitle: "Informed Consent for Injectables",
    consentBody: "I understand that treatments like Botulinum Toxin or Hyaluronic Acid may have side effects including swelling, bruising, or allergic reactions. I confirm I have discussed the procedure with my specialist.",
    signHere: "Sign Here",
    submit: "Complete Registration",
    success: "Thank you! Your information has been registered.",
    registerAnother: "Register another person",
    
    // Interests
    int_injectables: "Injectables",
    int_skincare: "Skin Care & Facials",
    int_laser: "Laser Treatments",
    int_body: "Body Contouring",
    int_mesotherapy: "Mesotherapy",

    // Admin
    dashboard: "Master Dashboard",
    patients: "Customers",
    analytics: "Analytics",
    treatmentPopularity: "Treatment Popularity",
    weeklyRevenue: "Total Revenue",
    upsellMenu: "Inventory", 
    productLabel: "Purchased Product", 
    search: "Search by name, treatment...",
    addVisit: "Log Visit",
    price: "Total Paid",
    treatmentPrice: "Treatment Price",
    productPrice: "Product Price",
    total: "Total",
    treatment: "Treatment",
    analysis: "Facial Analysis Done?",
    nextAppt: "Next Appointment",
    exit: "Exit Admin",
    menu: "Menu",
    acquisition: "Acquisition",
    optIns: "Opt-ins",
    visits: "Visits",
    lastTreatment: "Last Treatment",
    totalSpent: "Total LTV",
    actions: "Actions",
    noHistory: "No history found",
    none: "None",
    saveRecord: "Save Visit Record",
    topService: "Top Service",
    inventoryList: "Product Inventory",
    stock: "Stock",
    sold: "Sold",
    addProduct: "Add Product",
    edit: "Edit",
    save: "Save",
    enterPass: "Enter Access Code",
    accessDenied: "Access Denied",
    login: "Login",
    rank: "Status",
    history: "Clinical History",
    upcomingBirthdays: "Upcoming Birthdays (30 Days)",
    filterDate: "Filter by Date",
    productName: "Product Name",
    confirmDelete: "Delete",
    requiredFields: "* Required fields",
    productRevenue: "Product Rev",
    addItem: "Add Item",
    removeItem: "Remove",
    addTreatment: "Add Treatment",
    addProductBtn: "Add Product",
    selectTreatment: "Select Treatment",
    selectProduct: "Select Product",
    export: "Export CSV",
    exportSuccess: "Export Successful",
    editPatient: "Edit Patient",
    deleteConfirm: "Are you sure you want to delete this patient? This cannot be undone.",
    processing: "Processing..."
  },
  es: {
    // Portal
    welcome: "Bienvenido a Elixir Skin",
    intake: "Registro de Clientes",
    fullName: "Nombre Completo",
    email: "Correo Electrónico",
    phone: "Número de Teléfono",
    dob: "Fecha de Nacimiento",
    age: "Edad",
    gender: "Género",
    male: "Masculino",
    female: "Femenino",
    other: "Otro",
    allergies: "Alergias Conocidas",
    conditions: "Condiciones Médicas",
    interestsLabel: "Áreas de Interés",
    marketing: "Acepto recibir ofertas personalizadas.",
    consentTitle: "Consentimiento Informado para Inyectables",
    consentBody: "Entiendo que los tratamientos como la Toxina Botulínica o el Ácido Hialurónico pueden tener efectos secundarios como hinchazón, hematomas o reacciones alérgicas. Confirmo que he discutido el procedimiento con mi especialista.",
    signHere: "Firme Aquí",
    submit: "Completar Registro",
    success: "¡Gracias! Su información ha sido registrada.",
    registerAnother: "Registrar a otra persona",

    // Interests
    int_injectables: "Inyectables",
    int_skincare: "Cuidado de la Piel / Faciales",
    int_laser: "Tratamientos Láser",
    int_body: "Contorno Corporal",
    int_mesotherapy: "Mesoterapia",

    // Admin
    dashboard: "Panel Maestro",
    patients: "Clientes",
    analytics: "Analítica",
    treatmentPopularity: "Popularidad de Tratamientos",
    weeklyRevenue: "Ingresos Totales",
    upsellMenu: "Inventario",
    productLabel: "Producto Comprado",
    search: "Buscar por nombre, tratamiento...",
    addVisit: "Registrar Visita",
    price: "Total Pagado",
    treatmentPrice: "Precio Tratamiento",
    productPrice: "Precio Producto",
    total: "Total",
    treatment: "Tratamiento",
    analysis: "¿Análisis Facial Realizado?",
    nextAppt: "Próxima Cita",
    exit: "Salir del Admin",
    menu: "Menú",
    acquisition: "Adquisición",
    optIns: "Suscritos",
    visits: "Visitas",
    lastTreatment: "Último Tratamiento",
    totalSpent: "LTV Total",
    actions: "Acciones",
    noHistory: "Sin historial",
    none: "Ninguno",
    saveRecord: "Guardar Visita",
    topService: "Servicio Top",
    inventoryList: "Inventario de Productos",
    stock: "Stock",
    sold: "Vendidos",
    addProduct: "Agregar Producto",
    edit: "Editar",
    save: "Guardar",
    enterPass: "Ingrese Código de Acceso",
    accessDenied: "Acceso Denegado",
    login: "Entrar",
    rank: "Estatus",
    history: "Historial Clínico",
    upcomingBirthdays: "Cumpleaños Próximos (30 Días)",
    filterDate: "Filtrar por Fecha",
    productName: "Nombre del Producto",
    confirmDelete: "Borrar",
    requiredFields: "* Campos obligatorios",
    productRevenue: "Ingreso Productos",
    addItem: "Agregar Ítem",
    removeItem: "Quitar",
    addTreatment: "Agregar Tratamiento",
    addProductBtn: "Agregar Producto",
    selectTreatment: "Seleccionar Tratamiento",
    selectProduct: "Seleccionar Producto",
    export: "Exportar CSV",
    exportSuccess: "Exportación Exitosa",
    editPatient: "Editar Paciente",
    deleteConfirm: "¿Está seguro de eliminar este paciente? Esta acción no se puede deshacer.",
    processing: "Procesando..."
  },
  kr: {
    // Portal
    welcome: "Elixir Skin에 오신 것을 환영합니다",
    intake: "고객 등록 카드",
    fullName: "성함",
    email: "이메일 주소",
    phone: "연락처",
    dob: "생년월일",
    age: "나이",
    gender: "성별",
    male: "남성",
    female: "여성",
    other: "기타",
    allergies: "알레르기 유무",
    conditions: "현재 건강 상태",
    interestsLabel: "관심 시술 분야",
    marketing: "마케팅 정보 수신에 동의합니다.",
    consentTitle: "쁘띠 시술 동의서",
    consentBody: "보툴리눔 톡신 또는 히알루론산과 같은 시술은 부기, 멍 또는 알레르기 반응을 포함한 부작용이 발생할 수 있음을 이해합니다. 전문의와 절차에 대해 충분히 상담하였음을 확인합니다.",
    signHere: "서명",
    submit: "등록 완료",
    success: "감사합니다! 정보가 성공적으로 등록되었습니다.",
    registerAnother: "다른 고객 등록하기",

    // Interests
    int_injectables: "쁘띠 시술 (보톡스/필러)",
    int_skincare: "스킨케어 & 페이셜",
    int_laser: "레이저 리프팅",
    int_body: "바디 컨투어링",
    int_mesotherapy: "메조테라피",

    // Admin
    dashboard: "마스터 대시보드",
    patients: "고객 관리",
    analytics: "통계 분석",
    treatmentPopularity: "인기 시술",
    weeklyRevenue: "총 매출",
    upsellMenu: "재고 관리", // Inventory Management
    productLabel: "구매 제품", // Purchased Product
    search: "이름 또는 시술명 검색...",
    addVisit: "방문 기록",
    price: "총 결제액",
    treatmentPrice: "시술 비용",
    productPrice: "제품 비용",
    total: "합계",
    treatment: "시술 내용",
    analysis: "얼굴 분석 완료",
    nextAppt: "다음 예약일",
    exit: "관리자 종료",
    menu: "메뉴",
    acquisition: "신규 유입",
    optIns: "마케팅 동의",
    visits: "방문 수",
    lastTreatment: "최근 시술",
    totalSpent: "총 지출액 (LTV)",
    actions: "관리",
    noHistory: "기록 없음",
    none: "없음",
    saveRecord: "기록 저장",
    topService: "인기 서비스",
    inventoryList: "제품 재고 목록",
    stock: "재고",
    sold: "판매량",
    addProduct: "제품 추가",
    edit: "수정",
    save: "저장",
    enterPass: "관리자 코드 입력",
    accessDenied: "접근 거부",
    login: "로그인",
    rank: "등급",
    history: "진료 내역",
    upcomingBirthdays: "다가오는 생일 (30일 내)",
    filterDate: "날짜 필터",
    productName: "제품명",
    confirmDelete: "삭제",
    requiredFields: "* 필수 입력 항목",
    productRevenue: "제품 매출",
    addItem: "추가",
    removeItem: "삭제",
    addTreatment: "시술 추가",
    addProductBtn: "제품 추가",
    selectTreatment: "시술 선택",
    selectProduct: "제품 선택",
    export: "CSV 내보내기",
    exportSuccess: "내보내기 완료",
    editPatient: "고객 정보 수정",
    deleteConfirm: "정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    processing: "처리 중..."
  }
};

// --- HELPER FUNCTIONS ---
const getRank = (spent) => {
  if (spent >= 10000) return { label: 'VIP', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' };
  if (spent >= 5000) return { label: 'GOLD', color: 'bg-amber-100 text-amber-800 border-amber-200' };
  if (spent >= 1000) return { label: 'SILVER', color: 'bg-slate-100 text-slate-800 border-slate-200' };
  return { label: 'NORMAL', color: 'bg-white text-slate-500 border-slate-100' };
};

// Safe date parser to prevent crashes
const safeDate = (dateStr) => {
  try {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? '' : d.toLocaleDateString();
  } catch (e) {
    return '';
  }
};

const calculateAge = (dob) => {
  if (!dob) return '';
  const diff = Date.now() - new Date(dob).getTime();
  if (isNaN(diff)) return ''; // Safety check
  const ageDate = new Date(diff); 
  return Math.abs(ageDate.getUTCFullYear() - 1970);
};

const convertArrayToCSV = (arr) => {
  if (!arr || !arr.length) return;
  const separator = ',';
  const keys = Object.keys(arr[0]);
  const csvContent =
    keys.join(separator) +
    '\n' +
    arr.map(row => {
      return keys.map(k => {
        let cell = row[k] === null || row[k] === undefined ? '' : row[k];
        cell = cell instanceof Date ? cell.toLocaleString() : cell.toString().replace(/"/g, '""');
        if (cell.search(/("|,|\n)/g) >= 0) cell = `"${cell}"`;
        return cell;
      }).join(separator);
    }).join('\n');
  return csvContent;
};

const downloadCSV = (data, filename) => {
  const csv = convertArrayToCSV(data);
  if (!csv) return;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};


// --- MAIN COMPONENT ---
export default function App() {
  const [view, setView] = useState('portal'); 
  const [adminTab, setAdminTab] = useState('patients'); 
  const [lang, setLang] = useState('es'); 
  const [user, setUser] = useState(null);
  const [patients, setPatients] = useState([]);
  const [inventory, setInventory] = useState([]);
  
  // Auth & Security
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); // Double-click protection
  
  // Forms & Modals
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [editingPatientData, setEditingPatientData] = useState(null); // For "Edit Patient" Modal
  
  // -- NEW VISIT FORM STATE --
  const [visitTreatments, setVisitTreatments] = useState([{ name: '', price: 0 }]);
  const [visitProducts, setVisitProducts] = useState([]); // Empty by default
  const [visitNextAppt, setVisitNextAppt] = useState('');

  // viewPatientId stores ID to fetch live data (reactive), instead of stale object
  const [viewPatientId, setViewPatientId] = useState(null); 
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState([]);
  
  // Filters & Analytics
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ 
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0], 
    end: new Date().toISOString().split('T')[0] 
  });
  
  // Inventory Edit
  const [editingProduct, setEditingProduct] = useState(null);

  const t = translations[lang];

  // Derive active patient detail object from live state
  const viewPatientDetails = useMemo(() => {
    return patients.find(p => p.id === viewPatientId) || null;
  }, [patients, viewPatientId]);

  // Calculate dynamic total for modal
  const modalTotal = useMemo(() => {
    const tTotal = visitTreatments.reduce((acc, curr) => acc + Number(curr.price || 0), 0);
    const pTotal = visitProducts.reduce((acc, curr) => acc + Number(curr.price || 0), 0);
    return tTotal + pTotal;
  }, [visitTreatments, visitProducts]);

  // --- FIREBASE INIT ---
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Auth Init Error:", err);
      }
    };
    initAuth();
    onAuthStateChanged(auth, setUser);
  }, []);

  // --- DATA SYNC ---
  useEffect(() => {
    if (!user) return;
    
    // Sync Patients
    const qP = query(collection(db, 'artifacts', appId, 'public', 'data', 'patients'));
    const unsubP = onSnapshot(qP, (snap) => {
      setPatients(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (error) => console.error("Patients Sync Error:", error));

    // Sync Inventory
    const qI = query(collection(db, 'artifacts', appId, 'public', 'data', 'inventory'));
    const unsubI = onSnapshot(qI, (snap) => {
      const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      if (items.length === 0) seedInventory();
      else setInventory(items);
    }, (error) => console.error("Inventory Sync Error:", error));

    return () => { unsubP(); unsubI(); };
  }, [user]);

  const seedInventory = async () => {
    try {
      const defaults = [
        { name: "Post-Treatment Cream", price: 250, stock: 45, sold: 0 },
        { name: "Sunscreen SPF 50+", price: 180, stock: 32, sold: 0 },
        { name: "Collagen Supplements", price: 350, stock: 18, sold: 0 }
      ];
      for (const item of defaults) {
        await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'inventory'), item);
      }
    } catch (e) {
      console.error("Seed Error:", e);
    }
  };

  // --- HANDLERS ---
  const handleIntakeSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const fd = new FormData(e.target);
    const interests = selectedInterests;
    
    const data = {
      name: fd.get('name'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      dob: fd.get('dob'),
      gender: fd.get('gender'),
      allergies: fd.get('allergies'),
      conditions: fd.get('conditions'),
      interests: interests,
      marketing: fd.get('marketing') === 'on',
      consentSigned: interests.includes('injectables'),
      registeredAt: new Date().toISOString(),
      visits: [],
      lastLanguage: lang
    };

    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'patients'), data);
      setFormSubmitted(true);
      setSelectedInterests([]);
    } catch (error) {
      console.error("Registration Error:", error);
      alert("Error saving registration. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // New Visit Form Handlers
  const addTreatmentRow = () => setVisitTreatments([...visitTreatments, { name: '', price: 0 }]);
  const removeTreatmentRow = (idx) => setVisitTreatments(visitTreatments.filter((_, i) => i !== idx));
  const updateTreatmentRow = (idx, field, value) => {
    const newRows = visitTreatments.map((row, i) => 
      i === idx ? { ...row, [field]: value } : row
    );
    setVisitTreatments(newRows);
  };

  const addProductRow = () => setVisitProducts([...visitProducts, { name: '', price: 0 }]);
  const removeProductRow = (idx) => setVisitProducts(visitProducts.filter((_, i) => i !== idx));
  const updateProductRow = (idx, name) => {
    const prod = inventory.find(i => i.name === name);
    const newRows = visitProducts.map((row, i) => 
      i === idx ? { ...row, name: name, price: prod ? prod.price : 0 } : row
    );
    setVisitProducts(newRows);
  };

  const logVisit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!selectedPatient) return; // Guard against null patient
    
    setIsSubmitting(true);
    try {
      const patientRef = doc(db, 'artifacts', appId, 'public', 'data', 'patients', selectedPatient.id);
      const patient = patients.find(p => p.id === selectedPatient.id);
      
      if (!patient) throw new Error("Patient not found in memory");

      // 1. Filter out empty entries
      const validTreatments = visitTreatments.filter(t => t.name !== '');
      const validProducts = visitProducts.filter(p => p.name !== '');

      // 2. Update Inventory for ALL products sold
      for (const pItem of validProducts) {
        const prod = inventory.find(i => i.name === pItem.name);
        if (prod) {
          const prodRef = doc(db, 'artifacts', appId, 'public', 'data', 'inventory', prod.id);
          await updateDoc(prodRef, { stock: prod.stock - 1, sold: (prod.sold || 0) + 1 });
        }
      }

      const tTotal = validTreatments.reduce((sum, t) => sum + Number(t.price), 0);
      const pTotal = validProducts.reduce((sum, p) => sum + Number(p.price), 0);
      const totalVisitPrice = tTotal + pTotal;

      const newVisit = { 
        // Main identifier for legacy analytics
        treatment: validTreatments.length > 0 ? validTreatments[0].name : (validProducts.length > 0 ? 'Product Purchase' : 'Consultation'),
        
        // New Structure
        treatments: validTreatments,
        products: validProducts,
        
        // Financials
        treatmentPrice: tTotal,
        productPrice: pTotal,
        totalPrice: totalVisitPrice,
        price: totalVisitPrice, // Legacy support
        
        nextAppt: visitNextAppt,
        date: new Date().toISOString() 
      };

      const updatedVisits = [...(patient.visits || []), newVisit];
      await updateDoc(patientRef, { visits: updatedVisits });
      
      // Reset Form
      setSelectedPatient(null);
      setVisitTreatments([{ name: '', price: 0 }]);
      setVisitProducts([]);
      setVisitNextAppt('');
    } catch (error) {
      console.error("Log Visit Error:", error);
      alert("Error logging visit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProductSave = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      const data = {
        name: fd.get('name'),
        price: Number(fd.get('price')),
        stock: Number(fd.get('stock')),
        sold: editingProduct?.id ? editingProduct.sold : 0
      };

      if (editingProduct?.id) {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'inventory', editingProduct.id), data);
      } else {
        await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'inventory'), data);
      }
      setEditingProduct(null);
    } catch (error) {
      console.error("Product Save Error:", error);
      alert("Error saving product.");
    }
  };

  // --- PATIENT MANAGEMENT HANDLERS ---
  const handleDeletePatient = async (patientId) => {
    if (window.confirm(t.deleteConfirm)) {
      try {
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'patients', patientId));
      } catch (error) {
        console.error("Delete Error:", error);
        alert("Error deleting patient.");
      }
    }
  };

  const handleUpdatePatient = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      const updatedData = {
        name: fd.get('name'),
        email: fd.get('email'),
        phone: fd.get('phone'),
        dob: fd.get('dob'),
        allergies: fd.get('allergies')
      };
      
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'patients', editingPatientData.id), updatedData);
      setEditingPatientData(null);
    } catch (error) {
      console.error("Update Error:", error);
      alert("Error updating patient.");
    }
  };
  
  // -- EXPORT HANDLERS --
  const handleExportPatients = () => {
    const data = patients.map(p => {
       const totalSpent = p.visits?.reduce((sum, v) => sum + (Number(v.totalPrice) || Number(v.price) || 0), 0) || 0;
       return {
         Name: p.name,
         Email: p.email,
         Phone: p.phone,
         Gender: p.gender,
         DOB: p.dob,
         Registered: safeDate(p.registeredAt),
         TotalVisits: p.visits?.length || 0,
         TotalLTV: totalSpent
       };
    });
    downloadCSV(data, `aesthetica_patients_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportInventory = () => {
    const data = inventory.map(i => ({
      Product: i.name,
      Price: i.price,
      Stock: i.stock,
      Sold: i.sold || 0,
      Revenue: (i.sold || 0) * i.price
    }));
    downloadCSV(data, `aesthetica_inventory_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportAnalytics = () => {
    const start = new Date(dateRange.start).getTime();
    const end = new Date(dateRange.end).getTime() + 86400000;
    
    const transactions = [];
    patients.forEach(p => {
      p.visits?.forEach(v => {
        const vDate = new Date(v.date).getTime();
        if (vDate >= start && vDate <= end) {
           if (v.treatments) {
             v.treatments.forEach(tr => {
               transactions.push({
                 Date: safeDate(v.date),
                 Patient: p.name,
                 Type: 'Treatment',
                 Item: tr.name,
                 Price: tr.price
               });
             });
           }
           if (v.products) {
             v.products.forEach(pr => {
               transactions.push({
                 Date: safeDate(v.date),
                 Patient: p.name,
                 Type: 'Product',
                 Item: pr.name,
                 Price: pr.price
               });
             });
           }
           if (!v.treatments && !v.products) {
              transactions.push({
                 Date: safeDate(v.date),
                 Patient: p.name,
                 Type: 'Legacy Visit',
                 Item: v.treatment,
                 Price: v.price
               });
           }
        }
      });
    });
    downloadCSV(transactions, `aesthetica_ledger_${dateRange.start}_${dateRange.end}.csv`);
  };

  // --- ANALYTICS LOGIC ---
  const filteredPatientsForStats = useMemo(() => {
    return patients.filter(p => {
      const term = searchTerm.toLowerCase();
      if (!term) return true;
      const nameMatch = p.name?.toLowerCase().includes(term);
      const treatmentMatch = p.visits?.some(v => {
        if (v.treatments) {
          return v.treatments.some(t => t.name && t.name.toLowerCase().includes(term));
        }
        return v.treatment && v.treatment.toLowerCase().includes(term);
      });
      return nameMatch || treatmentMatch;
    });
  }, [patients, searchTerm]);

  const stats = useMemo(() => {
    const start = new Date(dateRange.start).getTime();
    const end = new Date(dateRange.end).getTime() + 86400000;

    let revenue = 0;
    let productRevenue = 0;
    let treatmentCounts = {};
    let productCounts = {};

    filteredPatientsForStats.forEach(p => {
      p.visits?.forEach(v => {
        const vDate = new Date(v.date).getTime();
        if (vDate >= start && vDate <= end) {
          const total = Number(v.totalPrice) || Number(v.price) || 0;
          revenue += total;
          if (v.productPrice) productRevenue += Number(v.productPrice);

          if (v.treatments && Array.isArray(v.treatments)) {
            v.treatments.forEach(t => {
              if (t.name) treatmentCounts[t.name] = (treatmentCounts[t.name] || 0) + 1;
            });
          } else if (v.treatment && v.treatment !== 'Product Purchase') {
            treatmentCounts[v.treatment] = (treatmentCounts[v.treatment] || 0) + 1;
          }

          if (v.products && Array.isArray(v.products)) {
             v.products.forEach(prod => {
               if (prod.name) productCounts[prod.name] = (productCounts[prod.name] || 0) + 1;
             });
          } else if (v.upsell) {
            productCounts[v.upsell] = (productCounts[v.upsell] || 0) + 1;
          }
        }
      });
    });

    return {
      revenue,
      productRevenue,
      treatments: Object.entries(treatmentCounts).sort((a, b) => b[1] - a[1]),
      products: Object.entries(productCounts).sort((a, b) => b[1] - a[1])
    };
  }, [filteredPatientsForStats, dateRange]);

  const upcomingBirthdays = useMemo(() => {
    const today = new Date();
    const nextMonth = new Date();
    nextMonth.setDate(today.getDate() + 30);
    
    return patients.filter(p => {
      if (!p.dob) return false;
      const dob = new Date(p.dob);
      const thisYearBday = new Date(today.getFullYear(), dob.getUTCMonth(), dob.getUTCDate());
      return thisYearBday >= today && thisYearBday <= nextMonth;
    }).sort((a, b) => new Date(a.dob).getMonth() - new Date(b.dob).getMonth());
  }, [patients]);

  // --- RENDER HELPERS ---
  const LanguageSwitcher = () => (
    <div className="flex gap-2 mb-4">
      {['en', 'es', 'kr'].map(l => (
        <button key={l} onClick={() => setLang(l)} className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === l ? 'bg-slate-800 text-white shadow-lg' : 'bg-slate-100 text-slate-500'}`}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  const toggleInterest = (id) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // --- LOGIN GATE ---
  if (view === 'admin' && !adminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 w-full max-w-sm text-center shadow-2xl">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="text-slate-900" size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-6">{t.enterPass}</h2>
          <input 
            type="password" 
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            className="w-full text-center text-2xl tracking-widest p-3 border-2 border-slate-200 rounded-xl mb-4 focus:border-slate-900 outline-none"
            maxLength={6}
          />
          <button 
            onClick={() => {
              if (passwordInput === ADMIN_PASSWORD) {
                setAdminAuthenticated(true);
                setPasswordInput(''); // Clear password on success
              } else {
                alert(t.accessDenied);
              }
            }}
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black"
          >
            {t.login}
          </button>
          <button onClick={() => setView('portal')} className="mt-4 text-slate-400 text-sm underline">{t.exit}</button>
        </div>
      </div>
    );
  }

  // --- PATIENT PORTAL ---
  if (view === 'portal') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 font-sans">
        <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 my-8">
          <div className="bg-slate-900 p-8 text-center relative">
            <button onClick={() => { setPasswordInput(''); setView('admin'); }} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
              <Settings size={20} />
            </button>
            <h1 className="text-white text-3xl font-light tracking-tight">{t.welcome}</h1>
            <p className="text-slate-400 mt-2">{t.intake}</p>
          </div>

          <div className="p-8">
            <LanguageSwitcher />

            {formSubmitted ? (
              <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-2xl font-semibold text-slate-800">{t.success}</h2>
                <button 
                  onClick={() => { setFormSubmitted(false); window.scrollTo(0,0); }}
                  className="mt-8 text-slate-500 underline underline-offset-4 hover:text-slate-800"
                >
                  {t.registerAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleIntakeSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.fullName} *</label>
                    <input name="name" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.email}</label>
                    <input name="email" type="email" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.phone} *</label>
                    <input name="phone" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.dob} *</label>
                    <input name="dob" type="date" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.gender} *</label>
                    <select name="gender" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                      <option value="female">{t.female}</option>
                      <option value="male">{t.male}</option>
                      <option value="other">{t.other}</option>
                    </select>
                  </div>
                </div>

                <div>
                   <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.interestsLabel}</label>
                   <div className="grid grid-cols-2 gap-3">
                      {INTEREST_KEYS.map(key => (
                        <div 
                          key={key}
                          onClick={() => toggleInterest(key)}
                          className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${selectedInterests.includes(key) ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-100 hover:border-slate-300'}`}
                        >
                          <span className="text-sm font-bold">{t[`int_${key}`]}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.allergies}</label>
                    <textarea name="allergies" rows="2" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.conditions}</label>
                    <textarea name="conditions" rows="2" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                  </div>
                </div>

                {selectedInterests.includes('injectables') && (
                  <div className="bg-red-50 p-6 rounded-2xl border border-red-100 animate-in slide-in-from-top-4">
                    <h3 className="text-red-900 font-bold mb-2 flex items-center gap-2">
                      <ShieldCheck size={18} /> {t.consentTitle}
                    </h3>
                    <p className="text-sm text-red-700 leading-relaxed mb-4">
                      {t.consentBody}
                    </p>
                    <div className="bg-white border-2 border-dashed border-red-200 rounded-xl h-24 flex items-center justify-center text-red-300 italic text-sm">
                      {t.signHere}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl">
                  <input type="checkbox" name="marketing" id="marketing" className="w-5 h-5 accent-slate-900" />
                  <label htmlFor="marketing" className="text-sm text-slate-600">{t.marketing}</label>
                </div>
                
                <p className="text-xs text-slate-400 italic">{t.requiredFields}</p>

                <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg transform active:scale-95 disabled:opacity-50">
                  {isSubmitting ? t.processing : t.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- ADMIN DASHBOARD ---
  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-400 p-6 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3 text-white">
            <div className="bg-white/10 p-2 rounded-lg">
              <TrendingUp size={24} className="text-indigo-400" />
            </div>
            <span className="font-bold text-lg tracking-tight">VOID CRM</span>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-slate-400 hover:text-white"><X size={24} /></button>
        </div>

        <nav className="space-y-2 flex-1">
          <button onClick={() => setAdminTab('patients')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${adminTab === 'patients' ? 'bg-white/20 text-white' : 'hover:bg-white/5'}`}>
            <Users size={20} /> <span className="font-semibold">{t.patients}</span>
          </button>
          <button onClick={() => setAdminTab('analytics')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${adminTab === 'analytics' ? 'bg-white/20 text-white' : 'hover:bg-white/5'}`}>
            <BarChart3 size={20} /> <span className="font-semibold">{t.analytics}</span>
          </button>
          <button onClick={() => setAdminTab('upsell')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${adminTab === 'upsell' ? 'bg-white/20 text-white' : 'hover:bg-white/5'}`}>
            <ShoppingBag size={20} /> <span className="font-semibold">{t.upsellMenu}</span>
          </button>
        </nav>

        <div className="mt-auto">
          <LanguageSwitcher />
          <button onClick={() => { setAdminAuthenticated(false); setView('portal'); }} className="flex items-center gap-3 p-3 text-sm hover:text-white w-full">
            <LogOut size={18} /> {t.exit}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto w-full">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
           <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 bg-white border border-slate-200 rounded-lg"><Menu size={24} /></button>
            <h1 className="text-3xl font-bold text-slate-900">
               {adminTab === 'patients' && t.patients}
               {adminTab === 'analytics' && t.analytics}
               {adminTab === 'upsell' && t.upsellMenu}
            </h1>
           </div>
           
           <div className="flex gap-4 flex-wrap md:flex-nowrap">
             {/* Search Bar - Global for Patients & Analytics */}
             {adminTab !== 'upsell' && (
                <div className="relative">
                  <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder={t.search}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl w-64 focus:ring-2 focus:ring-slate-900 outline-none"
                  />
                </div>
             )}

             {/* Date Filter */}
             {adminTab !== 'upsell' && (
               <div className="flex gap-2 items-center bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
                  <Calendar size={18} className="text-slate-400 ml-2" />
                  <input 
                    type="date" 
                    value={dateRange.start} 
                    onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                    className="bg-transparent text-sm font-bold text-slate-600 outline-none w-28" 
                  />
                  <span className="text-slate-300">-</span>
                  <input 
                    type="date" 
                    value={dateRange.end} 
                    onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                    className="bg-transparent text-sm font-bold text-slate-600 outline-none w-28" 
                  />
               </div>
             )}
           </div>
        </header>

        {/* --- VIEW: PATIENTS --- */}
        {adminTab === 'patients' && (
          <div className="space-y-6">
            
            {/* Birthday Alert */}
            {upcomingBirthdays.length > 0 && (
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border border-pink-100 flex items-center gap-4">
                 <div className="bg-white p-2 rounded-full shadow-sm text-pink-500"><Crown size={20} /></div>
                 <div className="flex-1">
                   <h3 className="font-bold text-pink-800 text-sm mb-1">{t.upcomingBirthdays}</h3>
                   <div className="flex gap-2 overflow-x-auto">
                     {upcomingBirthdays.map(p => (
                       <span key={p.id} className="text-xs bg-white px-2 py-1 rounded-md text-pink-600 font-medium border border-pink-200 whitespace-nowrap">
                         {p.name} ({new Date(p.dob).getUTCDate()}/{new Date(p.dob).getUTCMonth()+1})
                       </span>
                     ))}
                   </div>
                 </div>
              </div>
            )}

            <div className="flex justify-end">
              <button onClick={handleExportPatients} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900">
                <Download size={16} /> {t.export}
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase">
                     <tr>
                       <th className="p-4">{t.fullName}</th>
                       <th className="p-4">{t.rank}</th>
                       <th className="p-4">{t.totalSpent}</th>
                       <th className="p-4">{t.visits}</th>
                       <th className="p-4">{t.actions}</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {filteredPatientsForStats.map(p => {
                       const totalSpent = p.visits?.reduce((sum, v) => sum + (Number(v.totalPrice) || Number(v.price) || 0), 0) || 0;
                       const rank = getRank(totalSpent);
                       return (
                         <tr key={p.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setViewPatientId(p.id)}>
                           <td className="p-4">
                             <div className="font-bold text-slate-900">{p.name}</div>
                             <div className="text-xs text-slate-400">{p.phone}</div>
                           </td>
                           <td className="p-4">
                             <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${rank.color}`}>
                               {rank.label}
                             </span>
                           </td>
                           <td className="p-4 font-bold text-slate-900">Q {totalSpent.toLocaleString()}</td>
                           <td className="p-4 text-sm text-slate-500">{p.visits?.length || 0}</td>
                           <td className="p-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
                             <button 
                               onClick={() => setSelectedPatient(p)}
                               className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors"
                             >
                               + {t.addVisit}
                             </button>
                             <button 
                               onClick={() => setEditingPatientData(p)}
                               className="p-1.5 text-slate-400 hover:text-slate-700 bg-slate-50 rounded-lg hover:bg-slate-200"
                             >
                               <Edit2 size={16} />
                             </button>
                             <button 
                               onClick={() => handleDeletePatient(p.id)}
                               className="p-1.5 text-slate-400 hover:text-red-600 bg-slate-50 rounded-lg hover:bg-red-50"
                             >
                               <Trash2 size={16} />
                             </button>
                           </td>
                         </tr>
                       );
                     })}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {/* --- VIEW: ANALYTICS --- */}
        {adminTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in">
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm lg:col-span-2">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                     <div className="p-2 bg-green-100 text-green-700 rounded-lg"><CreditCard size={20}/></div>
                     <div>
                       <p className="text-xs font-bold text-slate-400 uppercase">{t.weeklyRevenue}</p>
                       <p className="text-3xl font-bold text-slate-900">Q {stats.revenue.toLocaleString()}</p>
                       {searchTerm && <p className="text-xs text-slate-400 mt-1">Filtered by "{searchTerm}"</p>}
                     </div>
                   </div>
                   <button onClick={handleExportAnalytics} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900">
                      <Download size={16} /> {t.export}
                   </button>
                </div>
             </div>

             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2"><BarChart3 size={18} className="text-indigo-500"/> {t.treatmentPopularity}</h3>
                <div className="space-y-4">
                  {stats.treatments.map(([name, count]) => (
                    <div key={name}>
                       <div className="flex justify-between text-sm mb-1">
                         <span className="font-medium text-slate-700">{name}</span>
                         <span className="text-slate-500 font-bold">{count}</span>
                       </div>
                       <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(count / (stats.treatments[0]?.[1] || 1)) * 100}%` }}></div>
                       </div>
                    </div>
                  ))}
                  {stats.treatments.length === 0 && <p className="text-slate-400 text-sm italic">{t.noHistory}</p>}
                </div>
             </div>

             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                   <h3 className="font-bold text-slate-900 flex items-center gap-2"><Package size={18} className="text-orange-500"/> {t.productLabel} {t.sold}</h3>
                   <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{t.productRevenue}</p>
                      <p className="text-lg font-bold text-slate-900">Q {stats.productRevenue.toLocaleString()}</p>
                   </div>
                </div>
                 <div className="space-y-4">
                  {stats.products.map(([name, count]) => (
                    <div key={name}>
                       <div className="flex justify-between text-sm mb-1">
                         <span className="font-medium text-slate-700">{name}</span>
                         <span className="text-slate-500 font-bold">{count}</span>
                       </div>
                       <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-orange-400 rounded-full" style={{ width: `${(count / (stats.products[0]?.[1] || 1)) * 100}%` }}></div>
                       </div>
                    </div>
                  ))}
                  {stats.products.length === 0 && <p className="text-slate-400 text-sm italic">{t.noHistory}</p>}
                </div>
             </div>
          </div>
        )}

        {/* --- VIEW: INVENTORY --- */}
        {adminTab === 'upsell' && (
          <div>
            <div className="flex justify-end gap-3 mb-6">
               <button onClick={handleExportInventory} className="flex items-center gap-2 px-4 py-2 text-slate-500 font-bold hover:text-slate-900">
                  <Download size={16} /> {t.export}
               </button>
               <button 
                 onClick={() => setEditingProduct({})}
                 className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-transform active:scale-95"
               >
                 <PlusCircle size={18} /> {t.addProduct}
               </button>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase">
                    <tr>
                      <th className="p-4">{t.productName}</th>
                      <th className="p-4">{t.price}</th>
                      <th className="p-4">{t.stock}</th>
                      <th className="p-4">{t.sold}</th>
                      <th className="p-4">{t.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {inventory.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="p-4 font-bold text-slate-800">{item.name}</td>
                        <td className="p-4 text-slate-600">Q {item.price}</td>
                        <td className="p-4 font-bold">
                           <span className={item.stock < 10 ? "text-red-500" : "text-green-600"}>{item.stock}</span>
                        </td>
                        <td className="p-4 text-slate-500">{item.sold || 0}</td>
                        <td className="p-4">
                           <button onClick={() => setEditingProduct(item)} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200 text-slate-600">
                             <Edit2 size={16} />
                           </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- MODALS --- */}
        
        {/* ADD VISIT MODAL */}
        {selectedPatient && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 max-h-[90vh] flex flex-col">
               <div className="p-6 bg-slate-50 border-b flex justify-between items-center shrink-0">
                 <h2 className="text-xl font-bold text-slate-900">{t.addVisit}</h2>
                 <button onClick={() => setSelectedPatient(null)}><X size={24} className="text-slate-400" /></button>
               </div>
               
               <div className="overflow-y-auto flex-1 p-6 space-y-6">
                  {/* TREATMENTS SECTION */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                       <label className="text-xs font-bold uppercase text-slate-400">{t.treatment}</label>
                       <button onClick={addTreatmentRow} className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                         <PlusCircle size={14} /> {t.addTreatment}
                       </button>
                    </div>
                    {visitTreatments.map((item, idx) => (
                      <div key={idx} className="flex gap-2 mb-2 animate-in slide-in-from-left-2">
                         <select 
                           value={item.name}
                           onChange={(e) => updateTreatmentRow(idx, 'name', e.target.value)}
                           className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm"
                         >
                            <option value="">{t.selectTreatment}</option>
                            {TREATMENTS.map(t => <option key={t} value={t}>{t}</option>)}
                         </select>
                         <input 
                           type="number"
                           value={item.price}
                           onChange={(e) => updateTreatmentRow(idx, 'price', e.target.value)}
                           placeholder="Price"
                           className="w-24 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm"
                         />
                         {visitTreatments.length > 1 && (
                           <button onClick={() => removeTreatmentRow(idx)} className="text-slate-400 hover:text-red-500"><Trash2 size={16} /></button>
                         )}
                      </div>
                    ))}
                  </div>

                  {/* PRODUCTS SECTION */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                       <label className="text-xs font-bold uppercase text-slate-400">{t.productLabel}</label>
                       <button onClick={addProductRow} className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                         <PlusCircle size={14} /> {t.addProductBtn}
                       </button>
                    </div>
                    {visitProducts.length === 0 && <p className="text-xs text-slate-300 italic mb-2">No products selected</p>}
                    {visitProducts.map((item, idx) => (
                      <div key={idx} className="flex gap-2 mb-2 animate-in slide-in-from-left-2">
                         <select 
                           value={item.name}
                           onChange={(e) => updateProductRow(idx, e.target.value)}
                           className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm"
                         >
                            <option value="">{t.selectProduct}</option>
                            {inventory.map(i => <option key={i.id} value={i.name}>{i.name} (Stock: {i.stock})</option>)}
                         </select>
                         <div className="w-24 p-3 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-500 flex items-center">
                           Q{item.price}
                         </div>
                         <button onClick={() => removeProductRow(idx)} className="text-slate-400 hover:text-red-500"><Trash2 size={16} /></button>
                      </div>
                    ))}
                  </div>

                  {/* NEXT APPT */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">{t.nextAppt}</label>
                    <input 
                      type="date" 
                      value={visitNextAppt}
                      onChange={(e) => setVisitNextAppt(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                    />
                  </div>
               </div>

               <div className="p-6 border-t bg-slate-50 shrink-0">
                  <div className="flex justify-between items-center mb-4">
                     <span className="font-bold text-slate-500">{t.total}</span>
                     <span className="font-bold text-2xl text-slate-900">Q {modalTotal}</span>
                  </div>
                  <button 
                    onClick={logVisit}
                    disabled={isSubmitting}
                    className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg disabled:opacity-50"
                  >
                    {isSubmitting ? t.processing : t.saveRecord}
                  </button>
               </div>
            </div>
          </div>
        )}

        {/* EDIT PATIENT MODAL */}
        {editingPatientData && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
             <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-6">
               <h2 className="text-xl font-bold text-slate-900 mb-4">{t.editPatient}</h2>
               <form onSubmit={handleUpdatePatient} className="space-y-4">
                  <input name="name" defaultValue={editingPatientData.name} placeholder={t.fullName} className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                  <input name="email" defaultValue={editingPatientData.email} placeholder={t.email} className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                  <input name="phone" defaultValue={editingPatientData.phone} placeholder={t.phone} className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                  <input name="dob" type="date" defaultValue={editingPatientData.dob} className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                  <textarea name="allergies" defaultValue={editingPatientData.allergies} placeholder={t.allergies} rows="2" className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                  
                  <div className="flex gap-2 pt-4">
                    <button type="button" onClick={() => setEditingPatientData(null)} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold">{t.exit}</button>
                    <button type="submit" className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold">{t.save}</button>
                  </div>
               </form>
             </div>
          </div>
        )}

        {/* PATIENT DETAILS MODAL */}
        {viewPatientDetails && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
             <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in slide-in-from-bottom-8">
               <div className="relative bg-slate-900 p-8 flex items-center gap-6">
                  <button onClick={() => setViewPatientId(null)} className="absolute top-4 right-4 text-white/50 hover:text-white"><X size={24} /></button>
                  
                  {/* Avatar - Popping out slightly but contained */}
                  <div className="w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center text-slate-300 border-4 border-slate-800 shrink-0 transform translate-y-8 z-10">
                     <User size={48} />
                  </div>

                  {/* Header Info - High Contrast inside dark area */}
                  <div className="flex-1 text-white">
                     <h2 className="text-3xl font-bold tracking-tight mb-2">{viewPatientDetails.name}</h2>
                     <div className="flex items-center gap-3 text-indigo-200 text-sm font-medium">
                        <span className="bg-white/10 px-2 py-1 rounded-md">{viewPatientDetails.gender}</span>
                        <span>•</span>
                        <span>{calculateAge(viewPatientDetails.dob)} {t.age}</span>
                        <span className="ml-auto">
                           {(() => {
                              const spent = viewPatientDetails.visits?.reduce((s, v) => s + (Number(v.totalPrice) || Number(v.price) || 0), 0) || 0;
                              const rank = getRank(spent);
                              return <span className={`px-3 py-1 rounded-full text-xs font-bold text-slate-900 ${rank.color}`}>{rank.label}</span>
                           })()}
                        </span>
                     </div>
                  </div>
               </div>
               
               <div className="mt-8 p-8 grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
                  <div>
                    <h3 className="font-bold text-slate-900 uppercase text-xs mb-4 border-b pb-2 flex justify-between items-center">
                      {t.history}
                    </h3>
                    <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                       {/* History Header Row */}
                       <div className="flex gap-4 text-[10px] font-bold text-slate-400 uppercase px-1">
                          <div className="w-20">Date</div>
                          <div className="flex-1">Details</div>
                          <div className="w-16 text-right">Paid</div>
                       </div>

                       {viewPatientDetails.visits?.slice().reverse().map((v, i) => (
                         <div key={i} className="flex gap-4 items-start bg-slate-50 p-2 rounded-lg border border-slate-100">
                            <div className="text-xs font-medium text-slate-500 w-20">
                              {safeDate(v.date)}
                            </div>
                            <div className="flex-1 space-y-1">
                               {/* Render Treatments Array or Legacy Treatment */}
                               {v.treatments && Array.isArray(v.treatments) ? (
                                  v.treatments.map((tr, idx) => (
                                    <p key={idx} className="font-bold text-slate-800 text-sm flex items-center gap-1">
                                      <Sparkles size={12}/> {tr.name} <span className="text-xs text-slate-400 font-normal">({tr.price})</span>
                                    </p>
                                  ))
                               ) : (
                                  <p className="font-bold text-slate-800 text-sm flex items-center gap-1">
                                    <Sparkles size={12}/> {v.treatment}
                                  </p>
                               )}

                               {/* Render Products Array or Legacy Upsell */}
                               {v.products && Array.isArray(v.products) ? (
                                  v.products.map((pr, idx) => (
                                    <p key={idx} className="text-xs text-orange-600 flex items-center gap-1 font-medium">
                                      <ShoppingBag size={10} /> + {pr.name} ({pr.price})
                                    </p>
                                  ))
                               ) : v.upsell ? (
                                  <p className="text-xs text-orange-600 flex items-center gap-1 font-medium">
                                    <ShoppingBag size={10} /> + {v.upsell}
                                  </p>
                               ) : null}
                            </div>
                            <div className="w-16 text-right text-sm font-bold text-slate-900">
                               Q{(Number(v.totalPrice) || Number(v.price) || 0).toLocaleString()}
                            </div>
                         </div>
                       ))}
                       {(!viewPatientDetails.visits || viewPatientDetails.visits.length === 0) && <p className="text-slate-400 italic text-sm text-center py-4">{t.noHistory}</p>}
                    </div>
                  </div>
                  <div className="space-y-6">
                     <div>
                        <h3 className="font-bold text-slate-900 uppercase text-xs mb-2">{t.allergies}</h3>
                        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-xl border border-red-100">{viewPatientDetails.allergies || t.none}</p>
                     </div>
                     <div>
                        <h3 className="font-bold text-slate-900 uppercase text-xs mb-2">{t.interestsLabel}</h3>
                        <div className="flex flex-wrap gap-2">
                           {viewPatientDetails.interests?.map(key => (
                             <span key={key} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-lg font-medium">{t[`int_${key}`] || key}</span>
                           ))}
                        </div>
                     </div>
                     <div>
                        <h3 className="font-bold text-slate-900 uppercase text-xs mb-2">{t.phone}</h3>
                        <p className="text-sm text-slate-600">{viewPatientDetails.phone}</p>
                     </div>
                     <div className="pt-8 border-t">
                        <h3 className="font-bold text-slate-900 uppercase text-xs mb-2">{t.totalSpent}</h3>
                        <p className="text-3xl font-bold text-slate-900">
                          Q {viewPatientDetails.visits?.reduce((acc, v) => acc + (Number(v.totalPrice) || Number(v.price) || 0), 0).toLocaleString()}
                        </p>
                     </div>
                  </div>
               </div>
             </div>
          </div>
        )}

        {/* INVENTORY EDIT MODAL */}
        {editingProduct && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
             <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl">
                <h3 className="font-bold text-slate-900 text-lg mb-4">{editingProduct.id ? t.edit : t.addProduct}</h3>
                <form onSubmit={handleProductSave} className="space-y-4">
                   <input name="name" defaultValue={editingProduct.name} placeholder={t.productName} required className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                   <input name="price" type="number" defaultValue={editingProduct.price} placeholder={t.price} required className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                   <input name="stock" type="number" defaultValue={editingProduct.stock} placeholder={t.stock} required className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                   <div className="flex gap-2 pt-4">
                      <button type="button" onClick={() => setEditingProduct(null)} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold">{t.exit}</button>
                      <button type="submit" className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold">{t.save}</button>
                   </div>
                </form>
             </div>
          </div>
        )}

      </main>
    </div>
  );
}