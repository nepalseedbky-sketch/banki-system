const SESSION_KEY = "banki-admin-session";
const ACCOUNTING_SETTINGS_KEY = "banki-accounting-settings-fresh-start";
const COMPANY_SESSION_KEY = "banki-company-session";
const DELETE_TRANSACTION_PASSWORD = "YKB123";
const LOGIN_ID = "admin";
const LOGIN_PASSWORD = "WFSC123";
const COMPANIES = {
  "white-feathers": {
    name: "White Feathers Saving and Credit Cooperative Society",
    shortName: "White Feathers",
    logo: "assets/white-feather-logo.png",
    loginLogo: "assets/white-feather-logo-blue-gold.png"
  },
  "hamro-lagani-kosh": {
    name: "Hamro Lagani Kosh Saving and Credit Cooperative Society",
    shortName: "Hamro Lagani Kosh",
    logo: "",
    loginLogo: ""
  }
};
const USERS = {
  admin: { password: "WFSC123", role: "admin", label: "Admin", companies: ["white-feathers", "hamro-lagani-kosh"] },
  user: { password: "WFUSER123", role: "user", label: "User", companies: ["white-feathers"] },
  suyog: { password: "suyogmaharjan", role: "user", label: "Suyog Maharjan", companies: ["white-feathers"] },
  nikita: { password: "nikitanakarmi", role: "user", label: "Nikita Nakarmi", companies: ["white-feathers"] },
  pratima: { password: "pratimaawale", role: "user", label: "Pratima Awale", companies: ["hamro-lagani-kosh"] },
  suman: { password: "sumanbastola", role: "user", label: "Suman Bastola", companies: ["hamro-lagani-kosh"] }
};

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `banki-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

function selectedCompanyKey() {
  const saved = sessionStorage.getItem(COMPANY_SESSION_KEY) || document.querySelector("#companySelect")?.value || "white-feathers";
  return COMPANIES[saved] ? saved : "white-feathers";
}

function currentCompany() {
  return COMPANIES[selectedCompanyKey()] || COMPANIES["white-feathers"];
}

function companyApiUrl(path = "/api/data") {
  return `${path}?company=${encodeURIComponent(selectedCompanyKey())}`;
}

function hamroStarterData() {
  const names = [
    "Bikey Rai/Maharjan",
    "Suman Bastola",
    "Roman Prajapati",
    "Suneel Lama",
    "Raju Shrestha",
    "Pratima Awale",
    "Manika Maharjan",
    "Niraj Joshi",
    "Amit Shakya",
    "Sishan Maharjan",
    "Rohan Bajracharya",
    "Sujit Dhaugoda",
    "Anju Budhathoki"
  ];
  return {
    ...cloneData(starterData),
    customers: names.map((name, index) => ({
      id: `hamro-member-${String(index + 1).padStart(3, "0")}`,
      name,
      account: `HLK-2026-${String(index + 1).padStart(4, "0")}`,
      deposits: 0,
      memberNumber: `HLK-M-${String(index + 1).padStart(3, "0")}`,
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 2000,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: today(),
      loanInterestRate: 0,
      loanLastInterestDate: today(),
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: "",
      loanPenaltyRate: 0,
      documentFolder: ""
    })),
    loanApplications: [],
    transactions: [],
    expenses: [],
    journalEntries: [],
    absentRecords: [],
    accountingSettings: normalizeAccountingSettings(),
    audit: {
      lastUpdatedBy: "",
      lastUpdatedAt: ""
    }
  };
}

function fallbackDataForCompany() {
  return selectedCompanyKey() === "hamro-lagani-kosh" ? hamroStarterData() : starterData;
}

function applyCompanyBrand() {
  const company = currentCompany();
  document.title = `${company.shortName} - Loan and Deposit System`;
  document.querySelector("#companySelect").value = selectedCompanyKey();
  document.querySelector(".login-card .eyebrow").textContent = `${company.shortName} Login`;
  document.querySelector(".login-card h1").textContent = company.name;
  document.querySelectorAll("h1, h2, .print-brand-header strong").forEach((element) => {
    if (/White Feathers Saving and Credit Cooperative Society|Hamro Lagani Kosh/i.test(element.textContent || "")) {
      element.textContent = company.name;
    }
  });
  document.querySelectorAll(".logo-box img, .print-brand-header img").forEach((image) => {
    const useLoginLogo = image.closest(".login-logo");
    const logo = useLoginLogo ? company.loginLogo : company.logo;
    image.style.display = logo ? "" : "none";
    if (logo) {
      image.src = logo;
    }
  });
}

const starterData = {
  customers: [
    {
      id: "member-1778590094203-6d5fb0b0eac588",
      name: "Maharjan/Rai Bickey",
      account: "WF-2026-0001",
      deposits: 0,
      memberNumber: "WF-M-001",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-04-10",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-524ac1af5fee68",
      name: "Nakarmi Nikita",
      account: "WF-2026-0002",
      deposits: 0,
      memberNumber: "WF-M-002",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-ae31032248db4",
      name: "Maharjan Rinesh",
      account: "WF-2026-0003",
      deposits: 0,
      memberNumber: "WF-M-003",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-a0aca0b9ae384",
      name: "Maharjan Srijana",
      account: "WF-2026-0004",
      deposits: 0,
      memberNumber: "WF-M-004",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-18e7be2cf435a",
      name: "Maharjan Suyog",
      account: "WF-2026-0005",
      deposits: 0,
      memberNumber: "WF-M-005",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-a0321e30f2b908",
      name: "Maharjan Rikita",
      account: "WF-2026-0006",
      deposits: 0,
      memberNumber: "WF-M-006",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-81c9ae7238a458",
      name: "Maharjan Nishant",
      account: "WF-2026-0007",
      deposits: 0,
      memberNumber: "WF-M-007",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-31157c21ddb978",
      name: "Sokish Awale",
      account: "WF-2026-0008",
      deposits: 0,
      memberNumber: "WF-M-008",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-1fa4275ef15ad8",
      name: "Renu Maharjan",
      account: "WF-2026-0009",
      deposits: 0,
      memberNumber: "WF-M-009",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-09-10",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-afc03102e2fa4",
      name: "Lalina Kumari Shrestha",
      account: "WF-2026-0010",
      deposits: 0,
      memberNumber: "WF-M-010",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-1cf349592e0e38",
      name: "Sharon Maharjan",
      account: "WF-2026-0011",
      deposits: 0,
      memberNumber: "WF-M-011",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-773cc3881fc498",
      name: "Sumnimna Maharjan",
      account: "WF-2026-0012",
      deposits: 0,
      memberNumber: "WF-M-012",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    },
    {
      id: "member-1778590094204-0a39c8c3ecefd",
      name: "Sangita Tamang",
      account: "WF-2026-0013",
      deposits: 0,
      memberNumber: "WF-M-013",
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 1500,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: "2026-05-19",
      loanInterestRate: 0,
      loanLastInterestDate: "2026-05-22",
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: ""
    }
  ],
  loanApplications: [],
  transactions: [],
  expenses: [],
  journalEntries: [],
  absentRecords: [],
  accountingSettings: {
    shareholderEquity: 0,
    previousRetainedEarnings: 0,
    openingBankBalance: 0,
    cashBalance: 0,
    currentBankBalance: 0,
    lastLoanClosedDate: ""
  },
  audit: {
    lastUpdatedBy: "",
    lastUpdatedAt: ""
  }
};

let mode = "deposit";
let state = cloneData(starterData);
let selectedLoanApplicationId = "";
let selectedReceiptId = "";

const loginScreen = document.querySelector("#loginScreen");
const loginForm = document.querySelector("#loginForm");
const loginError = document.querySelector("#loginError");
const appShell = document.querySelector("#appShell");
const refreshAppButton = document.querySelector("#refreshAppButton");
const roleLabel = document.querySelector("#roleLabel");
const publicHostToggle = document.querySelector("#publicHostToggle");
const publicHostLink = document.querySelector("#publicHostLink");
const form = document.querySelector("#entryForm");
const loanFields = document.querySelector("#loanFields");
const paymentFields = document.querySelector("#paymentFields");
const loanCloseFields = document.querySelector("#loanCloseFields");
const journalFields = document.querySelector("#journalFields");
const expenseFields = document.querySelector("#expenseFields");
const cashToBankFields = document.querySelector("#cashToBankFields");
const customerNameField = document.querySelector("#customerNameField");
const memberSelect = document.querySelector("#memberSelect");
const selectedMemberDetails = document.querySelector("#selectedMemberDetails");
const accountNumberField = document.querySelector("#accountNumberField");
const amountField = document.querySelector("#amountField");
const transactionDateField = document.querySelector("#transactionDateField");
const noteField = document.querySelector("#noteField");
const holderFields = document.querySelector("#holderFields");
const depositTickPanel = document.querySelector("#depositTickPanel");
const submitButton = document.querySelector("#submitButton");
const customerTable = document.querySelector("#customerTable");
const activityList = document.querySelector("#activityList");
const depositTickList = document.querySelector("#depositTickList");
const depositMonthTabs = document.querySelector("#depositMonthTabs");
const latePenaltyList = document.querySelector("#latePenaltyList");
const absentPenaltyList = document.querySelector("#absentPenaltyList");
const memberSetupForm = document.querySelector("#memberSetupForm");
const setupEditMemberSelect = document.querySelector("#setupEditMemberSelect");
const searchInput = document.querySelector("#searchInput");
const resetButton = document.querySelector("#resetData");
const printButton = document.querySelector("#printReport");
const printLoanApplicationButton = document.querySelector("#printLoanApplication");
const printMonthlyCollectionButton = document.querySelector("#printMonthlyCollection");
const printDepositDueButton = document.querySelector("#printDepositDue");
const depositDueMonthInput = document.querySelector("#depositDueMonth");
const printLatePenaltyButton = document.querySelector("#printLatePenalty");
const printAbsentPenaltyButton = document.querySelector("#printAbsentPenalty");
const printAccountingReportsButton = document.querySelector("#printAccountingReports");
const printAccountingReportsMainButton = document.querySelector("#printAccountingReportsMain");
const openingBalanceForm = document.querySelector("#openingBalanceForm");
const newMemberButton = document.querySelector("#newMemberButton");
const cancelMemberSetupButton = document.querySelector("#cancelMemberSetup");
const depositConfirmModal = document.querySelector("#depositConfirmModal");
const depositConfirmForm = document.querySelector("#depositConfirmForm");
const cancelDepositConfirmButton = document.querySelector("#cancelDepositConfirm");
const segments = document.querySelectorAll(".segment");
let pendingDepositCustomerId = "";
let pendingDepositMonthKey = "";
let selectedDepositMonthKey = currentMonthKey();
document.querySelector("#reportDate").textContent = today();
depositDueMonthInput.value = currentMonthKey();

async function loadState() {
  try {
    const response = await fetch(companyApiUrl(), { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Could not load central data");
    }
    state = normalizeState(await response.json());
  } catch (error) {
    console.warn(error);
    state = normalizeState(cloneData(fallbackDataForCompany()));
  }
  restoreAccountingSettingsBackup();
}

function normalizeState(nextState) {
  const asArray = (value) => {
    if (Array.isArray(value)) {
      return value;
    }

    if (value && typeof value === "object") {
      return [value];
    }

    return [];
  };

  const normalized = {
    customers: asArray(nextState.customers),
    loanApplications: asArray(nextState.loanApplications),
    transactions: asArray(nextState.transactions),
    expenses: asArray(nextState.expenses),
    journalEntries: asArray(nextState.journalEntries),
    absentRecords: asArray(nextState.absentRecords),
    accountingSettings: normalizeAccountingSettings(nextState.accountingSettings),
    audit: {
      lastUpdatedBy: nextState.audit?.lastUpdatedBy || "",
      lastUpdatedAt: nextState.audit?.lastUpdatedAt || ""
    }
  };

  normalized.customers = normalized.customers.map((customer) => ({
    ...customer,
    deposits: Number(customer.deposits) || 0,
    loanBalance: Number(customer.loanBalance) || 0,
    interestDue: Number(customer.interestDue) || 0,
    loanInterestRate: Number(customer.loanInterestRate) || 0,
    loanPenaltyRate: Number(customer.loanPenaltyRate) || 0,
    loanLastInterestDate: customer.loanLastInterestDate || customer.lastActivity || today(),
    emiAmount: Number(customer.emiAmount) || 0,
    termMonths: Number(customer.termMonths) || 0,
    lastEmiPaidDate: customer.lastEmiPaidDate || "",
    memberNumber: customer.memberNumber || "",
    phoneNumber: customer.phoneNumber || "",
    address: customer.address || "",
    citizenship: customer.citizenship || "",
    nomineeName: customer.nomineeName || "",
    profilePhoto: customer.profilePhoto || "",
    profilePhotoName: customer.profilePhotoName || "",
    citizenshipDocument: customer.citizenshipDocument || "",
    citizenshipDocumentName: customer.citizenshipDocumentName || "",
    otherDocument: customer.otherDocument || "",
    otherDocumentName: customer.otherDocumentName || "",
    fixedDepositAmount: Number(customer.fixedDepositAmount) || 0,
    depositDueDay: Number(customer.depositDueDay) || 10,
    depositPenaltyAmount: Number(customer.depositPenaltyAmount) || 0,
    currentDepositMonth: customer.currentDepositMonth || "",
    currentDepositPaid: Boolean(customer.currentDepositPaid)
  }));

  normalized.transactions.forEach((transaction) => {
    const customer = normalized.customers.find((item) => item.account === transaction.account);
    if (customer && transaction.customer !== customer.name) {
      transaction.customer = customer.name;
    }
  });
  normalized.loanApplications.forEach((application) => {
    const customer = normalized.customers.find((item) => item.account === application.account);
    if (customer && application.name !== customer.name) {
      application.name = customer.name;
    }
  });
  normalized.absentRecords.forEach((record) => {
    const customer = normalized.customers.find((item) => item.account === record.account);
    if (customer && record.name !== customer.name) {
      record.name = customer.name;
    }
  });

  normalized.transactions = normalized.transactions.map((transaction) => ({
    ...transaction,
    loanId: transaction.loanId || "",
    emiPaidDate: transaction.emiPaidDate || "",
    principalAfter: Number(transaction.principalAfter) || 0,
    interestAfter: Number(transaction.interestAfter) || 0,
    receiptNo: transaction.receiptNo || "",
    interestPaid: Number(transaction.interestPaid) || 0,
    principalPaid: Number(transaction.principalPaid) || 0,
    loanPenalty: Number(transaction.loanPenalty) || 0,
    closingCharge: Number(transaction.closingCharge) || 0,
    discountGiven: Number(transaction.discountGiven) || 0,
    method: transaction.method || "",
    monthlyDeposit: Boolean(transaction.monthlyDeposit),
    absent: Boolean(transaction.absent),
    absentDate: transaction.absentDate || "",
    lateFine: Number(transaction.lateFine) || 0,
    absentFine: Number(transaction.absentFine) || 0
  }));

  normalized.absentRecords = normalized.absentRecords.map((record) => ({
    ...record,
    absentDate: record.absentDate || "",
    collectedAmount: Number(record.collectedAmount) || 0,
    fine: Number(record.fine) || 0,
    manualAbsent: record.manualAbsent !== false
  }));

  normalized.loanApplications = normalized.loanApplications.map((application) => ({
    ...application,
    amount: Number(application.amount) || 0,
    interestRate: Number(application.interestRate) || 0,
    termMonths: Number(application.termMonths) || 0,
    interest: Number(application.interest) || 0,
    emiAmount: Number(application.emiAmount) || 0,
    issueDate: application.issueDate || today(),
    citizenshipDocument: application.citizenshipDocument || "",
    citizenshipDocumentName: application.citizenshipDocumentName || ""
  }));

  normalized.customers = normalized.customers.map((customer) => {
    if (customer.loanInterestRate || !customer.loanBalance) {
      return customer;
    }

    const application = normalized.loanApplications.find((item) => item.customerId === customer.id || item.account === customer.account);
    return {
      ...customer,
      loanInterestRate: Number(application?.interestRate) || 0,
      loanLastInterestDate: customer.loanLastInterestDate || application?.issueDate || customer.lastActivity || today()
    };
  });

  return normalized;
}

function normalizeAccountingSettings(settings = {}) {
  return {
    shareholderEquity: Number(settings.shareholderEquity) || 0,
    previousRetainedEarnings: Number(settings.previousRetainedEarnings) || 0,
    openingBankBalance: Number(settings.openingBankBalance) || 0,
    cashBalance: Number(settings.cashBalance) || 0,
    currentBankBalance: Number(settings.currentBankBalance) || 0,
    lastLoanClosedDate: String(settings.lastLoanClosedDate || "").trim()
  };
}

function accountingSettingsBackup() {
  try {
    return normalizeAccountingSettings(JSON.parse(localStorage.getItem(`${ACCOUNTING_SETTINGS_KEY}-${selectedCompanyKey()}`) || "{}"));
  } catch (error) {
    console.warn(error);
    return normalizeAccountingSettings();
  }
}

function backupAccountingSettings() {
  localStorage.setItem(`${ACCOUNTING_SETTINGS_KEY}-${selectedCompanyKey()}`, JSON.stringify(normalizeAccountingSettings(state.accountingSettings)));
}

function restoreAccountingSettingsBackup() {
  const backup = accountingSettingsBackup();
  const hasBackup = Number(backup.shareholderEquity) || Number(backup.previousRetainedEarnings) || Number(backup.openingBankBalance) || Number(backup.cashBalance) || Boolean(backup.lastLoanClosedDate);
  const hasServerSettings = Number(state.accountingSettings?.shareholderEquity) || Number(state.accountingSettings?.previousRetainedEarnings) || Number(state.accountingSettings?.openingBankBalance);
  if (!hasBackup || hasServerSettings) {
    return;
  }

  state.accountingSettings = normalizeAccountingSettings({
    ...state.accountingSettings,
    ...backup
  });
}

function showApp() {
  applyCompanyBrand();
  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  applyPermissions();
}

function showLogin() {
  applyCompanyBrand();
  appShell.classList.add("hidden");
  loginScreen.classList.remove("hidden");
}

function currentUser() {
  return sessionStorage.getItem(SESSION_KEY) || "";
}

function currentUserLabel() {
  return sessionStorage.getItem(`${SESSION_KEY}-label`) || USERS[currentUser()]?.label || "Admin";
}

function isAdmin() {
  return currentUser() === "admin";
}

function canUserAccessCompany(user, companyKey) {
  return Array.isArray(user?.companies) && user.companies.includes(companyKey);
}

function applyPermissions() {
  roleLabel.textContent = currentUserLabel();
  document.body.classList.toggle("user-role", !isAdmin());
  document.body.classList.toggle("admin-role", isAdmin());
  document.querySelectorAll(".admin-only").forEach((item) => {
    item.classList.toggle("hidden", !isAdmin());
  });
  resetButton.classList.toggle("hidden", !isAdmin());
  printAccountingReportsButton.classList.remove("hidden");
  document.querySelector("#transactionDate").value = today();
}

function renderTunnelStatus(status = {}) {
  const enabled = Boolean(status.enabled && status.link);
  publicHostToggle.textContent = status.starting ? "Public Host Starting..." : enabled ? "Public Host On" : "Public Host Off";
  publicHostToggle.classList.toggle("active-public", enabled);
  publicHostToggle.disabled = Boolean(status.starting);
  publicHostLink.classList.toggle("hidden", !enabled);
  if (enabled) {
    publicHostLink.href = status.link;
    publicHostLink.textContent = status.link;
  }
}

function inputValue(selector, fallback = "") {
  return document.querySelector(selector)?.value ?? fallback;
}

async function refreshTunnelStatus() {
  if (!isAdmin()) {
    return;
  }

  try {
    const response = await fetch("/api/tunnel", { cache: "no-store" });
    if (response.ok) {
      renderTunnelStatus(await response.json());
    }
  } catch (error) {
    renderTunnelStatus({});
  }
}

async function saveState() {
  state.audit = {
    lastUpdatedBy: currentUserLabel(),
    lastUpdatedAt: new Date().toISOString()
  };
  const response = await fetch(companyApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(state)
  });

  if (!response.ok) {
    throw new Error("Could not save central data");
  }

  state = normalizeState(await response.json());
  restoreAccountingSettingsBackup();
}

function syncLinkedNamesForCustomer(customer) {
  state.transactions.forEach((transaction) => {
    if (transaction.account === customer.account) {
      transaction.customer = customer.name;
    }
  });
  state.loanApplications.forEach((application) => {
    if (application.account === customer.account || application.customerId === customer.id) {
      application.name = customer.name;
    }
  });
  state.absentRecords.forEach((record) => {
    if (record.account === customer.account || record.customerId === customer.id) {
      record.name = customer.name;
    }
  });
}

function money(value) {
  return new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0
  }).format(value);
}

function rupees(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

function depositPenaltyFine(transaction) {
  const savedPenalty = (Number(transaction?.lateFine) || 0) + (Number(transaction?.absentFine) || 0);
  if (savedPenalty > 0 || transaction?.type !== "deposit") {
    return savedPenalty;
  }

  const customer = state.customers.find((item) => item.account === transaction.account);
  const monthlyDeposit = Number(customer?.fixedDepositAmount) || 1500;
  return Math.max((Number(transaction?.amount) || 0) - monthlyDeposit, 0);
}

function readFileAsDataUrl(file) {
  if (!file) {
    return Promise.resolve(null);
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(file);
  });
}

function isImageDocument(value, fileName = "") {
  const text = String(value || fileName || "").toLowerCase();
  return text.startsWith("data:image/") || /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(text);
}

function documentPreviewItem(label, dataUrl, fileName) {
  if (!dataUrl) {
    return `<div class="document-preview-item"><strong>${label}</strong><span>No file added</span></div>`;
  }

  const safeLabel = escapeHtml(label);
  const safeName = escapeHtml(fileName || label);
  const preview = isImageDocument(dataUrl, fileName)
    ? `<img src="${dataUrl}" alt="${safeLabel}" />`
    : `<a href="${dataUrl}" target="_blank" rel="noopener">${safeName}</a>`;

  return `<div class="document-preview-item"><strong>${safeLabel}</strong>${preview}<span>${safeName}</span></div>`;
}

function loanCitizenshipDocumentPreview(dataUrl, fileName) {
  if (!dataUrl) {
    return "";
  }

  const safeName = escapeHtml(fileName || "Citizenship document");
  if (isImageDocument(dataUrl, fileName)) {
    return `
      <div class="loan-document-item">
        <strong>Citizenship Document</strong>
        <img src="${dataUrl}" alt="Citizenship document" />
        <span>${safeName}</span>
      </div>`;
  }

  return `
    <div class="loan-document-item">
      <strong>Citizenship Document</strong>
      <a href="${dataUrl}" target="_blank" rel="noopener">${safeName}</a>
      <span>${safeName}</span>
    </div>`;
}

function renderMemberDocumentPreview(customer) {
  const preview = document.querySelector("#setupDocumentPreview");
  if (!preview) {
    return;
  }

  preview.innerHTML = [
    documentPreviewItem("Member photo", customer?.profilePhoto, customer?.profilePhotoName),
    documentPreviewItem("Citizenship document", customer?.citizenshipDocument, customer?.citizenshipDocumentName),
    documentPreviewItem("Other document", customer?.otherDocument, customer?.otherDocumentName)
  ].join("");
}

function calculateLoanSchedule(principal, yearlyRate, months) {
  const term = Math.max(Number(months) || 1, 1);
  const yearly = Math.max(Number(yearlyRate) || 0, 0);
  const totalInterest = Math.ceil((Number(principal) * (yearly / 100)) / term);
  const totalPayable = Number(principal) + totalInterest;
  return {
    emi: Math.ceil(totalPayable / term),
    totalInterest,
    totalPayable
  };
}

function daysBetween(startDate, endDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const days = Math.floor((end - start) / 86400000);
  return Number.isFinite(days) && days > 0 ? days : 0;
}

function dailyInterestFor(customer, upToDate = today()) {
  if (!customer.loanBalance || !customer.loanInterestRate) {
    return 0;
  }

  const fromDate = customer.loanLastInterestDate || customer.lastEmiPaidDate || customer.lastActivity || upToDate;
  const days = daysBetween(fromDate, upToDate);
  return Math.ceil(Number(customer.loanBalance) * (Number(customer.loanInterestRate) / 100) / 365 * days);
}

function currentInterestDue(customer, upToDate = today()) {
  return Number(customer.interestDue) + dailyInterestFor(customer, upToDate);
}

function currentLoanPenaltyDue(customer, upToDate = today()) {
  const penaltyRate = Number(customer.loanPenaltyRate) || 0;
  if (!penaltyRate) {
    return 0;
  }
  return Math.ceil(currentInterestDue(customer, upToDate) * (penaltyRate / 100));
}

function accrueDailyInterest(customer, upToDate = today()) {
  const interest = dailyInterestFor(customer, upToDate);
  customer.interestDue = Number(customer.interestDue) + interest;
  customer.loanLastInterestDate = upToDate;
  return interest;
}

function recalculateRemainingEmi(customer) {
  if (!customer.loanBalance) {
    customer.termMonths = 0;
    customer.emiAmount = 0;
    return;
  }

  const remainingMonths = Math.max(Number(customer.termMonths) || 1, 1);
  const schedule = calculateLoanSchedule(customer.loanBalance, customer.loanInterestRate, remainingMonths);
  customer.emiAmount = schedule.emi;
}

function loanCloseSettlementAmount(customer) {
  if (!customer) {
    return 0;
  }
  const charge = Number(document.querySelector("#loanCloseCharge")?.value) || 0;
  const discount = Number(document.querySelector("#loanCloseDiscount")?.value) || 0;
  return rupees(Math.max((Number(customer.loanBalance) || 0) + currentInterestDue(customer) + charge - discount, 0));
}

function updateLoanCloseAmount() {
  if (mode !== "loanClose") {
    return;
  }
  const customer = selectedMember();
  if (customer) {
    document.querySelector("#amount").value = loanCloseSettlementAmount(customer);
  }
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

const bsMonths = [
  "Baisakh",
  "Jestha",
  "Ashadh",
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mangsir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra"
];

const bsCalendar = {
  2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 30, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2084: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2085: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30]
};

function parseAppDate(value) {
  const text = String(value || "").trim();
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00`);
  }
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? new Date(`${today()}T00:00:00`) : date;
}

function adDaysBetween(startDate, endDate) {
  return Math.floor((endDate - startDate) / 86400000);
}

function toNepaliDateParts(value) {
  const target = parseAppDate(value);
  const baseAd = new Date("2024-04-14T00:00:00");
  let remainingDays = adDaysBetween(baseAd, target);
  let year = 2081;
  let month = 1;
  let day = 1;

  if (remainingDays < 0) {
    return null;
  }

  while (remainingDays > 0) {
    const monthDays = bsCalendar[year]?.[month - 1];
    if (!monthDays) {
      break;
    }
    day += 1;
    if (day > monthDays) {
      day = 1;
      month += 1;
      if (month > 12) {
        month = 1;
        year += 1;
      }
    }
    remainingDays -= 1;
  }

  return { year, month, day };
}

function nepaliDate(value) {
  const parts = toNepaliDateParts(value);
  if (!parts) {
    return String(value || "-");
  }
  return `${parts.year}/${String(parts.month).padStart(2, "0")}/${String(parts.day).padStart(2, "0")} BS`;
}

function nepaliDateInput(value) {
  const parts = toNepaliDateParts(value);
  if (!parts) {
    return "";
  }
  return `${parts.year}/${String(parts.month).padStart(2, "0")}/${String(parts.day).padStart(2, "0")}`;
}

function dateFromNepaliInput(value) {
  const match = String(value || "").trim().match(/^(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})$/);
  if (!match) {
    return "";
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const monthDays = bsCalendar[year]?.[month - 1];
  if (!monthDays || day < 1 || day > monthDays) {
    return "";
  }

  let days = day - 1;
  for (let nextYear = 2081; nextYear < year; nextYear += 1) {
    days += bsCalendar[nextYear].reduce((sum, daysInMonth) => sum + daysInMonth, 0);
  }
  for (let nextMonth = 1; nextMonth < month; nextMonth += 1) {
    days += bsCalendar[year][nextMonth - 1];
  }

  const baseAd = new Date("2024-04-14T00:00:00");
  const target = new Date(baseAd.getTime() + days * 86400000);
  return isoDate(target);
}

function appDateFromNepaliOrAdInput(value) {
  const text = String(value || "").trim();
  if (!text) {
    return "";
  }
  const nepali = dateFromNepaliInput(text);
  if (nepali) {
    return nepali;
  }
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
}

function nepaliDateTime(value) {
  const date = parseAppDate(value);
  const time = String(value || "").includes("T")
    ? new Date(value).toLocaleTimeString("en-NP", { hour: "2-digit", minute: "2-digit" })
    : "";
  return time ? `${nepaliDate(value)} ${time}` : nepaliDate(value);
}

function currentMonthKey() {
  return today().slice(0, 7);
}

function normalizeMonthKey(value = currentMonthKey()) {
  const match = String(value || "").match(/(\d{4})-(\d{1,2})/);
  if (!match) {
    return currentMonthKey();
  }

  return `${match[1]}-${String(Number(match[2])).padStart(2, "0")}`;
}

function monthEndDate(monthKey) {
  const [year, month] = normalizeMonthKey(monthKey).split("-").map(Number);
  const lastDay = new Date(year, month, 0).getDate();
  return `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
}

// Map Gregorian months (1–12) to Nepali months
const nepaliMonths = [
  "Baisakh",   // April–May
  "Jestha",    // May–June
  "Ashadh",    // June–July
  "Shrawan",   // July–Aug
  "Bhadra",    // Aug–Sept
  "Ashwin",    // Sept–Oct
  "Kartik",    // Oct–Nov
  "Mangsir",   // Nov–Dec
  "Poush",     // Dec–Jan
  "Magh",      // Jan–Feb
  "Falgun",    // Feb–Mar
  "Chaitra"    // Mar–Apr
];

function monthLabel(monthKey) {
  const parts = toNepaliDateParts(monthEndDate(monthKey));
  return parts ? bsMonths[parts.month - 1] : "";
}

function monthNumberLabel(monthKey) {
  return String(toNepaliDateParts(monthEndDate(monthKey))?.month || Number(normalizeMonthKey(monthKey).slice(5, 7)));
}

function nepaliMonthLabel(monthKey) {
  const bsMatch = String(monthKey || "").match(/^BS-(\d{4})-(\d{1,2})$/);
  if (bsMatch) {
    const month = Number(bsMatch[2]);
    return `${month} ${bsMonths[month - 1] || ""} ${bsMatch[1]} BS`;
  }

  const normalized = normalizeMonthKey(monthKey);
  const parts = toNepaliDateParts(monthEndDate(normalized));
  return parts ? `${monthNumberLabel(normalized)} ${monthLabel(normalized)} ${parts.year} BS` : normalized;
}

function monthKeyFromDepositNote(note) {
  const text = String(note || "").toLowerCase();
  const year = text.match(/\b(20\d{2}|208\d)\b/)?.[1] || "";
  const monthNames = {
    baishak: 1,
    baisakh: 1,
    jestha: 2,
    ashadh: 3,
    ashad: 3,
    shrawan: 4,
    shravan: 4,
    bhadra: 5,
    ashwin: 6,
    kartik: 7,
    mangsir: 8,
    poush: 9,
    magh: 10,
    falgun: 11,
    falguna: 11,
    chaitra: 12
  };
  const found = Object.entries(monthNames).find(([name]) => text.includes(name));
  if (!found || !year || !String(year).startsWith("208")) {
    return "";
  }
  return `BS-${year}-${String(found[1]).padStart(2, "0")}`;
}

function depositPeriodKey(monthKey = currentMonthKey()) {
  const text = String(monthKey || "");
  const bsMatch = text.match(/^BS-(\d{4})-(\d{1,2})$/);
  if (bsMatch) {
    return `BS-${bsMatch[1]}-${String(Number(bsMatch[2])).padStart(2, "0")}`;
  }

  const parts = toNepaliDateParts(monthEndDate(monthKey));
  return parts ? `BS-${parts.year}-${String(parts.month).padStart(2, "0")}` : normalizeMonthKey(monthKey);
}

function transactionDepositPeriodKey(transaction) {
  return monthKeyFromDepositNote(transaction.note) || depositPeriodKey(String(transaction.createdAt || today()).slice(0, 7));
}

function absentRecordPeriodKey(record) {
  return monthKeyFromDepositNote(record.note) || depositPeriodKey(record.month || String(record.absentDate || record.createdAt || today()).slice(0, 7));
}

function depositNoteBsDateLabel(note) {
  const text = String(note || "").toLowerCase();
  const year = text.match(/\b(208\d)\b/)?.[1] || "";
  const day = text.match(/\b(\d{1,2})\s*-\s*208\d\b/)?.[1] || text.match(/\b(\d{1,2})\b/)?.[1] || "";
  const monthKey = monthKeyFromDepositNote(note);
  const bsMatch = monthKey.match(/^BS-(\d{4})-(\d{1,2})$/);
  if (!year || !day || !bsMatch) {
    return "";
  }
  const month = Number(bsMatch[2]);
  return `${Number(day)} ${bsMonths[month - 1] || ""} ${year} BS`;
}

function enteredMonthlyDepositPeriodKeys() {
  return [...new Set(state.transactions
    .filter((transaction) => transaction.type === "deposit" && transaction.monthlyDeposit)
    .map(transactionDepositPeriodKey)
    .filter(Boolean))]
    .sort((left, right) => depositStatementSortValue(left) - depositStatementSortValue(right));
}

function monthKeysForYear(year = new Date().getFullYear()) {
  return Array.from({ length: 12 }, (_, index) => `${year}-${String(index + 1).padStart(2, "0")}`);
}

function monthDueDate(customer, monthKey = currentMonthKey()) {
  const [year, month] = monthKey.split("-").map(Number);
  const lastDay = new Date(year, month, 0).getDate();
  const dueDay = Math.min(Math.max(Number(customer.depositDueDay) || 10, 1), lastDay);
  return `${year}-${String(month).padStart(2, "0")}-${String(dueDay).padStart(2, "0")}`;
}

function isDepositPaidThisMonth(customer, monthKey = currentMonthKey()) {
  return Boolean(monthlyDepositTransaction(customer, monthKey));
}

function depositPenalty(customer, monthKey = currentMonthKey()) {
  if (!customer.fixedDepositAmount || isDepositPaidThisMonth(customer, monthKey)) {
    return 0;
  }

  const due = new Date(monthDueDate(customer, monthKey));
  const penaltyStart = new Date(due);
  penaltyStart.setMonth(penaltyStart.getMonth() + 1);
  return new Date(today()) > penaltyStart ? 50 : 0;
}

function isLateDeposit(customer) {
  return depositPenalty(customer) > 0;
}

function previousMonthKeys(count) {
  const keys = [];
  const base = new Date(`${currentMonthKey()}-01`);
  for (let index = 0; index < count; index += 1) {
    const date = new Date(base);
    date.setMonth(base.getMonth() - index);
    keys.push(date.toISOString().slice(0, 7));
  }
  return keys;
}

function monthKeysUntilCurrent(year = new Date().getFullYear()) {
  const current = currentMonthKey();
  return monthKeysForYear(year).filter((monthKey) => monthKey <= current);
}

function hasMonthlyDepositInMonth(customer, monthKey) {
  const targetMonth = depositPeriodKey(monthKey);
  return state.transactions.some((transaction) => {
    const transactionMonth = transactionDepositPeriodKey(transaction);
    return transaction.account === customer.account && transaction.type === "deposit" && transaction.monthlyDeposit && transactionMonth === targetMonth;
  });
}

function hasDepositReceivedInMonth(customer, monthKey) {
  const targetMonth = depositPeriodKey(monthKey);
  return state.transactions.some((transaction) => {
    const transactionMonth = transactionDepositPeriodKey(transaction);
    return transaction.account === customer.account && transaction.type === "deposit" && transactionMonth === targetMonth;
  });
}

function monthlyDepositTransaction(customer, monthKey = currentMonthKey()) {
  const targetMonth = depositPeriodKey(monthKey);
  return state.transactions.find((transaction) => {
    const transactionMonth = transactionDepositPeriodKey(transaction);
    return transaction.account === customer.account && transaction.type === "deposit" && transaction.monthlyDeposit && transactionMonth === targetMonth;
  });
}

function isAbsentThreeMonths(customer) {
  if (!customer.fixedDepositAmount) {
    return false;
  }

  return previousMonthKeys(3).every((monthKey) => !hasMonthlyDepositInMonth(customer, monthKey));
}

function depositDueMembers(monthKey = currentMonthKey()) {
  const targetMonth = depositPeriodKey(monthKey);
  return state.customers.filter((customer) => {
    return Number(customer.fixedDepositAmount) > 0 && !hasDepositReceivedInMonth(customer, targetMonth);
  });
}

function nextAccountNumber() {
  const year = new Date().getFullYear();
  const maxNumber = state.customers.reduce((max, customer) => {
    const match = String(customer.account || "").match(/WF-(\d{4})-(\d+)/);
    if (!match || Number(match[1]) !== year) {
      return max;
    }

    return Math.max(max, Number(match[2]) || 0);
  }, 0);

  return `WF-${year}-${String(maxNumber + 1).padStart(4, "0")}`;
}

function nextMemberNumber() {
  const maxNumber = state.customers.reduce((max, customer) => {
    const match = String(customer.memberNumber || "").match(/WF-M-(\d+)/);
    return match ? Math.max(max, Number(match[1]) || 0) : max;
  }, 0);

  return `WF-M-${String(maxNumber + 1).padStart(3, "0")}`;
}

function nextVoucherNumber(prefix) {
  const year = new Date().getFullYear();
  const maxNumber = state.transactions.reduce((max, transaction) => {
    const match = String(transaction.receiptNo || "").match(new RegExp(`^${prefix}-${year}-(\\d+)$`));
    return match ? Math.max(max, Number(match[1]) || 0) : max;
  }, 0);
  return `${prefix}-${year}-${String(maxNumber + 1).padStart(5, "0")}`;
}

function findOrCreateCustomer(name, account, data) {
  const normalizedAccount = (account.trim() || nextAccountNumber()).toUpperCase();
  let customer = state.customers.find((item) => item.account.toUpperCase() === normalizedAccount);

  if (!customer) {
    customer = {
      id: makeId(),
      name: name.trim(),
      account: normalizedAccount,
      deposits: 0,
      memberNumber: String(data?.get("memberNumber") || "").trim() || nextMemberNumber(),
      phoneNumber: "",
      address: "",
      citizenship: "",
      nomineeName: "",
      fixedDepositAmount: 0,
      depositDueDay: 10,
      depositPenaltyAmount: 100,
      currentDepositMonth: "",
      currentDepositPaid: false,
      loanBalance: 0,
      interestDue: 0,
      loanInterestRate: 0,
      loanLastInterestDate: today(),
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      lastActivity: today()
    };
    state.customers.push(customer);
  }

  customer.name = name.trim();
  customer.memberNumber = String(data?.get("memberNumber") || customer.memberNumber || "").trim() || nextMemberNumber();
  customer.phoneNumber = String(data?.get("phoneNumber") || customer.phoneNumber || "").trim();
  customer.address = String(data?.get("holderAddress") || customer.address || "").trim();
  customer.citizenship = String(data?.get("holderCitizenship") || customer.citizenship || "").trim();
  customer.nomineeName = String(data?.get("nomineeName") || customer.nomineeName || "").trim();
  customer.fixedDepositAmount = Number(data?.get("fixedDepositAmount") || customer.fixedDepositAmount || 0);
  customer.depositDueDay = Number(data?.get("depositDueDay") || customer.depositDueDay || 10);
  customer.depositPenaltyAmount = Number(data?.get("depositPenaltyAmount") || customer.depositPenaltyAmount || 0);
  customer.lastActivity = today();
  return customer;
}

function addLoanApplication(customer, amount, interestRate, termMonths, interest, data) {
  const schedule = calculateLoanSchedule(amount, interestRate, termMonths);
  const totalDue = amount + interest;
  const application = {
    id: makeId(),
    customerId: customer.id,
    name: customer.name,
    account: customer.account,
    amount,
    interestRate,
    termMonths,
    interest,
    emiAmount: schedule.emi,
    issueDate: String(data.get("loanIssueDate") || "").trim() || today(),
    purpose: String(data.get("loanPurpose") || "").trim(),
    address: String(data.get("borrowerAddress") || "").trim() || customer.address,
    citizenship: String(data.get("citizenshipNumber") || "").trim() || customer.citizenship,
    citizenshipDocument: customer.citizenshipDocument || "",
    citizenshipDocumentName: customer.citizenshipDocumentName || "",
    collateral: String(data.get("collateral") || "").trim(),
    guarantor: String(data.get("guarantorName") || "").trim() || customer.nomineeName,
    memberNumber: customer.memberNumber,
    phoneNumber: customer.phoneNumber,
    createdAt: new Date().toISOString()
  };

  state.loanApplications.unshift(application);
  renderLoanApplication(application);
  return application;
}

function addTransaction(type, customer, amount, note, emiPaidDate = "", transactionDate = today(), details = {}) {
  const id = makeId();
  const transaction = {
    id,
    type,
    customer: customer.name,
    account: customer.account,
    amount,
    loanId: details.loanId || (type === "loan" ? id : ""),
    emiPaidDate,
    principalAfter: customer.loanBalance,
    interestAfter: customer.interestDue,
    interestPaid: details.interestPaid || 0,
    principalPaid: details.principalPaid || 0,
    loanPenalty: Number(details.loanPenalty) || 0,
    closingCharge: Number(details.closingCharge) || 0,
    discountGiven: Number(details.discountGiven) || 0,
    method: details.method || "",
    monthlyDeposit: Boolean(details.monthlyDeposit),
    absent: Boolean(details.absent),
    absentDate: details.absentDate || "",
    lateFine: Number(details.lateFine) || 0,
    absentFine: Number(details.absentFine) || 0,
    receiptNo: type === "payment" || type === "loan-close" ? `RV-${new Date().getFullYear()}-${String(state.transactions.length + 1).padStart(5, "0")}` : "",
    note,
    createdAt: `${transactionDate}T00:00:00.000Z`
  };

  state.transactions.unshift(transaction);

  if (type === "loan-close") {
    state.accountingSettings.lastLoanClosedDate = transactionDate;
  }

  return transaction;
}

function setMode(nextMode) {
  mode = nextMode;
  segments.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  loanFields.classList.toggle("hidden", mode !== "loan");
  paymentFields.classList.toggle("hidden", mode !== "payment");
  loanCloseFields.classList.toggle("hidden", mode !== "loanClose");
  journalFields.classList.toggle("hidden", mode !== "journal");
  expenseFields.classList.toggle("hidden", mode !== "expense");
  cashToBankFields.classList.toggle("hidden", mode !== "cashToBank");
  depositTickPanel.classList.toggle("hidden", mode !== "deposit");
  customerNameField.classList.toggle("hidden", mode === "deposit" || mode === "journal" || mode === "expense" || mode === "cashToBank");
  accountNumberField.classList.toggle("hidden", mode === "deposit" || mode === "journal" || mode === "expense" || mode === "cashToBank");
  amountField.classList.toggle("hidden", mode === "deposit");
  transactionDateField.classList.toggle("hidden", mode === "deposit" || !isAdmin());
  noteField.classList.toggle("hidden", mode === "deposit");
  holderFields.classList.add("hidden");
  submitButton.classList.toggle("hidden", mode === "deposit");
  submitButton.textContent =
    mode === "deposit"
      ? "Add Deposit"
      : mode === "loan"
        ? "Issue Loan"
        : mode === "payment"
          ? "Record Payment"
          : mode === "loanClose"
            ? "Close Loan"
          : mode === "journal"
            ? "Save Journal Voucher"
          : mode === "cashToBank"
            ? "Transfer Cash to Bank"
            : "Save Expense";

  if (mode === "payment") {
    document.querySelector("#emiPaidDate").value = today();
  }

  if (mode === "loanClose") {
    document.querySelector("#loanCloseDate").value = today();
  }

  if (mode === "loan") {
    document.querySelector("#loanIssueDate").value = today();
  }

  if (mode === "journal") {
    document.querySelector("#voucherNumber").value = nextVoucherNumber("JV");
  }

  if (mode === "expense") {
    document.querySelector("#expenseVoucherNumber").value = nextVoucherNumber("EXP");
  }

  if (mode === "cashToBank") {
    document.querySelector("#cashToBankVoucherNumber").value = nextVoucherNumber("CTB");
  }

  memberSelect.required = mode === "loan" || mode === "payment" || mode === "loanClose";
  document.querySelector("#amount").required = mode !== "deposit";
}

function memberOptionLabel(customer) {
  const parts = [customer.name, customer.memberNumber, customer.account].filter(Boolean);
  return parts.join(" | ");
}

function memberDetailsText(customer) {
  if (!customer) {
    return "Select a member to link the loan or EMI payment.";
  }

  const details = [
    customer.memberNumber ? `Member: ${customer.memberNumber}` : "",
    customer.account ? `Account: ${customer.account}` : "",
    customer.phoneNumber ? `Phone: ${customer.phoneNumber}` : "",
    customer.address ? `Address: ${customer.address}` : ""
  ].filter(Boolean);
  return details.join(" | ") || "Member selected.";
}

function renderMemberOptions() {
  const selectedId = memberSelect.value;
  memberSelect.innerHTML = [
    `<option value="">Select existing member</option>`,
    ...state.customers
      .slice()
      .sort((first, second) => first.name.localeCompare(second.name))
      .map((customer) => `<option value="${customer.id}">${escapeHtml(memberOptionLabel(customer))}</option>`)
  ].join("");

  if (state.customers.some((customer) => customer.id === selectedId)) {
    memberSelect.value = selectedId;
  }

  const setupSelectedId = setupEditMemberSelect.value;
  setupEditMemberSelect.innerHTML = [
    `<option value="">New member / choose member to edit</option>`,
    ...state.customers
      .slice()
      .sort((first, second) => first.name.localeCompare(second.name))
      .map((customer) => `<option value="${customer.id}">${escapeHtml(memberOptionLabel(customer))}</option>`)
  ].join("");
  if (state.customers.some((customer) => customer.id === setupSelectedId)) {
    setupEditMemberSelect.value = setupSelectedId;
  }
}

function selectedMember() {
  return state.customers.find((customer) => customer.id === memberSelect.value);
}

function applyMemberSelection(customer) {
  document.querySelector("#customerName").value = customer?.name || "";
  document.querySelector("#accountNumber").value = customer?.account || "";
  selectedMemberDetails.textContent = memberDetailsText(customer);
}

async function handleSubmit(event) {
  event.preventDefault();

  const data = new FormData(form);
  const memberId = String(data.get("memberId") || "").trim();
  const pickedMember = state.customers.find((item) => item.id === memberId);
  const name = String(data.get("customerName") || pickedMember?.name || "").trim();
  const account = String(data.get("accountNumber") || pickedMember?.account || "").trim() || nextAccountNumber();
  const amount = Number(data.get("amount"));
  const note = String(data.get("note")).trim();
  const transactionDate = isAdmin() ? String(data.get("transactionDate") || today()).trim() : today();
  const emiPaidDate = String(data.get("emiPaidDate") || "").trim();

  if ((mode === "loan" || mode === "payment" || mode === "loanClose") && !name) {
    alert("Please select a member first.");
    return;
  }

  if (mode !== "journal" && mode !== "loanClose" && (!Number.isFinite(amount) || amount <= 0)) {
    alert("Enter a valid amount.");
    return;
  }

  if (mode === "journal") {
    const journalHead = String(data.get("journalHead") || "").trim() || "General";
    const description = String(data.get("journalDescription") || note || "").trim();
    const debit = Number(data.get("journalDebit")) || 0;
    const credit = Number(data.get("journalCredit")) || 0;
    const voucherNumber = String(data.get("voucherNumber") || nextVoucherNumber("JV"));
    if (debit !== credit || debit <= 0 || credit <= 0) {
      alert("Journal voucher cannot be saved. Total Debit must equal Total Credit and both must be greater than zero.");
      return;
    }
    state.transactions.unshift({
      id: makeId(),
      type: "journal",
      customer: journalHead,
      account: "JOURNAL",
      amount: debit,
      emiPaidDate: "",
      principalAfter: 0,
      interestAfter: 0,
      interestPaid: 0,
      principalPaid: 0,
      debitAmount: debit,
      creditAmount: credit,
      description,
      enteredBy: isAdmin() ? "Admin" : "User",
      method: "",
      monthlyDeposit: false,
      receiptNo: voucherNumber,
      note: description,
      createdAt: `${transactionDate}T00:00:00.000Z`
    });
    state.journalEntries.unshift({
      id: state.transactions[0].id,
      date: transactionDate,
      voucherNumber,
      accountHead: journalHead,
      description,
      debitAmount: debit,
      creditAmount: credit,
      enteredBy: isAdmin() ? "Admin" : "User"
    });

    submitButton.disabled = true;
    try {
      await saveState();
      form.reset();
      document.querySelector("#transactionDate").value = today();
      render();
      setMode(mode);
    } catch (error) {
      alert("Journal voucher could not be saved.");
      console.error(error);
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  if (mode === "expense") {
    const category = String(data.get("expenseCategory") || "Miscellaneous Expenses");
    const voucherNumber = String(data.get("expenseVoucherNumber") || nextVoucherNumber("EXP"));
    state.transactions.unshift({
      id: makeId(),
      type: "expense",
      customer: category,
      account: "EXPENSE",
      amount,
      emiPaidDate: "",
      principalAfter: 0,
      interestAfter: 0,
      interestPaid: 0,
      principalPaid: 0,
      debitAmount: amount,
      creditAmount: amount,
      description: note,
      enteredBy: isAdmin() ? "Admin" : "User",
      expenseCategory: category,
      method: "",
      monthlyDeposit: false,
      receiptNo: voucherNumber,
      note,
      createdAt: `${transactionDate}T00:00:00.000Z`
    });
    state.expenses.unshift({
      id: state.transactions[0].id,
      date: transactionDate,
      voucherNumber,
      category,
      amount,
      description: note,
      enteredBy: isAdmin() ? "Admin" : "User"
    });

    submitButton.disabled = true;
    try {
      await saveState();
      form.reset();
      document.querySelector("#transactionDate").value = today();
      render();
      setMode(mode);
    } catch (error) {
      alert("Expense could not be saved.");
      console.error(error);
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  if (mode === "cashToBank") {
    const voucherNumber = String(data.get("cashToBankVoucherNumber") || nextVoucherNumber("CTB"));
    state.transactions.unshift({
      id: makeId(),
      type: "cash-to-bank",
      customer: "Cash deposited to bank",
      account: "BANK",
      amount,
      emiPaidDate: "",
      principalAfter: 0,
      interestAfter: 0,
      interestPaid: 0,
      principalPaid: 0,
      debitAmount: amount,
      creditAmount: amount,
      description: note || "Cash transferred to bank",
      enteredBy: isAdmin() ? "Admin" : "User",
      method: "bank",
      monthlyDeposit: false,
      receiptNo: voucherNumber,
      note: note || "Cash transferred to bank",
      createdAt: `${transactionDate}T00:00:00.000Z`
    });

    submitButton.disabled = true;
    try {
      await saveState();
      form.reset();
      document.querySelector("#transactionDate").value = today();
      render();
      setMode(mode);
    } catch (error) {
      alert("Cash to bank transfer could not be saved.");
      console.error(error);
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  const existingMember = pickedMember || state.customers.find((item) => item.account === account || item.name.toLowerCase() === name.toLowerCase());
  if ((mode === "loan" || mode === "payment" || mode === "loanClose") && !existingMember) {
    alert("Please select an existing member before issuing loan or receiving EMI payment.");
    return;
  }

  const customer = existingMember || findOrCreateCustomer(name, account, data);
  let loanApplication = null;
  let receipt = null;
  let paymentDetails = {};

  if (!isAdmin() && transactionDate !== today()) {
    alert("Only admin can enter backday transactions.");
    return;
  }

  if (mode === "deposit") {
    customer.deposits += amount;
  }

  if (mode === "loan") {
    const interestRate = Number(data.get("interestRate")) || 0;
    const termMonths = Number(data.get("termMonths")) || 1;
    const schedule = calculateLoanSchedule(amount, interestRate, termMonths);
    const interest = schedule.totalInterest;
    customer.loanBalance = rupees(customer.loanBalance + amount);
    customer.interestDue = Number(customer.interestDue) || 0;
    customer.loanInterestRate = interestRate;
    customer.loanLastInterestDate = String(data.get("loanIssueDate") || "").trim() || transactionDate;
    customer.termMonths = termMonths;
    customer.emiAmount = schedule.emi;
    loanApplication = addLoanApplication(customer, amount, interestRate, termMonths, interest, data);
  }

  if (mode === "payment") {
    accrueDailyInterest(customer, transactionDate);
    const loanPenalty = Math.max(Number(data.get("loanPaymentPenalty")) || 0, 0);
    let remainingPayment = Math.max(amount, 0);
    const paidInterest = Math.min(customer.interestDue, remainingPayment);
    customer.interestDue -= paidInterest;
    remainingPayment -= paidInterest;
    const principalBefore = customer.loanBalance;
    customer.loanBalance = rupees(Math.max(customer.loanBalance - remainingPayment, 0));
    const principalPaid = rupees(principalBefore - customer.loanBalance);
    if (principalPaid > 0) {
      customer.termMonths = customer.loanBalance > 0 ? Math.max((Number(customer.termMonths) || 1) - 1, 1) : 0;
      recalculateRemainingEmi(customer);
    }
    paymentDetails = {
      interestPaid: rupees(paidInterest),
      principalPaid,
      loanPenalty: rupees(loanPenalty)
    };
    customer.lastEmiPaidDate = emiPaidDate || today();
  }

  if (mode === "loanClose") {
    const closeDate = String(data.get("loanCloseDate") || transactionDate || today()).trim();
    accrueDailyInterest(customer, closeDate);
    const closingCharge = Number(data.get("loanCloseCharge")) || 0;
    const discountGiven = Number(data.get("loanCloseDiscount")) || 0;
    const principalBefore = Number(customer.loanBalance) || 0;
    const interestBefore = Number(customer.interestDue) || 0;
    const expectedSettlement = Math.max(principalBefore + interestBefore + closingCharge - discountGiven, 0);
    const receivedAmount = Number.isFinite(amount) && amount > 0 ? amount : expectedSettlement;
    paymentDetails = {
      interestPaid: rupees(interestBefore),
      principalPaid: rupees(principalBefore),
      closingCharge: rupees(closingCharge),
      discountGiven: rupees(discountGiven)
    };
    customer.loanBalance = 0;
    customer.interestDue = 0;
    customer.termMonths = 0;
    customer.emiAmount = 0;
    customer.lastEmiPaidDate = closeDate;
    customer.loanLastInterestDate = closeDate;
    paymentDetails.receivedAmount = rupees(receivedAmount);
  }

  const transactionType = mode === "loanClose" ? "loan-close" : mode;
  const transactionAmount = mode === "loanClose"
    ? paymentDetails.receivedAmount
    : mode === "payment"
      ? amount + (Number(paymentDetails.loanPenalty) || 0)
      : amount;
  const transaction = addTransaction(transactionType, customer, transactionAmount, note, mode === "payment" || mode === "loanClose" ? customer.lastEmiPaidDate : "", transactionDate, {
    ...paymentDetails,
    method:
      mode === "deposit"
        ? String(data.get("depositMethod") || "cash")
        : mode === "payment"
          ? String(data.get("paymentMethod") || "cash")
        : mode === "loanClose"
          ? String(data.get("loanCloseMethod") || "cash")
          : ""
  });
  if (mode === "payment" || mode === "loanClose") {
    receipt = transaction;
  }
  submitButton.disabled = true;

  try {
    await saveState();
    if (loanApplication) {
      printLoanApplication(loanApplication);
    }

    if (receipt) {
      selectedReceiptId = receipt.id;
      renderReceipt(receipt);
    }

    form.reset();
    document.querySelector("#interestRate").value = 12;
    document.querySelector("#termMonths").value = 12;
    document.querySelector("#emiPaidDate").value = today();
    document.querySelector("#paymentMethod").value = "cash";
    document.querySelector("#loanPaymentPenalty").value = 0;
    document.querySelector("#loanCloseDate").value = today();
    document.querySelector("#loanCloseCharge").value = 0;
    document.querySelector("#loanCloseDiscount").value = 0;
    document.querySelector("#loanIssueDate").value = today();
    document.querySelector("#transactionDate").value = today();
    render();
    setMode(mode);
  } catch (error) {
    alert("Data could not be saved. Please make sure Banki-App is running.");
    console.error(error);
  } finally {
    submitButton.disabled = false;
  }
}

function renderSummary() {
  const totals = state.customers.reduce(
    (sum, customer) => {
      sum.deposits += customer.deposits;
      sum.loans += customer.loanBalance;
      sum.interest += currentInterestDue(customer);
      return sum;
    },
    { deposits: 0, loans: 0, interest: 0 }
  );
  const accounting = accountingTotals();
  const lastLoanCloseTransaction = state.transactions
    .filter((transaction) => transaction.type === "loan-close")
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];

  document.querySelector("#totalDeposits").textContent = money(totals.deposits);
  document.querySelector("#totalLoans").textContent = money(totals.loans);
  document.querySelector("#interestDue").textContent = money(totals.interest);
  document.querySelector("#customerCount").textContent = state.customers.length;
  document.querySelector("#depositDueCount").textContent = depositDueMembers().length;
  document.querySelector("#cashBalance").textContent = money(accounting.cashInHand);
  document.querySelector("#bankBalance").textContent = money(accounting.bankBalance);
  document.querySelector("#lastLoanClosedDate").textContent = state.accountingSettings?.lastLoanClosedDate
    ? nepaliDate(state.accountingSettings.lastLoanClosedDate)
    : lastLoanCloseTransaction
      ? nepaliDate(lastLoanCloseTransaction.createdAt)
      : "No loan closed yet";
  const updatedBy = state.audit?.lastUpdatedBy || "-";
  const updatedAt = state.audit?.lastUpdatedAt ? nepaliDateTime(state.audit.lastUpdatedAt) : "";
  document.querySelector("#lastUpdatedBy").textContent = updatedAt ? `${updatedBy} ${updatedAt}` : updatedBy;
}

function renderFinancialStatement() {
  renderSummary();
}

function renderTransactions() {
  const container = document.querySelector("#transactionList") || activityList;
  if (!container) {
    return;
  }

  container.innerHTML = state.transactions
    .map((t) => `
      <div>
        ${escapeHtml(t.customer)} - ${escapeHtml(t.account)} | ${money(t.amount)}
        <button onclick="deleteTransactionById('${t.id}')">Delete</button>
      </div>
    `)
    .join("");
}

async function deleteTransactionById(transactionId) {
  if (!isAdmin()) {
    alert("Only admin can delete transactions.");
    return;
  }

  const password = await askMaskedPassword("Enter delete password to remove this transaction.");
  if (password !== DELETE_TRANSACTION_PASSWORD) {
    alert("Your password is wrong. Transaction was not deleted.");
    return;
  }

  state.transactions = state.transactions.filter((t) => t.id !== transactionId);

  state.audit = {
    lastUpdatedBy: currentUserLabel(),
    lastUpdatedAt: new Date().toISOString()
  };

  await saveState();
  renderFinancialStatement();
  renderTransactions();
}

function resetDemoData() {
  state = cloneData(starterData);
  saveState();
  renderFinancialStatement();
  alert("Demo data cleared!");
}

function renderCustomers() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    customerTable.innerHTML = `<tr><td class="empty" colspan="14">Search a member name or account number to show member profile details.</td></tr>`;
    return;
  }

  const customers = state.customers.filter((customer) => {
    return customer.name.toLowerCase().includes(query) || customer.account.toLowerCase().includes(query);
  });

  if (customers.length === 0) {
    customerTable.innerHTML = `<tr><td class="empty" colspan="12">No customer records found.</td></tr>`;
    return;
  }

  customerTable.innerHTML = customers
    .map(
      (customer) => `
      <tr>
        <td>
          <button class="link-button" type="button" data-fill="${customer.id}">${escapeHtml(customer.name)}</button>
          <span class="muted">${escapeHtml(customer.memberNumber || "No member number")} | ${customer.loanBalance > 0 ? "Loan customer" : "Deposit customer"}</span>
        </td>
        <td>${escapeHtml(customer.account)}</td>
        <td>${escapeHtml(customer.phoneNumber || "-")}</td>
        <td>${escapeHtml(customer.address || "-")}</td>
        <td>${money(customer.deposits)}</td>
        <td class="loan-balance">${money(depositPenalty(customer))}</td>
        <td class="loan-balance">${money(customer.loanBalance)}</td>
        <td class="loan-balance">${money(currentInterestDue(customer))}</td>
        <td class="loan-balance">${money(customer.loanBalance + currentInterestDue(customer) + currentLoanPenaltyDue(customer))}</td>
        <td>${customer.emiAmount ? money(customer.emiAmount) : "-"}</td>
        <td>${customer.lastEmiPaidDate ? nepaliDate(customer.lastEmiPaidDate) : "-"}</td>
        <td>${nepaliDate(customer.lastActivity)}</td>
        <td class="row-actions">
          <button class="row-action" type="button" data-fill="${customer.id}">Use</button>
          <button class="row-action" type="button" data-edit-member="${customer.id}">Edit</button>
          <button class="row-action" type="button" data-statement="${customer.id}">Loan Statement</button>
          <button class="row-action" type="button" data-saving-statement="${customer.id}">Deposit Statement</button>
          <button class="row-action" type="button" data-loan-print="${customer.id}">Loan App</button>
          ${isAdmin() ? `<button class="row-action danger-action" type="button" data-delete-customer="${customer.id}">Delete</button>` : ""}
        </td>
      </tr>`
    )
    .join("");
}

function renderActivity() {
  const recent = state.transactions.slice(0, 8);

  if (recent.length === 0) {
    activityList.innerHTML = `<div class="empty">No transactions yet.</div>`;
    return;
  }

  activityList.innerHTML = recent
    .map(
      (item) => `
      <article class="activity-item">
        <span class="badge ${item.type}">${item.type}</span>
        <div>
          <strong>${escapeHtml(item.customer)} - ${escapeHtml(item.account)}</strong>
          <div class="muted">${escapeHtml(transactionNote(item))} - ${nepaliDateTime(item.createdAt)}</div>
        </div>
        <div class="activity-actions">
          <strong>${money(item.amount)}</strong>
          ${item.loanPenalty ? `<small>Penalty: ${money(item.loanPenalty)}</small>` : ""}
          ${item.type === "payment" || item.type === "loan-close" ? `<button class="row-action" type="button" data-receipt="${item.id}">Receipt</button>` : ""}
          ${isAdmin() ? `<button class="row-action danger-action" type="button" onclick="deleteTransactionById('${item.id}')">Delete</button>` : ""}
        </div>
      </article>`
    )
    .join("");
}

function addMonths(dateValue, months) {
  const date = parseAppDate(dateValue);
  const target = new Date(date);
  target.setMonth(target.getMonth() + Math.max(Number(months) || 0, 0));
  return target;
}

function isoDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function monthsUntil(dateValue) {
  const todayDate = parseAppDate(today());
  const maturityDate = parseAppDate(dateValue);
  if (maturityDate <= todayDate) {
    return 0;
  }
  const years = maturityDate.getFullYear() - todayDate.getFullYear();
  const months = maturityDate.getMonth() - todayDate.getMonth();
  const dayAdjustment = maturityDate.getDate() > todayDate.getDate() ? 1 : 0;
  return Math.max((years * 12) + months + dayAdjustment, 0);
}

function applicationForLoanGroup(customer, group) {
  const loanTransaction = group.transactions.find((transaction) => transaction.type === "loan");
  const loanDate = loanTransaction?.createdAt ? parseAppDate(loanTransaction.createdAt) : null;
  const accountApplications = state.loanApplications.filter((application) => {
    return application.account === customer.account || application.customerId === customer.id;
  });

  if (!accountApplications.length) {
    return null;
  }

  if (!loanDate) {
    return accountApplications[0];
  }

  return accountApplications.find((application) => {
    const applicationDate = parseAppDate(application.issueDate || application.createdAt);
    return Math.abs(applicationDate - loanDate) <= 86400000;
  }) || accountApplications[0];
}

function loanHolderInterestTotals() {
  let interestPaid = 0;
  let interestReceivable = 0;

  state.customers.forEach((customer) => {
    const loanTransactions = state.transactions.filter((transaction) => {
      return transaction.account === customer.account && (transaction.type === "loan" || transaction.type === "payment" || transaction.type === "loan-close");
    });

    loanStatementGroups(customer, loanTransactions).forEach((group) => {
      const loanIssued = group.transactions
        .filter((transaction) => transaction.type === "loan")
        .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);

      if (!loanIssued) {
        return;
      }

      const payments = group.transactions.filter((transaction) => transaction.type === "payment" || transaction.type === "loan-close");
      const principalPaid = payments.reduce((sum, transaction) => sum + (Number(transaction.principalPaid) || 0), 0);
      const outstandingPrincipal = Math.max(loanIssued - principalPaid, 0);
      const application = applicationForLoanGroup(customer, group);
      const latestActivity = group.transactions
        .filter((transaction) => transaction.createdAt)
        .map((transaction) => isoDate(parseAppDate(transaction.createdAt)))
        .sort()
        .pop() || application?.issueDate || today();
      const rate = Number(application?.interestRate || customer.loanInterestRate) || 0;

      interestPaid += payments.reduce((sum, transaction) => sum + (Number(transaction.interestPaid) || 0), 0);
      interestReceivable += outstandingPrincipal > 0 && rate > 0
        ? Math.ceil(outstandingPrincipal * (rate / 100) / 365 * daysBetween(latestActivity, today()))
        : 0;
    });
  });

  return {
    interestPaid,
    interestReceivable
  };
}

function renderLoanHolderSummary() {
  const summaryBody = document.querySelector("#loanHolderSummary");
  if (!summaryBody) {
    return;
  }

  const rows = [];
  let totalLoanIssued = 0;
  let totalInterestPaid = 0;
  let totalInterestReceivable = 0;
  let totalPenaltyPaid = 0;
  let totalReturned = 0;
  let totalOutstandingPrincipal = 0;
  state.customers.forEach((customer) => {
    const loanTransactions = state.transactions.filter((transaction) => {
      return transaction.account === customer.account && (transaction.type === "loan" || transaction.type === "payment" || transaction.type === "loan-close");
    });

    loanStatementGroups(customer, loanTransactions).forEach((group) => {
      const loanIssued = group.transactions
        .filter((transaction) => transaction.type === "loan")
        .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);

      if (!loanIssued) {
        return;
      }

      const payments = group.transactions.filter((transaction) => transaction.type === "payment" || transaction.type === "loan-close");
      const principalPaid = payments.reduce((sum, transaction) => sum + (Number(transaction.principalPaid) || 0), 0);
      const interestPaid = payments.reduce((sum, transaction) => sum + (Number(transaction.interestPaid) || 0), 0);
      const penaltyPaid = payments.reduce((sum, transaction) => {
        return sum + (Number(transaction.loanPenalty) || 0) + (Number(transaction.closingCharge) || 0);
      }, 0);
      const returnedAmount = payments.reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
      const outstandingPrincipal = Math.max(loanIssued - principalPaid, 0);
      const application = applicationForLoanGroup(customer, group);
      const termMonths = Number(application?.termMonths || customer.termMonths) || 0;
      const issueDate = application?.issueDate || group.transactions.find((transaction) => transaction.type === "loan")?.createdAt || today();
      const maturityDate = isoDate(addMonths(issueDate, termMonths));
      const remainingMonths = monthsUntil(maturityDate);
      const latestActivity = group.transactions
        .filter((transaction) => transaction.createdAt)
        .map((transaction) => isoDate(parseAppDate(transaction.createdAt)))
        .sort()
        .pop() || issueDate;
      const rate = Number(application?.interestRate || customer.loanInterestRate) || 0;
      const interestReceivable = outstandingPrincipal > 0 && rate > 0
        ? Math.ceil(outstandingPrincipal * (rate / 100) / 365 * daysBetween(latestActivity, today()))
        : 0;
      const groupLabel = group.label && group.label !== "Loan Statement" ? ` (${escapeHtml(group.label)})` : "";
      totalLoanIssued += loanIssued;
      totalInterestPaid += interestPaid;
      totalInterestReceivable += interestReceivable;
      totalPenaltyPaid += penaltyPaid;
      totalReturned += returnedAmount;
      totalOutstandingPrincipal += outstandingPrincipal;

      rows.push(`
        <tr class="${remainingMonths === 0 ? "matured-loan-row" : ""}">
          <td><strong>${escapeHtml(customer.name)}${groupLabel}</strong><span class="muted">${escapeHtml(customer.account)}</span></td>
          <td>${termMonths ? `${termMonths} months` : "-"}<span class="muted">Maturity: ${nepaliDate(maturityDate)}</span></td>
          <td>${money(loanIssued)}</td>
          <td>${money(interestPaid)}</td>
          <td>${money(interestReceivable)}</td>
          <td>${money(penaltyPaid)}</td>
          <td>${money(returnedAmount)}</td>
          <td>${money(outstandingPrincipal)}</td>
          <td>${remainingMonths}</td>
        </tr>
      `);
    });
  });

  if (!rows.length) {
    summaryBody.innerHTML = `<tr><td class="empty" colspan="9">No loan holders found.</td></tr>`;
    return;
  }

  summaryBody.innerHTML = `${rows.join("")}
    <tr class="summary-total-row">
      <th>Total</th>
      <th>-</th>
      <th>${money(totalLoanIssued)}</th>
      <th>${money(totalInterestPaid)}</th>
      <th>${money(totalInterestReceivable)}</th>
      <th>${money(totalPenaltyPaid)}</th>
      <th>${money(totalReturned)}</th>
      <th>${money(totalOutstandingPrincipal)}</th>
      <th>-</th>
    </tr>`;
}

function renderDepositTicks() {
  const members = state.customers.filter((customer) => Number(customer.fixedDepositAmount) > 0);
  const selectedYear = Number(selectedDepositMonthKey.slice(0, 4)) || new Date().getFullYear();
  renderDepositDueMonthOptions(selectedYear);
  depositMonthTabs.innerHTML = monthKeysForYear(selectedYear)
    .map((monthKey) => {
      const paidCount = members.filter((customer) => isDepositPaidThisMonth(customer, monthKey)).length;
      return `
        <button class="month-tab ${monthKey === selectedDepositMonthKey ? "active" : ""}" type="button" data-deposit-month="${monthKey}">
          <strong>${monthNumberLabel(monthKey)}</strong>
          <span>${monthLabel(monthKey)}</span>
          <small>${paidCount}/${members.length}</small>
        </button>`;
    })
    .join("");

  if (members.length === 0) {
    depositTickList.innerHTML = `<div class="empty mini-empty">No monthly deposit members found.</div>`;
    return;
  }

  depositTickList.innerHTML = members
    .map(
      (customer) => {
        const transaction = monthlyDepositTransaction(customer, selectedDepositMonthKey);
        const paid = Boolean(transaction);
        return `
        <label class="deposit-tick-item">
          <input type="checkbox" data-deposit-paid="${customer.id}" data-deposit-month="${selectedDepositMonthKey}" ${paid ? "checked" : ""} />
          <span>
            <strong>${escapeHtml(customer.name)}</strong>
            <small>${escapeHtml(customer.account)} | Month ${monthNumberLabel(selectedDepositMonthKey)} ${monthLabel(selectedDepositMonthKey)} | Due: ${nepaliDate(monthDueDate(customer, selectedDepositMonthKey))}</small>
            <small>${paid ? `Deposited on ${nepaliDate(transaction.createdAt)} | ${money(transaction.amount)} | ${escapeHtml(transaction.method || "-")}` : `Pending | Monthly: ${money(customer.fixedDepositAmount)}`}</small>
          </span>
        </label>`;
      }
    )
    .join("");
}

function renderDepositDueMonthOptions(year = new Date().getFullYear()) {
  if (!depositDueMonthInput) {
    return;
  }
  const months = monthKeysForYear(year);
  depositDueMonthInput.innerHTML = months
    .map((monthKey) => `<option value="${monthKey}">${monthNumberLabel(monthKey)} ${monthLabel(monthKey)} ${toNepaliDateParts(monthEndDate(monthKey))?.year || ""} BS</option>`)
    .join("");
  depositDueMonthInput.value = months.includes(selectedDepositMonthKey) ? selectedDepositMonthKey : currentMonthKey();
}

function updateDepositConfirmNepaliDates() {
  const depositDate = appDateFromNepaliOrAdInput(document.querySelector("#confirmDepositDate")?.value);
  const absentDate = appDateFromNepaliOrAdInput(document.querySelector("#confirmAbsentDate")?.value);
  const depositNepali = document.querySelector("#confirmDepositDateNepali");
  const absentNepali = document.querySelector("#confirmAbsentDateNepali");

  if (depositNepali) {
    depositNepali.textContent = depositDate ? `Selected: ${nepaliDate(depositDate)}` : "Use YYYY/MM/DD in Nepali date.";
  }
  if (absentNepali) {
    absentNepali.textContent = absentDate ? `Selected: ${nepaliDate(absentDate)}` : "Use YYYY/MM/DD in Nepali date.";
  }
}

function renderLoanApplication(application = state.loanApplications[0]) {
  const section = document.querySelector("#loanApplicationSection");
  const printButton = document.querySelector("#printLoanApplication");
  if (!application) {
    section.classList.add("empty-application");
    printButton.disabled = true;
    return;
  }

  section.classList.remove("empty-application");
  printButton.disabled = false;
  const customer = state.customers.find((item) => item.id === application.customerId || item.account === application.account);
  const citizenship = application.citizenship || customer?.citizenship || "-";
  const citizenshipDocument = application.citizenshipDocument || customer?.citizenshipDocument || "";
  const citizenshipDocumentName = application.citizenshipDocumentName || customer?.citizenshipDocumentName || "";
  const fields = {
    issueDate: nepaliDate(application.issueDate),
    name: application.name,
    account: application.account,
    memberNumber: application.memberNumber || customer?.memberNumber || "-",
    phoneNumber: application.phoneNumber || customer?.phoneNumber || "-",
    address: application.address || customer?.address || "-",
    citizenship,
    citizenshipDocumentName: citizenshipDocumentName || "-",
    amount: money(application.amount),
    interestRate: `${Number(application.interestRate) || 0}% yearly`,
    interest: money(application.interest),
    term: `${application.termMonths} months`,
    emi: money(application.emiAmount),
    emiPrincipal: money(Math.max((Number(application.emiAmount) || 0) - Math.ceil((Number(application.interest) || 0) / Math.max(Number(application.termMonths) || 1, 1)), 0)),
    emiInterest: money(Math.ceil((Number(application.interest) || 0) / Math.max(Number(application.termMonths) || 1, 1))),
    purpose: application.purpose || "-",
    collateral: application.collateral || "-",
    guarantor: application.guarantor || "-"
  };

  Object.entries(fields).forEach(([key, value]) => {
    document.querySelectorAll(`[data-loan-field="${key}"]`).forEach((field) => {
      field.textContent = value;
    });
  });

  const documentPreview = document.querySelector("#loanCitizenshipDocumentPreview");
  if (documentPreview) {
    documentPreview.innerHTML = loanCitizenshipDocumentPreview(citizenshipDocument, citizenshipDocumentName);
  }
}

function latestLoanApplicationForCustomer(customer) {
  return state.loanApplications.find((application) => {
    return application.customerId === customer.id || application.account === customer.account;
  });
}

function applicationFromCustomer(customer) {
  const interestDue = currentInterestDue(customer);
  if (customer.loanBalance + interestDue <= 0) {
    return null;
  }

  const termMonths = customer.termMonths || 1;
  const totalDue = customer.loanBalance + interestDue;
  return {
    id: `generated-${customer.id}`,
    customerId: customer.id,
    name: customer.name,
    account: customer.account,
    amount: customer.loanBalance,
    interestRate: customer.loanInterestRate || 0,
    termMonths,
    interest: interestDue,
    emiAmount: customer.emiAmount || Math.ceil(totalDue / termMonths),
    issueDate: customer.lastActivity || today(),
    purpose: "Existing loan record",
    address: customer.address || "-",
    citizenship: customer.citizenship || "-",
    citizenshipDocument: customer.citizenshipDocument || "",
    citizenshipDocumentName: customer.citizenshipDocumentName || "",
    collateral: "-",
    guarantor: customer.nomineeName || "-",
    memberNumber: customer.memberNumber || "-",
    phoneNumber: customer.phoneNumber || "-",
    createdAt: new Date().toISOString()
  };
}

function latestLoanApplicationForCustomer(customer) {
  return state.loanApplications.find((application) => {
    return application.customerId === customer.id || application.account === customer.account;
  });
}

function loanStatementGroups(customer, transactions) {
  const keepCombined = customer.account === "WF-2026-0010";
  const sorted = transactions.slice().sort((left, right) => {
    const dateDifference = parseAppDate(left.createdAt) - parseAppDate(right.createdAt);
    if (dateDifference !== 0) {
      return dateDifference;
    }
    const order = { loan: 0, payment: 1, "loan-close": 2 };
    return (order[left.type] ?? 9) - (order[right.type] ?? 9);
  });

  if (keepCombined) {
    return [{ id: "combined", label: "Loan Statement", transactions: sorted }];
  }

  const groups = [];
  let activeGroup = null;
  sorted.forEach((transaction) => {
    if (transaction.type === "loan" || !activeGroup) {
      activeGroup = {
        id: transaction.loanId || transaction.id || `loan-${groups.length + 1}`,
        label: `Loan Statement ${groups.length + 1}`,
        transactions: []
      };
      groups.push(activeGroup);
    }
    const targetGroup = transaction.loanId
      ? groups.find((group) => group.id === transaction.loanId) || activeGroup
      : activeGroup;
    targetGroup.transactions.push(transaction);
  });

  return groups;
}

function renderStatement(customer) {
  document.querySelector('[data-statement-field="date"]').textContent = nepaliDate(today());
  document.querySelector('[data-statement-field="name"]').textContent = customer.name;
  document.querySelector('[data-statement-field="account"]').textContent = customer.account;
  document.querySelector('[data-statement-field="principal"]').textContent = money(customer.loanBalance);
  const interestDue = currentInterestDue(customer);
  const penaltyDue = currentLoanPenaltyDue(customer);
  document.querySelector('[data-statement-field="interest"]').textContent = money(interestDue);
  document.querySelector('[data-statement-field="penaltyDue"]').textContent = money(penaltyDue);
  document.querySelector('[data-statement-field="totalDue"]').textContent = money(customer.loanBalance + interestDue + penaltyDue);
  document.querySelector('[data-statement-field="emi"]').textContent = customer.emiAmount ? money(customer.emiAmount) : "-";
  document.querySelector('[data-statement-field="lastEmi"]').textContent = customer.lastEmiPaidDate ? nepaliDate(customer.lastEmiPaidDate) : "-";

  const statementTransactions = state.transactions
    .filter((transaction) => transaction.account === customer.account && (transaction.type === "loan" || transaction.type === "payment" || transaction.type === "loan-close"));
  const tables = loanStatementGroups(customer, statementTransactions)
    .map((group) => {
      const loanIssued = group.transactions
        .filter((transaction) => transaction.type === "loan")
        .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
      const principalPaid = group.transactions
        .filter((transaction) => transaction.type === "payment" || transaction.type === "loan-close")
        .reduce((sum, transaction) => sum + (Number(transaction.principalPaid) || 0), 0);
      const interestPaid = group.transactions
        .filter((transaction) => transaction.type === "payment" || transaction.type === "loan-close")
        .reduce((sum, transaction) => sum + (Number(transaction.interestPaid) || 0), 0);
      const remaining = Math.max(loanIssued - principalPaid, 0);
      const rows = group.transactions.map((transaction) => {
        const paymentLike = transaction.type === "payment" || transaction.type === "loan-close";
        return `
        <tr>
          <td>${nepaliDate(transaction.createdAt)}</td>
          <td>${escapeHtml(transaction.type)}</td>
          <td>${money(transaction.amount)}</td>
          <td>${paymentLike ? money(transaction.principalPaid || 0) : "-"}</td>
          <td>${paymentLike ? money(transaction.interestPaid || 0) : "-"}</td>
          <td>${paymentLike ? money(transaction.loanPenalty || 0) : "-"}</td>
          <td>${transaction.type === "loan-close" ? money(transaction.closingCharge || 0) : "-"}</td>
          <td>${transaction.type === "loan-close" ? money(transaction.discountGiven || 0) : "-"}</td>
          <td>${escapeHtml(transaction.method || "-")}</td>
          <td>${transaction.emiPaidDate ? nepaliDate(transaction.emiPaidDate) : "-"}</td>
          <td>${escapeHtml(transaction.note || "-")}</td>
        </tr>`;
      }).join("");
      return `
        <div class="loan-statement-block">
          <div class="loan-statement-title">
            <h3>${escapeHtml(group.label)}</h3>
            <p>Loan: ${money(loanIssued)} | Principal paid: ${money(principalPaid)} | Interest paid: ${money(interestPaid)} | Remaining: ${money(remaining)}</p>
          </div>
          <table class="document-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Fine / Penalty</th>
                <th>Closing Charge / Penalty</th>
                <th>Discount</th>
                <th>Method</th>
                <th>EMI Date</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>${rows || `<tr><td colspan="11">No transactions found for this loan.</td></tr>`}</tbody>
          </table>
        </div>`;
    })
    .join("");

  document.querySelector("#statementTables").innerHTML = tables || `<div class="empty">No loan or EMI payment transactions found.</div>`;
}

function renderSavingStatement(customer) {
  document.querySelector('[data-saving-field="date"]').textContent = nepaliDate(today());
  document.querySelector('[data-saving-field="name"]').textContent = customer.name;
  document.querySelector('[data-saving-field="account"]').textContent = customer.account;
  document.querySelector('[data-saving-field="deposits"]').textContent = money(customer.deposits);

  const deposits = state.transactions.filter((transaction) => transaction.account === customer.account && transaction.type === "deposit");
  const depositCollected = deposits.reduce((sum, transaction) => {
    const penalty = depositPenaltyFine(transaction);
    return sum + Math.max((Number(transaction.amount) || 0) - penalty, 0);
  }, 0);
  const penaltyCollected = deposits.reduce((sum, transaction) => sum + depositPenaltyFine(transaction), 0);

  document.querySelector('[data-saving-field="depositCollected"]').textContent = money(depositCollected);
  document.querySelector('[data-saving-field="penaltyCollected"]').textContent = money(penaltyCollected);

  const rows = deposits
    .map(
      (transaction) => {
        const penalty = depositPenaltyFine(transaction);
        const total = Number(transaction.amount) || 0;
        const depositOnly = Math.max(total - penalty, 0);
        return `
          <tr>
            <td>${nepaliDate(transaction.createdAt)}</td>
            <td>${money(depositOnly)}</td>
            <td>${escapeHtml(transaction.method || "-")}</td>
            <td>${money(penalty)}</td>
            <td>${money(total)}</td>
            <td>${escapeHtml(transaction.note || "-")}</td>
          </tr>`;
      }
    )
    .join("");
  document.querySelector("#savingStatementRows").innerHTML = rows || `<tr><td colspan="6">No saving deposits found.</td></tr>`;
}

function renderReceipt(transaction) {
  const customer = state.customers.find((item) => item.account === transaction.account);
  const principal = customer ? customer.loanBalance : transaction.principalAfter;
  const interest = customer ? customer.interestDue : transaction.interestAfter;
  const fields = {
    receiptNo: transaction.receiptNo || transaction.id,
    date: nepaliDate(transaction.createdAt),
    emiDate: transaction.emiPaidDate ? nepaliDate(transaction.emiPaidDate) : "-",
    name: transaction.customer,
    account: transaction.account,
    method: transaction.method === "bank" ? "Bank" : transaction.method === "cash" ? "Cash" : "-",
    amount: money(transaction.amount),
    loanPenalty: money(transaction.loanPenalty || 0),
    principal: money(principal),
    interest: money(interest),
    totalDue: money(principal + interest),
    note: transaction.note || "-"
  };

  Object.entries(fields).forEach(([key, value]) => {
    document.querySelector(`[data-receipt-field="${key}"]`).textContent = value;
  });
}

function renderDepositDueReport(monthKey = currentMonthKey()) {
  const reportMonth = normalizeMonthKey(monthKey || currentMonthKey());
  document.querySelector("#depositDueReportDate").textContent = nepaliDate(today());
  document.querySelector("#depositDueReportMonth").textContent = nepaliMonthLabel(reportMonth);
  const rows = state.customers
    .filter((customer) => Number(customer.fixedDepositAmount) > 0)
    .map((customer) => {
      const transaction = monthlyDepositTransaction(customer, reportMonth);
      const deposited = Boolean(transaction);
      const penaltyFine = depositPenaltyFine(transaction);
      const collected = deposited ? Number(transaction.amount) || 0 : 0;
      const remaining = deposited ? 0 : Number(customer.fixedDepositAmount) + depositPenalty(customer, reportMonth);
      return `
        <tr>
          <td>${escapeHtml(customer.name)}<br><span class="muted">${escapeHtml(customer.memberNumber || "-")}</span></td>
          <td>${escapeHtml(customer.account)}</td>
          <td>${money(customer.fixedDepositAmount)}</td>
          <td>${deposited ? "Deposited" : "Remaining"}</td>
          <td>${deposited ? nepaliDate(transaction.createdAt) : "-"}</td>
          <td>${deposited ? escapeHtml(transaction.method || "-") : "-"}</td>
          <td>${money(collected)}</td>
          <td>${money(penaltyFine)}</td>
          <td>${money(remaining)}</td>
        </tr>`;
    })
    .join("");

  document.querySelector("#depositDueRows").innerHTML =
    rows || `<tr><td colspan="9">No monthly deposit members found.</td></tr>`;
}

function renderMonthlyCollectionReport(monthKey = currentMonthKey()) {
  const reportMonth = normalizeMonthKey(monthKey || currentMonthKey());
  document.querySelector("#monthlyCollectionMonth").textContent = nepaliMonthLabel(reportMonth);
  document.querySelector("#monthlyCollectionDate").textContent = nepaliDate(today());
  const rows = state.customers
    .filter((customer) => Number(customer.fixedDepositAmount) > 0)
    .map((customer) => {
      const transaction = monthlyDepositTransaction(customer, reportMonth);
      const deposited = Boolean(transaction);
      const penaltyFine = depositPenaltyFine(transaction);
      const collected = deposited ? Number(transaction.amount) || 0 : 0;
      return `
        <tr>
          <td>${escapeHtml(customer.name)}<br><span class="muted">${escapeHtml(customer.memberNumber || "-")}</span></td>
          <td>${escapeHtml(customer.account)}</td>
          <td>${money(customer.fixedDepositAmount)}</td>
          <td>${deposited ? "Deposited" : "Remaining"}</td>
          <td>${deposited ? nepaliDate(transaction.createdAt) : "-"}</td>
          <td>${deposited ? escapeHtml(transaction.method || "-") : "-"}</td>
          <td>${money(collected)}</td>
          <td>${money(penaltyFine)}</td>
          <td>${deposited ? money(0) : money(Number(customer.fixedDepositAmount) + depositPenalty(customer, reportMonth))}</td>
        </tr>`;
    })
    .join("");

  document.querySelector("#monthlyCollectionRows").innerHTML =
    rows || `<tr><td colspan="9">No monthly deposit members found.</td></tr>`;
}

function renderLatePenaltyReport() {
  document.querySelector("#latePenaltyReportDate").textContent = nepaliDate(today());
  const rows = state.customers
    .filter((customer) => Number(customer.fixedDepositAmount) > 0 && isLateDeposit(customer))
    .map(
      (customer) => `
        <tr>
          <td>${escapeHtml(customer.name)}</td>
          <td>${escapeHtml(customer.account)}</td>
          <td>${money(customer.fixedDepositAmount)}</td>
          <td>${nepaliDate(monthDueDate(customer))}</td>
          <td>${money(50)}</td>
        </tr>`
    )
    .join("");

  document.querySelector("#latePenaltyRows").innerHTML = rows || `<tr><td colspan="5">No late deposit penalties.</td></tr>`;
}

function renderAbsentPenaltyReport() {
  document.querySelector("#absentPenaltyReportDate").textContent = nepaliDate(today());
  const allAbsentRows = clickedAbsentRecords()
    .sort((left, right) => {
      const monthSort = depositStatementSortValue(absentRecordPeriodKey(left)) - depositStatementSortValue(absentRecordPeriodKey(right));
      return monthSort || String(left.name || "").localeCompare(String(right.name || ""));
    });
  const savedRows = allAbsentRows.map(
    (record) => `
      <tr>
        <td>${escapeHtml(record.name)}</td>
        <td>${escapeHtml(record.account)}</td>
        <td>${record.absentDateLabel || (record.absentDate ? nepaliDate(record.absentDate) : "-")}</td>
        <td>${record.month ? nepaliMonthLabel(record.month) : "-"}</td>
        <td>${money(record.collectedAmount || 0)}</td>
        <td>${money(record.fine || 100)}</td>
      </tr>`
  );
  const rows = savedRows.join("");

  document.querySelector("#absentPenaltyRows").innerHTML = rows || `<tr><td colspan="6">No absent penalties.</td></tr>`;
}

function clickedAbsentRecords() {
  const byKey = new Map();
  state.absentRecords.forEach((record) => {
    const key = `${record.account}-${absentRecordPeriodKey(record) || record.absentDate || record.id}`;
    byKey.set(key, record);
  });

  state.transactions
    .filter((transaction) => transaction.type === "deposit" && transaction.absent)
    .forEach((transaction) => {
      const key = `${transaction.account}-${transactionDepositPeriodKey(transaction) || transaction.absentDate || transaction.id}`;
      if (byKey.has(key)) {
        return;
      }
      byKey.set(key, {
        id: transaction.id,
        customerId: transaction.customerId || "",
        name: transaction.customer,
        account: transaction.account,
        month: transactionDepositPeriodKey(transaction),
        absentDate: transaction.absentDate || transaction.createdAt || "",
        collectedAmount: Number(transaction.absentFine) || 0,
        fine: Number(transaction.absentFine) || 0,
        note: transaction.note || "",
        manualAbsent: true
      });
    });

  return [...byKey.values()];
}

function transactionMonthKey(transaction) {
  const noteMonth = monthKeyFromDepositNote(transaction.note);
  if (noteMonth) {
    return noteMonth;
  }

  const value = transaction.createdAt || transaction.emiPaidDate || today();
  return String(value).slice(0, 7);
}

function depositStatementSortValue(monthKey) {
  const bsMatch = String(monthKey || "").match(/^BS-(\d{4})-(\d{1,2})$/);
  if (bsMatch) {
    const year = Number(bsMatch[1]);
    const month = Number(bsMatch[2]);
    return year * 12 + month;
  }

  const parts = toNepaliDateParts(monthEndDate(monthKey));
  return parts ? parts.year * 12 + parts.month : 0;
}

function renderDepositPenaltyFineStatement() {
  const monthlyTotals = new Map();
  state.transactions
    .filter((transaction) => transaction.type === "deposit")
    .forEach((transaction) => {
      const month = depositPeriodKey(transactionMonthKey(transaction));
      const penalty = depositPenaltyFine(transaction);
      const total = Number(transaction.amount) || 0;
      const deposit = Math.max(total - penalty, 0);
      const row = monthlyTotals.get(month) || { deposit: 0, penalty: 0 };
      row.deposit += deposit;
      row.penalty += penalty;
      monthlyTotals.set(month, row);
    });

  const rows = [...monthlyTotals.entries()]
    .sort(([left], [right]) => depositStatementSortValue(left) - depositStatementSortValue(right))
    .map(
      ([month, total]) => `
        <tr>
          <td>${escapeHtml(nepaliMonthLabel(month))}</td>
          <td>${money(total.deposit)}</td>
          <td>${money(total.penalty)}</td>
        </tr>`
    )
    .join("");

  document.querySelector("#depositPenaltyFineRows").innerHTML =
    rows || `<tr><td colspan="3">No deposit or penalty collection yet.</td></tr>`;
}

function renderAbsentStatement() {
  const clickedRecords = clickedAbsentRecords();
  const rows = state.customers
    .filter((customer) => Number(customer.fixedDepositAmount) > 0)
    .map((customer) => {
      const absentRecords = clickedRecords.filter((record) => record.customerId === customer.id || record.account === customer.account);
      const absentMonths = [...new Set(absentRecords.map(absentRecordPeriodKey).filter(Boolean))]
        .sort((left, right) => depositStatementSortValue(left) - depositStatementSortValue(right));
      const absentDates = [...new Set(absentRecords
        .map((record) => depositNoteBsDateLabel(record.note) || (record.absentDate ? nepaliDate(record.absentDate) : ""))
        .filter(Boolean))]
        .sort();
      return `
        <tr>
          <td>${escapeHtml(customer.name)}</td>
          <td>${escapeHtml(customer.account)}</td>
          <td>${money(customer.fixedDepositAmount)}</td>
          <td>${absentMonths.length}</td>
          <td>${absentDates.join(", ") || "-"}</td>
          <td>${absentMonths.map((monthKey) => nepaliMonthLabel(monthKey)).join(", ") || "-"}</td>
        </tr>`;
    })
    .join("");

  document.querySelector("#absentStatementRows").innerHTML =
    rows || `<tr><td colspan="6">No monthly deposit shareholders found.</td></tr>`;
}

function renderAbsentMonthUpdate() {
  const clickedRecords = clickedAbsentRecords();
  const rowsByMonth = new Map();
  enteredMonthlyDepositPeriodKeys().forEach((monthKey) => {
    rowsByMonth.set(monthKey, {
      dateLabels: new Set(),
      members: []
    });
  });

  clickedRecords.forEach((record) => {
    const monthKey = absentRecordPeriodKey(record);
    if (!monthKey) {
      return;
    }
    const row = rowsByMonth.get(monthKey) || {
      dateLabels: new Set(),
      members: []
    };
    const dateLabel = depositNoteBsDateLabel(record.note) || (record.absentDate ? nepaliDate(record.absentDate) : "");
    if (dateLabel) {
      row.dateLabels.add(dateLabel);
    }
    row.members.push(record.name || record.account || "Member");
    rowsByMonth.set(monthKey, row);
  });

  const rows = [...rowsByMonth.entries()]
    .sort(([left], [right]) => depositStatementSortValue(left) - depositStatementSortValue(right))
    .map(([monthKey, row]) => `
      <tr>
        <td>${escapeHtml(nepaliMonthLabel(monthKey))}</td>
        <td>${escapeHtml([...row.dateLabels].join(", ") || "-")}</td>
        <td>${row.members.length}</td>
        <td>${escapeHtml(row.members.join(", "))}</td>
      </tr>`)
    .join("");

  const absentMonthRows = document.querySelector("#absentMonthRows");
  if (absentMonthRows) {
    absentMonthRows.innerHTML = rows || `<tr><td colspan="4">No monthly deposit month found yet.</td></tr>`;
  }
}

function sumTransactions(type, field = "amount") {
  return state.transactions
    .filter((transaction) => transaction.type === type)
    .reduce((sum, transaction) => sum + (Number(transaction[field]) || 0), 0);
}

function journalAmountByMatcher(matcher, side = "debitAmount") {
  return state.journalEntries
    .filter((entry) => matcher(`${entry.accountHead || ""} ${entry.description || ""}`.toLowerCase()))
    .reduce((sum, entry) => sum + (Number(entry[side]) || 0), 0);
}

function isExpenseJournal(entry) {
  const text = `${entry.accountHead || ""} ${entry.description || ""}`.toLowerCase();
  const isIncome = text.includes("income") || text.includes("service fee") || text.includes("fee received") || text.includes("interest received");
  const isCapital = text.includes("share") || text.includes("capital") || text.includes("shareholder");
  const isRetained = text.includes("retained") || text.includes("carried") || text.includes("previous balance");
  const isAsset = text.includes("asset") || text.includes("equipment") || text.includes("furniture") || text.includes("receivable");
  if (isIncome || isCapital || isRetained || isAsset) {
    return false;
  }

  return Number(entry.debitAmount) > 0;
}

function addLedgerLine(lines, account, debit = 0, credit = 0) {
  const debitAmount = rupees(Number(debit) || 0);
  const creditAmount = rupees(Number(credit) || 0);
  if (!account || (debitAmount === 0 && creditAmount === 0)) {
    return;
  }
  lines.push({ account, debit: debitAmount, credit: creditAmount });
}

function aggregateLedgerLines(lines) {
  const accounts = new Map();
  lines.forEach((line) => {
    const current = accounts.get(line.account) || { account: line.account, debit: 0, credit: 0 };
    current.debit = rupees(current.debit + line.debit);
    current.credit = rupees(current.credit + line.credit);
    accounts.set(line.account, current);
  });

  return Array.from(accounts.values())
    .map((row) => {
      const netDebit = Math.max(row.debit - row.credit, 0);
      const netCredit = Math.max(row.credit - row.debit, 0);
      return {
        account: row.account,
        debit: rupees(netDebit),
        credit: rupees(netCredit)
      };
    })
    .filter((row) => row.debit > 0 || row.credit > 0);
}

function buildTrialBalanceRows(totals) {
  const lines = [];
  const openingCredits = totals.openingShareholderEquity + totals.openingRetainedEarnings + totals.openingBankFund;
  addLedgerLine(lines, "Bank balance", totals.openingBankAsset, 0);
  addLedgerLine(lines, "Shareholder wealth / share capital", 0, totals.openingShareholderEquity);
  addLedgerLine(lines, "Previous year retained earnings", 0, totals.openingRetainedEarnings);
  addLedgerLine(lines, "Opening bank balance fund", 0, totals.openingBankFund);
  addLedgerLine(lines, "Interest receivable", totals.interestReceivable, 0);
  addLedgerLine(lines, "Accrued interest income", 0, totals.interestReceivable);
  addLedgerLine(lines, "Loan penalty receivable", totals.loanPenaltyReceivable, 0);
  addLedgerLine(lines, "Accrued loan penalty income", 0, totals.loanPenaltyReceivable);
  addLedgerLine(lines, "Deposit penalty receivable", totals.penaltiesReceivable, 0);
  addLedgerLine(lines, "Accrued deposit penalty income", 0, totals.penaltiesReceivable);
  if (totals.openingBankAsset !== openingCredits) {
    const difference = totals.openingBankAsset - openingCredits;
    addLedgerLine(
      lines,
      "Opening balance difference to review",
      difference < 0 ? Math.abs(difference) : 0,
      difference > 0 ? difference : 0
    );
  }

  state.transactions.forEach((transaction) => {
    const amount = rupees(Number(transaction.amount) || 0);
    const principalPaid = rupees(Number(transaction.principalPaid) || 0);
    const interestPaid = rupees(Number(transaction.interestPaid) || 0);
    const loanPenalty = rupees(Number(transaction.loanPenalty) || 0);
    const depositPenaltyAmount = rupees(depositPenaltyFine(transaction));
    const closingCharge = rupees(Number(transaction.closingCharge) || 0);
    const discountGiven = rupees(Number(transaction.discountGiven) || 0);
    const cashOrBank = transaction.method === "bank" ? "Bank balance" : "Cash in hand";

    if (transaction.type === "deposit") {
      const depositPrincipal = Math.max(amount - depositPenaltyAmount, 0);
      addLedgerLine(lines, cashOrBank, amount, 0);
      addLedgerLine(lines, "Member savings deposit received", 0, depositPrincipal);
      addLedgerLine(lines, "Deposit late / penalty income", 0, depositPenaltyAmount);
      return;
    }

    if (transaction.type === "loan") {
      const loanSource =
        transaction.method === "cash"
          ? "Cash in hand"
          : transaction.method === "bank"
            ? "Bank balance"
            : "Shareholder equity loan funding";
      addLedgerLine(lines, "Loans and advances to members", amount, 0);
      addLedgerLine(lines, loanSource, 0, amount);
      return;
    }

    if (transaction.type === "payment") {
      addLedgerLine(lines, cashOrBank, amount, 0);
      addLedgerLine(lines, "Loans and advances to members", 0, principalPaid);
      addLedgerLine(lines, "Interest income", 0, interestPaid);
      addLedgerLine(lines, "Loan fine / penalty income", 0, loanPenalty);
      const difference = amount - principalPaid - interestPaid - loanPenalty;
      addLedgerLine(
        lines,
        "Loan payment difference to review",
        difference < 0 ? Math.abs(difference) : 0,
        difference > 0 ? difference : 0
      );
      return;
    }

    if (transaction.type === "loan-close") {
      addLedgerLine(lines, cashOrBank, amount, 0);
      addLedgerLine(lines, "Loan closing discount expense", discountGiven, 0);
      addLedgerLine(lines, "Loans and advances to members", 0, principalPaid);
      addLedgerLine(lines, "Interest income", 0, interestPaid);
      addLedgerLine(lines, "Loan closing charge / penalty income", 0, closingCharge);
      const difference = amount + discountGiven - principalPaid - interestPaid - closingCharge;
      addLedgerLine(
        lines,
        "Loan closing difference to review",
        difference < 0 ? Math.abs(difference) : 0,
        difference > 0 ? difference : 0
      );
      return;
    }

    if (transaction.type === "expense") {
      addLedgerLine(lines, transaction.expenseCategory || "Indirect expenses", amount, 0);
      addLedgerLine(lines, cashOrBank, 0, amount);
      return;
    }

    if (transaction.type === "cash-to-bank") {
      addLedgerLine(lines, "Bank balance", amount, 0);
      addLedgerLine(lines, "Cash in hand", 0, amount);
    }
  });

  state.journalEntries.forEach((entry) => {
    const account = entry.accountHead || "Journal voucher";
    addLedgerLine(lines, account, Number(entry.debitAmount) || 0, Number(entry.creditAmount) || 0);
  });

  if (totals.cashOverride) {
    const difference = totals.cashInHand - Math.max(totals.rawCashInHand, 0);
    addLedgerLine(lines, "Cash in hand", difference > 0 ? difference : 0, difference < 0 ? Math.abs(difference) : 0);
    addLedgerLine(lines, "Current balance settlement adjustment", difference < 0 ? Math.abs(difference) : 0, difference > 0 ? difference : 0);
  }

  if (totals.bankOverride) {
    const difference = totals.bankBalance - Math.max(totals.rawBankBalance, 0);
    addLedgerLine(lines, "Bank balance", difference > 0 ? difference : 0, difference < 0 ? Math.abs(difference) : 0);
    addLedgerLine(lines, "Current balance settlement adjustment", difference < 0 ? Math.abs(difference) : 0, difference > 0 ? difference : 0);
  }

  return aggregateLedgerLines(lines);
}

function accountingTotals() {
  const depositPrincipal = state.transactions
    .filter((transaction) => transaction.type === "deposit")
    .reduce((sum, transaction) => {
      const penalty = depositPenaltyFine(transaction);
      return sum + Math.max((Number(transaction.amount) || 0) - penalty, 0);
    }, 0);
  const deposits = depositPrincipal || state.customers.reduce((sum, customer) => sum + customer.deposits, 0);
  const loans = state.customers.reduce((sum, customer) => sum + customer.loanBalance, 0);
  const loanInterestTotals = loanHolderInterestTotals();
  const interestReceivable = loanInterestTotals.interestReceivable;
  const loanPenaltyReceivable = state.customers.reduce((sum, customer) => sum + currentLoanPenaltyDue(customer), 0);
  const penaltiesReceivable = depositDueMembers().reduce((sum, customer) => sum + depositPenalty(customer), 0);
  const loanCloseReceipts = sumTransactions("loan-close");
  const loanCloseCashReceipts = state.transactions
    .filter((transaction) => transaction.type === "loan-close" && transaction.method !== "bank")
    .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
  const loanCloseBankReceipts = state.transactions
    .filter((transaction) => transaction.type === "loan-close" && transaction.method === "bank")
    .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
  const loanCloseCharges = sumTransactions("loan-close", "closingCharge");
  const loanCloseDiscounts = sumTransactions("loan-close", "discountGiven");
  const loanCloseInterestPaid = sumTransactions("loan-close", "interestPaid");
  const loanPrincipalRecovered = sumTransactions("payment", "principalPaid") + sumTransactions("loan-close", "principalPaid");
  const interestReceived = loanInterestTotals.interestPaid;
  const loanPenaltyIncome = sumTransactions("payment", "loanPenalty");
  const interestIncome = interestReceived + interestReceivable;
  const penaltyIncome = state.transactions
    .filter((transaction) => transaction.type === "deposit")
    .reduce((sum, transaction) => sum + depositPenaltyFine(transaction), 0);
  const expenseTransactions = sumTransactions("expense");
  const journalExpenses = state.journalEntries
    .filter(isExpenseJournal)
    .reduce((sum, entry) => sum + (Number(entry.debitAmount) || 0), 0);
  const indirectExpenses = expenseTransactions + journalExpenses + loanCloseDiscounts;
  const journalIncome = journalAmountByMatcher((text) => text.includes("income") || text.includes("service fee") || text.includes("fee received") || text.includes("interest received"), "creditAmount");
  const openingShareholderEquity = Number(state.accountingSettings?.shareholderEquity) || 0;
  const openingRetainedEarnings = Number(state.accountingSettings?.previousRetainedEarnings) || 0;
  const openingBankBalance = Number(state.accountingSettings?.openingBankBalance) || 0;
  const openingFunds = openingShareholderEquity + openingRetainedEarnings;
  const shareholderCapitalFromJournals = journalAmountByMatcher((text) => text.includes("share") || text.includes("capital") || text.includes("shareholder"), "creditAmount");
  const previousRetainedEarnings = openingRetainedEarnings + journalAmountByMatcher((text) => text.includes("retained") || text.includes("carried") || text.includes("previous balance"), "creditAmount");
  const otherAssets = journalAmountByMatcher((text) => text.includes("asset") || text.includes("equipment") || text.includes("furniture") || text.includes("receivable"), "debitAmount");
  const cashDeposits = state.transactions
    .filter((transaction) => transaction.type === "deposit" && transaction.method === "cash")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const bankDeposits = state.transactions
    .filter((transaction) => transaction.type === "deposit" && transaction.method === "bank")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const loanIssuedFromTransactions = sumTransactions("loan");
  const loanIssuedFromApplications = state.loanApplications.reduce((sum, application) => sum + (Number(application.amount) || 0), 0);
  const loanIssued = Math.max(loanIssuedFromTransactions, loanIssuedFromApplications);
  const loanIssuedCash = state.transactions
    .filter((transaction) => transaction.type === "loan" && transaction.method === "cash")
    .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
  const loanIssuedBank = state.transactions
    .filter((transaction) => transaction.type === "loan" && transaction.method === "bank")
    .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
  const loanIssuedShareholderEquity = Math.max(loanIssued - loanIssuedCash - loanIssuedBank, 0);
  const shareholderWealth = openingShareholderEquity + shareholderCapitalFromJournals + loanIssuedShareholderEquity;
  const shareCapitalAdded = Math.max(shareholderWealth - openingShareholderEquity, 0);
  const loanPayments = sumTransactions("payment");
  const loanPaymentCashReceipts = state.transactions
    .filter((transaction) => transaction.type === "payment" && transaction.method !== "bank")
    .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
  const loanPaymentBankReceipts = state.transactions
    .filter((transaction) => transaction.type === "payment" && transaction.method === "bank")
    .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
  const cashToBank = sumTransactions("cash-to-bank");
  const cashToBankVoucherCount = state.transactions.filter((transaction) => transaction.type === "cash-to-bank").length;
  const openingBankAsset = Math.max(openingBankBalance, openingFunds);
  const openingBankFund = Math.max(openingBankAsset - openingFunds, 0);
  const rawCashInHand = cashDeposits + loanPaymentCashReceipts + loanCloseCashReceipts + journalIncome - expenseTransactions - journalExpenses - cashToBank - loanIssuedCash;
  const rawBankBalance = openingBankAsset + bankDeposits + loanPaymentBankReceipts + loanCloseBankReceipts + cashToBank - loanIssuedBank;
  const cashOverride = Number(state.accountingSettings?.cashBalance) || 0;
  const bankOverride = Number(state.accountingSettings?.currentBankBalance) || 0;
  const cashInHand = cashOverride || Math.max(rawCashInHand, 0);
  const bankBalance = bankOverride || Math.max(rawBankBalance, 0);
  const cashShortage = Math.max(-rawCashInHand, 0);
  const bankOverdraft = Math.max(-rawBankBalance, 0);
  const currentSurplus = interestIncome + penaltyIncome + loanPenaltyIncome + loanPenaltyReceivable + loanCloseCharges + journalIncome - indirectExpenses;
  const retainedEarnings = previousRetainedEarnings + currentSurplus;
  const depositHolderCount = state.customers.filter((customer) => Number(customer.fixedDepositAmount) > 0).length;
  const totalShareholderEquityWithRetainedEarnings = shareholderWealth + retainedEarnings;
  const shareholderWealthPerDepositHolder = depositHolderCount > 0 ? totalShareholderEquityWithRetainedEarnings / depositHolderCount : 0;
  const totalAssets = cashInHand + bankBalance + loans + interestReceivable + loanPenaltyReceivable + penaltiesReceivable + otherAssets;
  const knownCredits = deposits + shareholderWealth + retainedEarnings + openingBankFund + cashShortage + bankOverdraft;
  const balancingDifference = totalAssets - knownCredits;

  return {
    cashInHand,
    bankBalance,
    cashOverride,
    bankOverride,
    rawCashInHand,
    rawBankBalance,
    cashShortage,
    bankOverdraft,
    totalAssets,
    deposits,
    loans,
    interestReceivable,
    loanPenaltyReceivable,
    penaltiesReceivable,
    interestReceived,
    interestIncome,
    penaltiesIncome: penaltyIncome,
    loanPenaltyIncome,
    loanCloseCharges,
    loanCloseDiscounts,
    loanCloseReceipts,
    loanCloseCashReceipts,
    loanCloseBankReceipts,
    loanPrincipalRecovered,
    journalIncome,
    indirectExpenses,
    currentSurplus,
    openingShareholderEquity,
    openingRetainedEarnings,
    openingBankBalance,
    openingBankAsset,
    openingBankFund,
    openingFunds,
    shareCapitalAdded,
    shareholderWealth,
    totalShareholderEquityWithRetainedEarnings,
    depositHolderCount,
    shareholderWealthPerDepositHolder,
    previousRetainedEarnings,
    retainedEarnings,
    otherAssets,
    balancingDifference,
    cashDeposits,
    bankDeposits,
    cashToBank,
    cashToBankVoucherCount,
    loanIssued,
    loanIssuedCash,
    loanIssuedBank,
    loanIssuedShareholderEquity,
    loanIssuedFromTransactions,
    loanIssuedFromApplications,
    loanPayments,
    loanPaymentCashReceipts,
    loanPaymentBankReceipts,
    loanCloseInterestPaid,
    expenseTransactions,
    journalExpenses
  };
}

function renderAccountingReports() {
  const totals = accountingTotals();
  renderDepositPenaltyFineStatement();
  renderAbsentStatement();
  renderAbsentMonthUpdate();
  const trialBalanceRows = buildTrialBalanceRows(totals);
  const debitTotal = trialBalanceRows.reduce((sum, row) => sum + row.debit, 0);
  const creditTotal = trialBalanceRows.reduce((sum, row) => sum + row.credit, 0);
  const trialBalanceDifference = debitTotal - creditTotal;
  const balanceRows = (rows) => rows
    .filter((row) => row.always || row.amount !== 0)
    .map((row) => `<tr class="${row.warning ? "warning-row" : ""}"><td>${row.label}</td><td>${money(row.amount)}</td></tr>`)
    .join("");
  const incomeStatementRows = [
    { label: "Interest received from loans", amount: totals.interestReceived, type: "income" },
    { label: "Accrued interest receivable income", amount: totals.interestReceivable, type: "income" },
    { label: "Deposit late / penalty income", amount: totals.penaltiesIncome, type: "income" },
    { label: "Loan fine / penalty income", amount: totals.loanPenaltyIncome, type: "income" },
    { label: "Accrued loan penalty receivable income", amount: totals.loanPenaltyReceivable, type: "income" },
    { label: "Loan closing charge / penalty income", amount: totals.loanCloseCharges, type: "income" },
    { label: "Journal income", amount: totals.journalIncome, type: "income" },
    { label: "Cash deposited to bank", amount: totals.cashToBank, type: "memo" },
    { label: "Indirect expenses from expense and journal vouchers", amount: totals.expenseTransactions + totals.journalExpenses, type: "expense" },
    { label: "Loan closing discount expense", amount: totals.loanCloseDiscounts, type: "expense" }
  ];
  const incomeTotal = incomeStatementRows
    .filter((row) => row.type === "income")
    .reduce((sum, row) => sum + row.amount, 0);
  const expenseTotal = incomeStatementRows
    .filter((row) => row.type === "expense")
    .reduce((sum, row) => sum + row.amount, 0);
  const incomeStatementSurplus = incomeTotal - expenseTotal;
  const assetRows = [
    { label: "Cash in hand", amount: totals.cashInHand, always: true },
    { label: "Bank balance", amount: totals.bankBalance, always: true },
    { label: "Loan outstanding from members", amount: totals.loans, always: true },
    { label: "Interest receivable", amount: totals.interestReceivable },
    { label: "Loan penalty receivable", amount: totals.loanPenaltyReceivable },
    { label: "Penalty receivable", amount: totals.penaltiesReceivable },
    { label: "Other assets", amount: totals.otherAssets }
  ];
  const finalAssets = assetRows.reduce((sum, row) => sum + (row.amount || 0), 0);
  const retainedCapitalRows = [
    { label: "Previous year retained earnings", amount: totals.openingRetainedEarnings, always: true },
    { label: "Retained earnings added through journal/carried balance", amount: totals.previousRetainedEarnings - totals.openingRetainedEarnings },
    { label: "Add: surplus / deficit from income statement", amount: incomeStatementSurplus, always: true }
  ];
  const otherLiabilityCapitalRows = [
    { label: "Deposit received in year", amount: totals.deposits, always: true },
    { label: "Opening bank balance fund", amount: totals.openingBankFund },
    { label: "Cash shortage / cash credit balance", amount: totals.cashShortage, warning: true },
    { label: "Bank overdraft / bank credit balance", amount: totals.bankOverdraft, warning: true }
  ];
  const nonShareholderCredits = [...retainedCapitalRows, ...otherLiabilityCapitalRows].reduce((sum, row) => sum + (row.amount || 0), 0);
  const balanceSheetShareholderEquity = finalAssets - nonShareholderCredits;
  const balanceSheetShareCapitalAdded = balanceSheetShareholderEquity - totals.openingShareholderEquity;
  const balanceSheetTotalShareholderEquity = balanceSheetShareholderEquity + totals.retainedEarnings;
  const balanceSheetWealthPerDepositHolder = totals.depositHolderCount > 0 ? balanceSheetTotalShareholderEquity / totals.depositHolderCount : 0;
  const liabilityCapitalRows = [
    otherLiabilityCapitalRows[0],
    { label: "Shareholder equity closing balance", amount: balanceSheetShareholderEquity, always: true },
    ...retainedCapitalRows,
    ...otherLiabilityCapitalRows.slice(1)
  ];
  const finalCredits = liabilityCapitalRows.reduce((sum, row) => sum + (row.amount || 0), 0);
  document.querySelector("#accountingReportDate").textContent = nepaliDate(today());
  document.querySelector("#balanceSheetRows").innerHTML = `
    <tr>
      <td colspan="2">
        <div class="balance-sheet-grid">
          <table class="document-table inner-balance-table">
            <thead>
              <tr><th colspan="2">Assets</th></tr>
            </thead>
            <tbody>
              ${balanceRows(assetRows)}
              <tr><th>Total Assets</th><th>${money(finalAssets)}</th></tr>
            </tbody>
          </table>
          <table class="document-table inner-balance-table">
            <thead>
              <tr><th colspan="2">Liabilities and Capital</th></tr>
            </thead>
            <tbody>
              ${balanceRows(liabilityCapitalRows)}
              <tr><th>Total Liabilities and Capital</th><th>${money(finalCredits)}</th></tr>
            </tbody>
          </table>
        </div>
      </td>
    </tr>
  `;

  const trialRows = [
    ...trialBalanceRows.map((row) => `<tr><td>${escapeHtml(row.account)}</td><td>${row.debit > 0 ? money(row.debit) : "-"}</td><td>${row.credit > 0 ? money(row.credit) : "-"}</td></tr>`),
    trialBalanceDifference > 0 ? `<tr class="warning-row"><td>Warning: wrong/missing entry difference</td><td>-</td><td>${money(trialBalanceDifference)}</td></tr>` : "",
    trialBalanceDifference < 0 ? `<tr class="warning-row"><td>Warning: wrong/missing entry difference</td><td>${money(Math.abs(trialBalanceDifference))}</td><td>-</td></tr>` : "",
    `<tr><th>Total</th><th>${money(Math.max(debitTotal, creditTotal))}</th><th>${money(Math.max(debitTotal, creditTotal))}</th></tr>`
  ].join("");
  document.querySelector("#trialBalanceRows").innerHTML = trialRows;

  const unbalancedJournals = state.journalEntries.filter((entry) => (Number(entry.debitAmount) || 0) !== (Number(entry.creditAmount) || 0));
  const wrongEntryChecks = [
    {
      label: "Trial balance difference",
      debit: debitTotal,
      credit: creditTotal,
      note: trialBalanceDifference === 0
        ? "Trial balance is equal."
        : `Difference ${money(Math.abs(trialBalanceDifference))}. Check the rows marked in red and review the entries below.`
    },
    {
      label: "Loan issued cross-check",
      debit: totals.loanIssuedFromTransactions,
      credit: totals.loanIssuedFromApplications,
      note: totals.loanIssuedFromTransactions === totals.loanIssuedFromApplications
        ? "Loan transaction and loan application amounts match."
        : "Loan issued amount is different between loan transaction and loan application."
    },
    {
      label: "Journal voucher balance",
      debit: unbalancedJournals.reduce((sum, entry) => sum + (Number(entry.debitAmount) || 0), 0),
      credit: unbalancedJournals.reduce((sum, entry) => sum + (Number(entry.creditAmount) || 0), 0),
      note: unbalancedJournals.length === 0
        ? "All journal vouchers are balanced."
        : `${unbalancedJournals.length} journal voucher(s) have unequal debit and credit.`
    },
    {
      label: "Opening balance check",
      debit: totals.openingBankAsset,
      credit: totals.openingShareholderEquity + totals.openingRetainedEarnings + totals.openingBankFund,
      note: totals.openingBankAsset === totals.openingShareholderEquity + totals.openingRetainedEarnings + totals.openingBankFund
        ? "Opening shareholder equity and retained earnings are carried into bank on the asset side and credit side."
        : `Opening bank is ${money(Math.abs(totals.openingBankAsset - totals.openingShareholderEquity - totals.openingRetainedEarnings - totals.openingBankFund))} different from opening credits.`
    }
  ];
  const wrongRows = wrongEntryChecks
    .filter((row) => row.debit !== row.credit || /different|unequal/i.test(row.note))
    .map((row) => `
      <tr class="${row.debit !== row.credit ? "warning-row" : ""}">
        <td>${row.label}</td>
        <td>${money(row.debit)}</td>
        <td>${money(row.credit)}</td>
        <td>${row.note}</td>
      </tr>`)
    .join("");
  const wrongEntryRows = document.querySelector("#wrongEntryRows");
  if (wrongEntryRows) {
    wrongEntryRows.innerHTML = wrongRows || `<tr><td colspan="4">No wrong entry warning found.</td></tr>`;
  }

  document.querySelector("#incomeStatementRows").innerHTML = `
    ${incomeStatementRows
      .filter((row) => row.type === "income" || row.amount !== 0)
      .map((row) => `<tr><td>${row.label}</td><td>${row.type === "expense" ? `(${money(row.amount)})` : row.type === "memo" ? `${money(row.amount)} (transfer only)` : money(row.amount)}</td></tr>`)
      .join("")}
    <tr><th>Surplus / deficit transferred to retained earnings</th><th>${money(incomeStatementSurplus)}</th></tr>
  `;

  document.querySelector("#retainedEarningsRows").innerHTML = `
    <tr><td>Opening retained earnings from previous year</td><td>${money(totals.openingRetainedEarnings)}</td></tr>
    <tr><td>Retained earnings added through journal/carried balance</td><td>${money(totals.previousRetainedEarnings - totals.openingRetainedEarnings)}</td></tr>
    <tr><td>Add: surplus / deficit from income statement</td><td>${money(incomeStatementSurplus)}</td></tr>
    <tr><th>Closing retained earnings</th><th>${money(totals.retainedEarnings)}</th></tr>
  `;

  document.querySelector("#shareholderEquityRows").innerHTML = `
    <tr><td>Opening shareholder equity from previous year</td><td>${money(totals.openingShareholderEquity)}</td></tr>
    <tr><td>Share capital / shareholder equity added this year</td><td>${money(balanceSheetShareCapitalAdded)}</td></tr>
    <tr><th>Closing shareholder equity / share capital</th><th>${money(balanceSheetShareholderEquity)}</th></tr>
    <tr><td>Closing retained earnings</td><td>${money(totals.retainedEarnings)}</td></tr>
    <tr><th>Total shareholder equity including retained earnings</th><th>${money(balanceSheetTotalShareholderEquity)}</th></tr>
    <tr><td>Total deposit holders</td><td>${totals.depositHolderCount}</td></tr>
    <tr><th>Total shareholder wealth per deposit holder</th><th>${money(balanceSheetWealthPerDepositHolder)}</th></tr>
  `;

  const memberSignatureRows = document.querySelector("#memberSignatureRows");
  if (memberSignatureRows) {
    memberSignatureRows.innerHTML = state.customers
      .filter((customer) => Number(customer.fixedDepositAmount) > 0)
      .map((customer) => `
        <tr>
          <td>${escapeHtml(customer.name)}</td>
          <td>${escapeHtml(customer.account)}</td>
          <td class="signature-cell"></td>
        </tr>`)
      .join("") || `<tr><td colspan="3">No deposit holders found.</td></tr>`;
  }
}

function renderOpeningBalances() {
  document.querySelector("#openingShareholderEquity").value = state.accountingSettings?.shareholderEquity || 0;
  document.querySelector("#openingRetainedEarnings").value = state.accountingSettings?.previousRetainedEarnings || 0;
  document.querySelector("#openingBankBalance").value = state.accountingSettings?.openingBankBalance || 0;
}

function printDocument(className, title) {
  document.body.classList.add(className);
  document.title = title;

  const cleanup = () => {
    document.body.classList.remove(className);
    window.removeEventListener("afterprint", cleanup);
  };

  window.addEventListener("afterprint", cleanup);
  window.print();
}

function printLoanApplication(application) {
  selectedLoanApplicationId = application.id;
  renderLoanApplication(application);
  document.querySelector("#loanApplicationSection").scrollIntoView({ block: "start" });
  window.setTimeout(() => {
    printDocument("print-loan-only", `Loan Application - ${application.name}`);
  }, 100);
}

function transactionNote(item) {
  const baseNote = item.note || "No note";
  if ((item.type === "payment" || item.type === "loan-close") && item.emiPaidDate) {
    const penaltyDetails = item.loanPenalty ? ` | Fine/penalty: ${money(item.loanPenalty)}` : "";
    const closeDetails = item.type === "loan-close"
      ? ` | Closing charge/penalty: ${money(item.closingCharge || 0)} | Discount: ${money(item.discountGiven || 0)}`
      : "";
    return `${baseNote} | EMI paid date: ${nepaliDate(item.emiPaidDate)}${penaltyDetails}${closeDetails}`;
  }

  return baseNote;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function render() {
  document.querySelector("#reportDate").textContent = nepaliDate(today());
  renderSummary();
  renderMemberOptions();
  renderCustomers();
  renderActivity();
  renderLoanHolderSummary();
  renderDepositTicks();
  renderLoanApplication();
  renderOpeningBalances();
  renderAccountingReports();
  applyMemberSelection(selectedMember());
}

function askMaskedPassword(message) {
  return new Promise((resolve) => {
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <form class="modal-card password-modal">
        <h2>Password Required</h2>
        <p class="muted">${escapeHtml(message)}</p>
        <label>
          Password
          <input type="password" autocomplete="current-password" />
        </label>
        <div class="toolbar-actions">
          <button class="primary-action" type="submit">Continue</button>
          <button class="secondary-action" type="button" data-password-cancel>Cancel</button>
        </div>
      </form>`;

    const cleanup = (value) => {
      modal.remove();
      document.body.classList.remove("modal-open");
      resolve(value);
    };

    modal.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      cleanup(modal.querySelector("input").value);
    });
    modal.querySelector("[data-password-cancel]").addEventListener("click", () => cleanup(""));
    document.body.appendChild(modal);
    document.body.classList.add("modal-open");
    modal.querySelector("input").focus();
  });
}

document.addEventListener(
  "wheel",
  (event) => {
    if (document.activeElement?.matches('input[type="number"]')) {
      document.activeElement.blur();
      event.preventDefault();
    }
  },
  { passive: false }
);

document.querySelector("#companySelect").addEventListener("change", () => {
  sessionStorage.setItem(COMPANY_SESSION_KEY, document.querySelector("#companySelect").value);
  applyCompanyBrand();
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = document.querySelector("#loginId").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const companyKey = document.querySelector("#companySelect").value || "white-feathers";
  sessionStorage.setItem(COMPANY_SESSION_KEY, companyKey);

  const user = USERS[id];
  if (user && password === user.password && canUserAccessCompany(user, companyKey)) {
    sessionStorage.setItem(SESSION_KEY, id);
    sessionStorage.setItem(`${SESSION_KEY}-label`, user.label);
    loginForm.reset();
    loginError.textContent = "";
    await loadState();
    showApp();
    render();
    return;
  }

  loginError.textContent = "Wrong login ID, password, or company.";
});

publicHostToggle.addEventListener("click", async () => {
  if (!isAdmin()) {
    alert("Only admin can turn public hosting on or off.");
    return;
  }

  const turnOn = !publicHostToggle.classList.contains("active-public");
  renderTunnelStatus({ starting: turnOn });
  try {
    const response = await fetch("/api/tunnel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: turnOn ? "on" : "off" })
    });
    if (!response.ok) {
      const errorDetails = await response.json().catch(() => ({}));
      throw new Error(errorDetails.error || "Public host could not be changed.");
    }
    const status = await response.json();
    renderTunnelStatus(status);
    if (status.link) {
      await navigator.clipboard?.writeText(status.link).catch(() => {});
      alert(`Public link is ready and copied: ${status.link}`);
    }
  } catch (error) {
    renderTunnelStatus({});
    alert(error.message || "Public host could not be started. Check cloudflared.exe and the main server.");
    console.error(error);
  }
});

refreshAppButton.addEventListener("click", async () => {
  try {
    await loadState();
  } finally {
    window.location.reload();
  }
});

segments.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

memberSelect.addEventListener("change", () => {
  const customer = selectedMember();
  applyMemberSelection(customer);
  if (!customer) {
    return;
  }

  if (mode === "payment" && customer.emiAmount) {
    document.querySelector("#amount").value = customer.emiAmount;
    document.querySelector("#emiPaidDate").value = today();
  } else if (mode === "loanClose") {
    document.querySelector("#amount").value = loanCloseSettlementAmount(customer);
    document.querySelector("#loanCloseDate").value = today();
  } else if (mode === "loan") {
    document.querySelector("#amount").value = "";
  }
});

form.addEventListener("submit", handleSubmit);
searchInput.addEventListener("input", renderCustomers);
document.querySelector("#loanCloseCharge").addEventListener("input", updateLoanCloseAmount);
document.querySelector("#loanCloseDiscount").addEventListener("input", updateLoanCloseAmount);

depositMonthTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-deposit-month]");
  if (!button) {
    return;
  }

  selectedDepositMonthKey = button.dataset.depositMonth;
  depositDueMonthInput.value = normalizeMonthKey(selectedDepositMonthKey);
  renderDepositTicks();
});

depositDueMonthInput.addEventListener("change", () => {
  selectedDepositMonthKey = normalizeMonthKey(depositDueMonthInput.value || selectedDepositMonthKey || currentMonthKey());
  renderDepositTicks();
});

customerTable.addEventListener("click", async (event) => {
  const target = event.target instanceof Element ? event.target : event.target.parentElement;
  const fillButton = target.closest("[data-fill]");
  const editMemberButton = target.closest("[data-edit-member]");
  const statementButton = target.closest("[data-statement]");
  const savingStatementButton = target.closest("[data-saving-statement]");
  const loanPrintButton = target.closest("[data-loan-print]");
  const deleteCustomerButton = target.closest("[data-delete-customer]");
  const button = fillButton || editMemberButton || statementButton || savingStatementButton || loanPrintButton || deleteCustomerButton;
  if (!button) {
    return;
  }

  const customerId = button.dataset.fill || button.dataset.editMember || button.dataset.statement || button.dataset.savingStatement || button.dataset.loanPrint || button.dataset.deleteCustomer;
  const customer = state.customers.find((item) => item.id === customerId);
  if (!customer) {
    return;
  }

  if (deleteCustomerButton) {
    if (!isAdmin()) {
      alert("Only admin can delete records.");
      return;
    }
    if (!confirm(`Delete ${customer.name} and related records?`)) {
      return;
    }
    state.customers = state.customers.filter((item) => item.id !== customer.id);
    state.loanApplications = state.loanApplications.filter((item) => item.customerId !== customer.id && item.account !== customer.account);
    state.transactions = state.transactions.filter((item) => item.account !== customer.account);
    await saveState();
    render();
    return;
  }

  if (statementButton) {
    renderStatement(customer);
    printDocument("print-statement-only", `Loan Statement - ${customer.name}`);
    return;
  }

  if (savingStatementButton) {
    renderSavingStatement(customer);
    printDocument("print-saving-statement-only", `Deposit Statement - ${customer.name}`);
    return;
  }

  if (editMemberButton) {
    openMemberSetup(customer);
    return;
  }

  if (loanPrintButton) {
    const application = applicationFromCustomer(customer) || latestLoanApplicationForCustomer(customer);
    if (!application) {
      alert("No loan application found for this customer yet.");
      return;
    }

    printLoanApplication(application);
    return;
  }

  const activeMode = mode;
  fillMemberForm(customer, activeMode);
  if (mode === "payment" && customer.emiAmount) {
    document.querySelector("#amount").value = customer.emiAmount;
    document.querySelector("#emiPaidDate").value = today();
  } else if (mode === "loanClose") {
    document.querySelector("#amount").value = loanCloseSettlementAmount(customer);
    document.querySelector("#loanCloseDate").value = today();
  }
  document.querySelector("#amount").focus();
});

function fillMemberForm(customer, nextMode = mode) {
  setMode(nextMode);
  memberSelect.value = customer.id;
  applyMemberSelection(customer);
  document.querySelector("#customerName").value = customer.name;
  document.querySelector("#accountNumber").value = customer.account;
  document.querySelector("#memberNumber").value = customer.memberNumber || "";
  document.querySelector("#phoneNumber").value = customer.phoneNumber || "";
  document.querySelector("#holderAddress").value = customer.address || "";
  document.querySelector("#holderCitizenship").value = customer.citizenship || "";
  document.querySelector("#borrowerAddress").value = customer.address || "";
  document.querySelector("#citizenshipNumber").value = customer.citizenship || "";
  document.querySelector("#nomineeName").value = customer.nomineeName || "";
  document.querySelector("#guarantorName").value = customer.nomineeName || "";
  document.querySelector("#fixedDepositAmount").value = customer.fixedDepositAmount || "";
  document.querySelector("#depositDueDay").value = customer.depositDueDay || 10;
  document.querySelector("#depositPenaltyAmount").value = customer.depositPenaltyAmount || 0;
  if (nextMode === "payment" && customer.emiAmount) {
    document.querySelector("#amount").value = customer.emiAmount;
  } else if (nextMode === "loanClose") {
    document.querySelector("#amount").value = loanCloseSettlementAmount(customer);
    document.querySelector("#loanCloseDate").value = today();
  } else if (nextMode === "deposit") {
    document.querySelector("#amount").value = customer.fixedDepositAmount || "";
  } else {
    document.querySelector("#amount").value = "";
  }
  memberSelect.focus();
}

function openMemberSetup(customer = null) {
  memberSetupForm.classList.remove("hidden");
  setupEditMemberSelect.value = customer?.id || "";
  document.querySelector("#setupMemberName").value = customer?.name || "";
  document.querySelector("#setupMemberNumber").value = customer?.memberNumber || nextMemberNumber();
  document.querySelector("#setupAccountNumber").value = customer?.account || nextAccountNumber();
  document.querySelector("#setupPhoneNumber").value = customer?.phoneNumber || "";
  document.querySelector("#setupAddress").value = customer?.address || "";
  document.querySelector("#setupCitizenship").value = customer?.citizenship || "";
  document.querySelector("#setupNominee").value = customer?.nomineeName || "";
  document.querySelector("#setupMemberPhoto").value = "";
  document.querySelector("#setupCitizenshipDocument").value = "";
  document.querySelector("#setupOtherDocument").value = "";
  document.querySelector("#setupMonthlyDeposit").value = customer?.fixedDepositAmount || 1500;
  if (document.querySelector("#setupDueDay")) {
    document.querySelector("#setupDueDay").value = customer?.depositDueDay || 10;
  }
  if (document.querySelector("#setupPenalty")) {
    document.querySelector("#setupPenalty").value = customer?.depositPenaltyAmount || 100;
  }
  renderMemberDocumentPreview(customer);
  memberSetupForm.dataset.editCustomer = customer?.id || "";
  document.querySelector("#setupMemberName").focus();
}

setupEditMemberSelect.addEventListener("change", () => {
  const customer = state.customers.find((item) => item.id === setupEditMemberSelect.value);
  openMemberSetup(customer || null);
});

memberSetupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.querySelector("#setupMemberName").value.trim();
  if (!name) {
    alert("Enter member name.");
    return;
  }

  const editId = memberSetupForm.dataset.editCustomer;
  let customer = state.customers.find((item) => item.id === editId);
  if (!customer) {
    customer = {
      id: makeId(),
      deposits: 0,
      loanBalance: 0,
      interestDue: 0,
      loanInterestRate: 0,
      loanLastInterestDate: today(),
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      currentDepositMonth: "",
      currentDepositPaid: false,
      profilePhoto: "",
      profilePhotoName: "",
      citizenshipDocument: "",
      citizenshipDocumentName: "",
      otherDocument: "",
      otherDocumentName: "",
      lastActivity: today()
    };
    state.customers.push(customer);
  }

  customer.name = name;
  customer.memberNumber = document.querySelector("#setupMemberNumber").value.trim() || nextMemberNumber();
  customer.account = document.querySelector("#setupAccountNumber").value.trim() || nextAccountNumber();
  customer.phoneNumber = document.querySelector("#setupPhoneNumber").value.trim();
  customer.address = document.querySelector("#setupAddress").value.trim();
  customer.citizenship = document.querySelector("#setupCitizenship").value.trim();
  customer.nomineeName = document.querySelector("#setupNominee").value.trim();
  customer.fixedDepositAmount = Number(document.querySelector("#setupMonthlyDeposit").value) || 1500;
  customer.depositDueDay = Number(inputValue("#setupDueDay", customer.depositDueDay || 10)) || 10;
  customer.depositPenaltyAmount = Number(inputValue("#setupPenalty", customer.depositPenaltyAmount || 0)) || 0;
  customer.lastActivity = today();
  syncLinkedNamesForCustomer(customer);

  const profilePhotoFile = document.querySelector("#setupMemberPhoto").files[0];
  const citizenshipFile = document.querySelector("#setupCitizenshipDocument").files[0];
  const otherFile = document.querySelector("#setupOtherDocument").files[0];
  const [profilePhoto, citizenshipDocument, otherDocument] = await Promise.all([
    readFileAsDataUrl(profilePhotoFile),
    readFileAsDataUrl(citizenshipFile),
    readFileAsDataUrl(otherFile)
  ]);

  if (profilePhoto) {
    customer.profilePhoto = profilePhoto;
    customer.profilePhotoName = profilePhotoFile.name;
  }
  if (citizenshipDocument) {
    customer.citizenshipDocument = citizenshipDocument;
    customer.citizenshipDocumentName = citizenshipFile.name;
  }
  if (otherDocument) {
    customer.otherDocument = otherDocument;
    customer.otherDocumentName = otherFile.name;
  }

  try {
    await saveState();
    memberSetupForm.reset();
    memberSetupForm.classList.add("hidden");
    renderMemberDocumentPreview(null);
    render();
    alert("Member profile saved.");
  } catch (error) {
    alert("Member profile could not be saved. Please check that the main server is running.");
    console.error(error);
  }
});

newMemberButton.addEventListener("click", () => {
  openMemberSetup();
});

cancelMemberSetupButton.addEventListener("click", () => {
  memberSetupForm.reset();
  memberSetupForm.classList.add("hidden");
  renderMemberDocumentPreview(null);
});

depositTickList.addEventListener("change", async (event) => {
  const checkbox = event.target.closest("[data-deposit-paid]");
  if (!checkbox) {
    return;
  }

  const depositMonthKey = checkbox.dataset.depositMonth || selectedDepositMonthKey || currentMonthKey();
  const customer = state.customers.find((item) => item.id === checkbox.dataset.depositPaid);
  if (!customer) {
    return;
  }

  if (!checkbox.checked) {
    if (!isAdmin()) {
      alert("Only admin can reverse a monthly deposit tick.");
      checkbox.checked = true;
      return;
    }
    if (!confirm(`Reverse monthly deposit mark for ${customer.name}?`)) {
      checkbox.checked = true;
      return;
    }
    const transaction = monthlyDepositTransaction(customer, depositMonthKey);
    if (transaction) {
      customer.deposits = Math.max((Number(customer.deposits) || 0) - (Number(transaction.amount) || 0), 0);
      state.transactions = state.transactions.filter((item) => item.id !== transaction.id);
      state.absentRecords = state.absentRecords.filter((record) => {
        return !(record.account === customer.account && absentRecordPeriodKey(record) === depositPeriodKey(depositMonthKey));
      });
    }
    if (customer.currentDepositMonth === depositMonthKey) {
      customer.currentDepositMonth = "";
      customer.currentDepositPaid = false;
    }
    await saveState();
    render();
    return;
  }

  if (isDepositPaidThisMonth(customer, depositMonthKey)) {
    render();
    return;
  }

  openDepositConfirm(customer, depositMonthKey);
});

function openDepositConfirm(customer, monthKey = currentMonthKey()) {
  pendingDepositCustomerId = customer.id;
  pendingDepositMonthKey = monthKey;
  document.querySelector("#depositConfirmMember").textContent = `${customer.name} | ${customer.account} | Month ${nepaliMonthLabel(monthKey)}`;
  const defaultDepositDate = today().startsWith(monthKey) ? today() : monthDueDate(customer, monthKey);
  document.querySelector("#confirmDepositDate").value = nepaliDateInput(defaultDepositDate);
  document.querySelector("#confirmDepositAmount").value = Number(customer.fixedDepositAmount) || 1500;
  document.querySelector("#confirmDepositMethod").value = "cash";
  document.querySelector("#confirmLateFine").value = depositPenalty(customer, monthKey) > 0 ? 50 : 0;
  document.querySelector("#confirmAbsent").checked = false;
  document.querySelector("#confirmAbsentDate").value = nepaliDateInput(today());
  document.querySelector("#confirmDepositNote").value = `Monthly deposit for ${monthKey}`;
  updateDepositConfirmNepaliDates();
  document.body.classList.add("modal-open");
  depositConfirmModal.classList.remove("hidden");
  document.querySelector("#confirmDepositAmount").focus();
}

function closeDepositConfirm() {
  pendingDepositCustomerId = "";
  pendingDepositMonthKey = "";
  depositConfirmForm.reset();
  depositConfirmModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  render();
}

cancelDepositConfirmButton.addEventListener("click", closeDepositConfirm);

document.querySelector("#confirmDepositDate").addEventListener("input", updateDepositConfirmNepaliDates);
document.querySelector("#confirmAbsentDate").addEventListener("input", updateDepositConfirmNepaliDates);

depositConfirmForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const customer = state.customers.find((item) => item.id === pendingDepositCustomerId);
  if (!customer) {
    closeDepositConfirm();
    return;
  }

  const amount = Number(document.querySelector("#confirmDepositAmount").value) || 0;
  const depositDate = appDateFromNepaliOrAdInput(document.querySelector("#confirmDepositDate").value) || today();
  const depositMonthKey = pendingDepositMonthKey || depositDate.slice(0, 7) || currentMonthKey();
  const lateFine = Number(document.querySelector("#confirmLateFine").value) || 0;
  const absentDate = appDateFromNepaliOrAdInput(document.querySelector("#confirmAbsentDate").value) || today();
  const method = document.querySelector("#confirmDepositMethod").value || "cash";
  const isAbsent = document.querySelector("#confirmAbsent").checked;
  const note = document.querySelector("#confirmDepositNote").value.trim() || `Monthly deposit for ${depositMonthKey}`;

  if (amount <= 0) {
    alert("Enter deposit amount.");
    return;
  }

  customer.deposits += amount + lateFine;
  customer.currentDepositMonth = depositMonthKey;
  customer.currentDepositPaid = true;
  customer.lastActivity = depositDate;
  addTransaction("deposit", customer, amount + lateFine, note, "", depositDate, {
    method,
    monthlyDeposit: true,
    absent: isAbsent,
    absentDate: isAbsent ? absentDate : "",
    lateFine,
    absentFine: 0
  });

  if (isAbsent) {
    state.absentRecords.unshift({
      id: makeId(),
      customerId: customer.id,
      name: customer.name,
      account: customer.account,
      month: depositMonthKey,
      absentDate,
      fine: lateFine,
      collectedAmount: lateFine,
      note,
      manualAbsent: true,
      createdAt: new Date().toISOString()
    });
  }

  await saveState();
  closeDepositConfirm();
});

activityList.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-receipt]");
  if (!button) {
    return;
  }

  const receipt = state.transactions.find((transaction) => transaction.id === button.dataset.receipt);
  if (!receipt) {
    return;
  }

  selectedReceiptId = receipt.id;
  renderReceipt(receipt);
  printDocument("print-receipt-only", `Receipt Voucher - ${receipt.customer}`);
});

resetButton.addEventListener("click", async () => {
  const password = await askMaskedPassword("Enter password to clear all transactions and keep member profiles.");
  if (password !== DELETE_TRANSACTION_PASSWORD) {
    alert("Your password is wrong. Data was not cleared.");
    return;
  }
  state = {
    ...state,
    customers: state.customers.map((customer) => ({
      ...customer,
      deposits: 0,
      loanBalance: 0,
      interestDue: 0,
      loanInterestRate: 0,
      loanLastInterestDate: today(),
      emiAmount: 0,
      termMonths: 0,
      lastEmiPaidDate: "",
      currentDepositMonth: "",
      currentDepositPaid: false
    })),
    loanApplications: [],
    transactions: [],
    expenses: [],
    journalEntries: [],
    absentRecords: [],
    accountingSettings: {
      shareholderEquity: 0,
      previousRetainedEarnings: 0,
      openingBankBalance: 0,
      cashBalance: 0,
      lastLoanClosedDate: ""
    }
  };
  await saveState();
  render();
});

printButton.addEventListener("click", () => {
  document.title = `Banki Report - ${nepaliDate(today())}`;
  document.querySelector("#reportDate").textContent = nepaliDate(today());
  window.print();
});

printLoanApplicationButton.addEventListener("click", () => {
  let application = state.loanApplications.find((item) => item.id === selectedLoanApplicationId) || state.loanApplications[0];
  if (!application && state.customers.length > 0) {
    application = applicationFromCustomer(state.customers.find((customer) => customer.loanBalance + currentInterestDue(customer) > 0));
  }
  if (!application) {
    alert("No loan application found yet. Create a loan first.");
    return;
  }

  printLoanApplication(application);
});

printMonthlyCollectionButton.addEventListener("click", () => {
  const monthKey = normalizeMonthKey(depositDueMonthInput.value || selectedDepositMonthKey || currentMonthKey());
  depositDueMonthInput.value = monthKey;
  renderMonthlyCollectionReport(monthKey);
  printDocument("print-monthly-collection-only", `Monthly Deposit Collection - ${nepaliMonthLabel(monthKey)}`);
});

printDepositDueButton.addEventListener("click", () => {
  const monthKey = normalizeMonthKey(depositDueMonthInput.value || selectedDepositMonthKey || currentMonthKey());
  depositDueMonthInput.value = monthKey;
  renderDepositDueReport(monthKey);
  printDocument("print-deposit-due-only", `Deposit Collection and Due Report - ${nepaliMonthLabel(monthKey)}`);
});

printLatePenaltyButton.addEventListener("click", () => {
  renderLatePenaltyReport();
  printDocument("print-late-penalty-only", `Late Penalty Statement - ${nepaliDate(today())}`);
});

printAbsentPenaltyButton.addEventListener("click", () => {
  renderAbsentPenaltyReport();
  printDocument("print-absent-penalty-only", `Absent Penalty Statement - ${nepaliDate(today())}`);
});

function printAccountingReports() {
  renderAccountingReports();
  printDocument("print-accounting-only", `Accounting Reports - ${nepaliDate(today())}`);
}

printAccountingReportsButton.addEventListener("click", printAccountingReports);
printAccountingReportsMainButton.addEventListener("click", printAccountingReports);

openingBalanceForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!isAdmin()) {
    alert("Only admin can update opening balances.");
    return;
  }

  state.accountingSettings = {
    ...state.accountingSettings,
    shareholderEquity: Number(document.querySelector("#openingShareholderEquity").value) || 0,
    previousRetainedEarnings: Number(document.querySelector("#openingRetainedEarnings").value) || 0,
    openingBankBalance: Number(document.querySelector("#openingBankBalance").value) || 0
  };
  backupAccountingSettings();
  renderAccountingReports();
  renderOpeningBalances();

  try {
    const response = await fetch(companyApiUrl("/api/accounting-settings"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state.accountingSettings)
    });
    if (!response.ok) {
      throw new Error("Could not save opening balances.");
    }
    state = normalizeState(await response.json());
    backupAccountingSettings();
    render();
    renderOpeningBalances();
    alert("Opening balances saved.");
  } catch (error) {
    alert("Opening balances could not be saved.");
    console.error(error);
  }
});

document.querySelector("#companySelect").value = selectedCompanyKey();
applyCompanyBrand();

loadState().then(() => {
  const activeUser = USERS[currentUser()];
  if (activeUser && canUserAccessCompany(activeUser, selectedCompanyKey())) {
    showApp();
    refreshTunnelStatus();
  } else {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(`${SESSION_KEY}-label`);
    showLogin();
  }
  setMode(mode);
  render();
});
setInterval(async () => {
  await loadState();
  render();
}, 10000);
