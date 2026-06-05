const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os");
const zlib = require("zlib");
const dns = require("dns").promises;
const { spawn } = require("child_process");

const root = __dirname;
const sourceDataDir = path.join(root, "data");
const dataDir = process.env.BANKI_DATA_DIR ? path.resolve(process.env.BANKI_DATA_DIR) : sourceDataDir;
const dbPath = path.join(dataDir, "banki-db.json");
const memberFilesDir = path.join(dataDir, "member-files");
const companies = {
  "white-feathers": {
    name: "White Feathers Saving and Credit Cooperative Society",
    dbPath,
    memberFilesDir
  },
  "hamro-lagani-kosh": {
    name: "Hamro Lagani Kosh Saving and Credit Cooperative Society",
    dbPath: path.join(dataDir, "hamro-lagani-kosh-db.json"),
    memberFilesDir: path.join(dataDir, "member-files-hamro-lagani-kosh")
  }
};
const port = Number(process.env.PORT) || 5173;
const explicitUsbDbPath = process.env.BANKI_USB_DB || "";
let tunnelProcess = null;
let tunnelLink = "";
let tunnelCandidateLink = "";
let tunnelOutputBuffer = "";
let tunnelStarting = false;
let cachedExternalDbPaths = null;
let lastExternalPathScan = 0;
let lastExternalImportCheck = 0;

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif"
};

const defaultDb = {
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

function ensureDb() {
  ensureCompanyDb("white-feathers");
}

function hamroMembers() {
  return [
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
  ].map((name, index) => ({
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
    lastActivity: "2026-06-04",
    loanInterestRate: 0,
    loanLastInterestDate: "2026-06-04",
    profilePhoto: "",
    profilePhotoName: "",
    citizenshipDocument: "",
    citizenshipDocumentName: "",
    otherDocument: "",
    otherDocumentName: "",
    loanPenaltyRate: 0,
    documentFolder: ""
  }));
}

function emptyCompanyDb(companyKey = "white-feathers") {
  return {
    ...defaultDb,
    customers: companyKey === "hamro-lagani-kosh" ? hamroMembers() : [],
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

function companyFromRequest(request) {
  try {
    const parsed = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    const requested = parsed.searchParams.get("company") || "white-feathers";
    return companies[requested] ? requested : "white-feathers";
  } catch (error) {
    return "white-feathers";
  }
}

function companyConfig(companyKey = "white-feathers") {
  return companies[companyKey] || companies["white-feathers"];
}

function readJsonFileSafe(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, ""));
  } catch (error) {
    return null;
  }
}

function recordCount(data) {
  if (!data || typeof data !== "object") {
    return 0;
  }

  return [
    data.customers,
    data.transactions,
    data.loanApplications,
    data.absentRecords,
    data.expenses,
    data.journals
  ].reduce((sum, records) => sum + (Array.isArray(records) ? records.length : 0), 0);
}

function ensureCompanyDb(companyKey = "white-feathers") {
  const config = companyConfig(companyKey);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (path.resolve(dataDir) !== path.resolve(sourceDataDir) && fs.existsSync(sourceDataDir)) {
    const sourceConfig = {
      "white-feathers": {
        dbPath: path.join(sourceDataDir, "banki-db.json"),
        memberFilesDir: path.join(sourceDataDir, "member-files")
      },
      "hamro-lagani-kosh": {
        dbPath: path.join(sourceDataDir, "hamro-lagani-kosh-db.json"),
        memberFilesDir: path.join(sourceDataDir, "member-files-hamro-lagani-kosh")
      }
    }[companyKey];

    if (sourceConfig && fs.existsSync(sourceConfig.dbPath)) {
      const sourceDb = readJsonFileSafe(sourceConfig.dbPath);
      const targetDb = fs.existsSync(config.dbPath) ? readJsonFileSafe(config.dbPath) : null;
      const sourceRecords = recordCount(sourceDb);
      const targetRecords = recordCount(targetDb);
      if (!fs.existsSync(config.dbPath) || (targetRecords === 0 && sourceRecords > 0)) {
        fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });
        fs.copyFileSync(sourceConfig.dbPath, config.dbPath);
      }
    }

    if (sourceConfig && fs.existsSync(sourceConfig.memberFilesDir) && !fs.existsSync(config.memberFilesDir)) {
      copyDirectory(sourceConfig.memberFilesDir, config.memberFilesDir);
    }
  }
  if (!fs.existsSync(config.memberFilesDir)) {
    fs.mkdirSync(config.memberFilesDir, { recursive: true });
  }

  if (companyKey === "white-feathers") {
    importNewerExternalDb();
  }

  if (!fs.existsSync(config.dbPath)) {
      const initialData = companyKey === "white-feathers" ? defaultDb : emptyCompanyDb(companyKey);
    fs.writeFileSync(config.dbPath, JSON.stringify(initialData, null, 2));
    if (companyKey === "white-feathers") {
      syncDbToExternal();
    }
  }
}

function externalDbPaths() {
  if (cachedExternalDbPaths && Date.now() - lastExternalPathScan < 10000) {
    return cachedExternalDbPaths;
  }

  const paths = [];
  if (explicitUsbDbPath) {
    paths.push(path.resolve(explicitUsbDbPath));
    cachedExternalDbPaths = [...new Set(paths)].filter((candidate) => path.resolve(candidate) !== path.resolve(dbPath));
    lastExternalPathScan = Date.now();
    return cachedExternalDbPaths;
  }

  if (process.platform === "win32") {
    for (let code = 68; code <= 90; code += 1) {
      const drive = `${String.fromCharCode(code)}:\\`;
      const candidate = path.join(drive, "Banki-App-White-Feather", "data", "banki-db.json");
      if (fs.existsSync(candidate)) {
        paths.push(path.resolve(candidate));
      }
    }
  }

  cachedExternalDbPaths = [...new Set(paths)].filter((candidate) => path.resolve(candidate) !== path.resolve(dbPath));
  lastExternalPathScan = Date.now();
  return cachedExternalDbPaths;
}

function copyDbFile(source, destination) {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

function copyDirectory(source, destination) {
  if (!fs.existsSync(source)) {
    return;
  }
  fs.mkdirSync(destination, { recursive: true });
  fs.readdirSync(source, { withFileTypes: true }).forEach((entry) => {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(sourcePath, destinationPath);
      return;
    }
    if (entry.isFile()) {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  });
}

function syncMemberFilesToExternal() {
  externalDbPaths().forEach((externalPath) => {
    try {
      copyDirectory(memberFilesDir, path.join(path.dirname(externalPath), "member-files"));
    } catch (error) {
      console.warn(`Could not sync member files to ${externalPath}: ${error.message}`);
    }
  });
}

function importNewerExternalDb() {
  if (Date.now() - lastExternalImportCheck < 2000) {
    return;
  }
  lastExternalImportCheck = Date.now();

  const candidates = externalDbPaths();
  if (candidates.length === 0) {
    return;
  }

  const newest = candidates
    .filter((candidate) => fs.existsSync(candidate))
    .sort((left, right) => fs.statSync(right).mtimeMs - fs.statSync(left).mtimeMs)[0];

  if (!newest) {
    return;
  }

  if (!fs.existsSync(dbPath) || fs.statSync(newest).mtimeMs > fs.statSync(dbPath).mtimeMs + 1500) {
    copyDbFile(newest, dbPath);
    copyDirectory(path.join(path.dirname(newest), "member-files"), memberFilesDir);
  }
}

function syncDbToExternal() {
  if (!fs.existsSync(dbPath)) {
    return;
  }

  externalDbPaths().forEach((externalPath) => {
    try {
      if (!fs.existsSync(externalPath) || fs.statSync(dbPath).mtimeMs > fs.statSync(externalPath).mtimeMs + 1000) {
        copyDbFile(dbPath, externalPath);
      }
    } catch (error) {
      console.warn(`Could not sync database to ${externalPath}: ${error.message}`);
    }
  });
  syncMemberFilesToExternal();
}

function readDb(companyKey = "white-feathers") {
  ensureCompanyDb(companyKey);
  const config = companyConfig(companyKey);
  const raw = fs.readFileSync(config.dbPath, "utf8").replace(/^\uFEFF/, "");
  const data = JSON.parse(raw);
  return {
    ...data,
    company: {
      key: companyKey,
      name: config.name
    },
    accountingSettings: {
      shareholderEquity: Number(data.accountingSettings?.shareholderEquity) || 0,
      previousRetainedEarnings: Number(data.accountingSettings?.previousRetainedEarnings) || 0,
      openingBankBalance: Number(data.accountingSettings?.openingBankBalance) || 0,
      cashBalance: Number(data.accountingSettings?.cashBalance) || 0,
      currentBankBalance: Number(data.accountingSettings?.currentBankBalance) || 0
    },
    audit: {
      lastUpdatedBy: data.audit?.lastUpdatedBy || "",
      lastUpdatedAt: data.audit?.lastUpdatedAt || ""
    }
  };
}

function safeFilePart(value, fallback = "file") {
  const cleaned = String(value || fallback)
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, 80) || fallback;
}

function memberFolderName(customer) {
  return safeFilePart(`${customer.memberNumber || customer.account || customer.id} - ${customer.name || "Member"}`, "member");
}

function extensionFromDataUrl(dataUrl, originalName) {
  const nameExtension = path.extname(String(originalName || "")).toLowerCase();
  if (nameExtension) {
    return nameExtension;
  }
  const mime = String(dataUrl).match(/^data:([^;]+);base64,/i)?.[1] || "";
  const extensions = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "application/pdf": ".pdf"
  };
  return extensions[mime] || ".bin";
}

function publicMemberFilePath(folderName, fileName, companyKey = "white-feathers") {
  const folderRoot = path.basename(companyConfig(companyKey).memberFilesDir);
  return `/data/${folderRoot}/${encodeURIComponent(folderName)}/${encodeURIComponent(fileName)}`;
}

function saveDataUrlToMemberFile(customer, fieldName, fileNameField, companyKey = "white-feathers") {
  const dataUrl = String(customer[fieldName] || "");
  if (!dataUrl.startsWith("data:")) {
    return;
  }

  const match = dataUrl.match(/^data:([^;]+);base64,(.*)$/);
  if (!match) {
    return;
  }

  const folderName = memberFolderName(customer);
  const config = companyConfig(companyKey);
  const folderPath = path.join(config.memberFilesDir, folderName);
  fs.mkdirSync(folderPath, { recursive: true });

  const labelByField = {
    profilePhoto: "member-photo",
    citizenshipDocument: "citizenship-document",
    otherDocument: "other-document"
  };
  const extension = extensionFromDataUrl(dataUrl, customer[fileNameField]);
  const safeOriginalName = safeFilePart(customer[fileNameField] || `${labelByField[fieldName] || fieldName}${extension}`, `${fieldName}${extension}`);
  const baseName = `${labelByField[fieldName] || fieldName}-${safeOriginalName.replace(path.extname(safeOriginalName), "")}`;
  const finalFileName = `${safeFilePart(baseName, fieldName)}${extension}`;
  const finalPath = path.join(folderPath, finalFileName);

  fs.writeFileSync(finalPath, Buffer.from(match[2], "base64"));
  customer[fieldName] = publicMemberFilePath(folderName, finalFileName, companyKey);
  customer[fileNameField] = customer[fileNameField] || finalFileName;
  customer.documentFolder = path.join("data", path.basename(config.memberFilesDir), folderName);
}

function saveCustomerDocuments(customers, companyKey = "white-feathers") {
  const config = companyConfig(companyKey);
  customers.forEach((customer) => {
    saveDataUrlToMemberFile(customer, "profilePhoto", "profilePhotoName", companyKey);
    saveDataUrlToMemberFile(customer, "citizenshipDocument", "citizenshipDocumentName", companyKey);
    saveDataUrlToMemberFile(customer, "otherDocument", "otherDocumentName", companyKey);
    if (!customer.documentFolder) {
      customer.documentFolder = path.join("data", path.basename(config.memberFilesDir), memberFolderName(customer));
    }
  });
}

function normalizeAccountingSettings(settings = {}) {
  return {
    shareholderEquity: Number(settings.shareholderEquity) || 0,
    previousRetainedEarnings: Number(settings.previousRetainedEarnings) || 0,
    openingBankBalance: Number(settings.openingBankBalance) || 0,
    cashBalance: Number(settings.cashBalance) || 0,
    currentBankBalance: Number(settings.currentBankBalance) || 0
  };
}

function writeDb(data, companyKey = "white-feathers") {
  ensureCompanyDb(companyKey);
  const config = companyConfig(companyKey);
  const existing = readDb(companyKey);
  const accountingSettings = data.accountingSettings && typeof data.accountingSettings === "object" ? data.accountingSettings : {};
  const incomingSettings = normalizeAccountingSettings(accountingSettings);
  const existingSettings = normalizeAccountingSettings(existing.accountingSettings);
  const incomingUser = data.audit?.lastUpdatedBy || "";
  const nextAccountingSettings = incomingUser === "Admin" ? incomingSettings : existingSettings;
  const cleanArray = (items) => (Array.isArray(items) ? items : []).filter((item) => item && item.id);
  const customers = cleanArray(data.customers);
  const nameByAccount = new Map(customers.map((customer) => [customer.account, customer.name]));
  const syncNames = (items, field = "customer") => items.map((item) => ({
    ...item,
    [field]: nameByAccount.get(item.account) || item[field]
  }));
  const nextData = {
    customers,
    loanApplications: syncNames(cleanArray(data.loanApplications), "name"),
    transactions: syncNames(cleanArray(data.transactions), "customer"),
    expenses: cleanArray(data.expenses),
    journalEntries: cleanArray(data.journalEntries),
    absentRecords: syncNames(cleanArray(data.absentRecords), "name"),
    accountingSettings: nextAccountingSettings,
    audit: {
      lastUpdatedBy: data.audit?.lastUpdatedBy || existing.audit?.lastUpdatedBy || "",
      lastUpdatedAt: data.audit?.lastUpdatedAt || existing.audit?.lastUpdatedAt || ""
    }
  };
  saveCustomerDocuments(nextData.customers, companyKey);
  fs.writeFileSync(config.dbPath, JSON.stringify(nextData, null, 2));
  if (companyKey === "white-feathers") {
    syncDbToExternal();
  }
  return nextData;
}

function writeAccountingSettings(settings, companyKey = "white-feathers") {
  const config = companyConfig(companyKey);
  const existing = readDb(companyKey);
  const nextData = {
    ...existing,
    accountingSettings: normalizeAccountingSettings(settings),
    audit: {
      lastUpdatedBy: "Admin",
      lastUpdatedAt: new Date().toISOString()
    }
  };
  fs.writeFileSync(config.dbPath, JSON.stringify(nextData, null, 2));
  if (companyKey === "white-feathers") {
    syncDbToExternal();
  }
  return nextData;
}

function sendJson(response, status, data) {
  const body = JSON.stringify(data);
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(body);
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 50_000_000) {
        request.destroy();
        reject(new Error("Request too large"));
      }
    });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

function serveFile(request, response) {
  const urlPath = decodeURIComponent(request.url.split("?")[0]);
  const fileName = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const filePath = path.resolve(root, fileName);
  const rootWithSep = root.endsWith(path.sep) ? root : `${root}${path.sep}`;

  if (!filePath.startsWith(rootWithSep) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const extension = path.extname(filePath);
  const contentType = contentTypes[extension] || "application/octet-stream";
  const headers = {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  };
  const acceptsGzip = /\bgzip\b/.test(request.headers["accept-encoding"] || "");
  if (acceptsGzip && /^(text\/|application\/javascript)/.test(contentType)) {
    headers["Content-Encoding"] = "gzip";
    response.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(response);
    return;
  }

  response.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(response);
}

function getLocalAddresses() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((item) => item && item.family === "IPv4" && !item.internal)
    .map((item) => `http://${item.address}:${port}`);
}

function tunnelStatus() {
  return {
    enabled: Boolean(tunnelProcess && !tunnelProcess.killed),
    starting: tunnelStarting,
    link: tunnelLink
  };
}

function verifyPublicLink(link) {
  return new Promise((resolve) => {
    const host = new URL(link).hostname;
    let settled = false;
    const finish = (result) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };
    dns.lookup(host).then(() => {
      const request = https.get(link, { timeout: 8000 }, (response) => {
        response.resume();
        finish(response.statusCode >= 200 && response.statusCode < 500);
      });
      request.on("timeout", () => {
        request.destroy();
        finish(false);
      });
      request.on("error", () => finish(false));
    }).catch(() => finish(false));
  });
}

function startSshTunnel(sshPath) {
  tunnelLink = "";
  tunnelCandidateLink = "";
  tunnelOutputBuffer = "";
  tunnelStarting = true;
  tunnelProcess = spawn(sshPath, [
    "-T",
    "-o", "StrictHostKeyChecking=no",
    "-o", "ServerAliveInterval=30",
    "-R", `80:127.0.0.1:${port}`,
    "nokey@localhost.run"
  ], {
    cwd: root,
    windowsHide: true,
    env: {
      ...process.env,
      SystemRoot: process.env.SystemRoot || "C:\\Windows",
      WINDIR: process.env.WINDIR || "C:\\Windows",
      USERPROFILE: process.env.USERPROFILE || os.homedir(),
      HOMEDRIVE: process.env.HOMEDRIVE || "C:",
      HOMEPATH: process.env.HOMEPATH || "\\Users\\Dell",
      USERNAME: process.env.USERNAME || "Dell",
      APPDATA: process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming"),
      LOCALAPPDATA: process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"),
      TEMP: process.env.TEMP || os.tmpdir(),
      TMP: process.env.TMP || os.tmpdir(),
      ProgramData: process.env.ProgramData || "C:\\ProgramData",
      PATH: process.env.PATH || "C:\\Windows\\System32;C:\\Windows;C:\\Windows\\System32\\OpenSSH"
    }
  });

  const inspectOutput = (chunk) => {
    tunnelOutputBuffer = `${tunnelOutputBuffer}${String(chunk)}`.slice(-20000);
    const cleanOutput = tunnelOutputBuffer.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, "");
    const match = cleanOutput.match(/https:\/\/[a-zA-Z0-9.-]+\.lhr\.life/);
    if (match) {
      tunnelCandidateLink = match[0];
    }
  };

  tunnelProcess.stdout.on("data", inspectOutput);
  tunnelProcess.stderr.on("data", inspectOutput);
  tunnelProcess.on("exit", () => {
    if (!tunnelLink) {
      tunnelProcess = null;
      tunnelStarting = false;
      tunnelCandidateLink = "";
    }
  });

  return new Promise((resolve, reject) => {
    const startedAt = Date.now();
    const check = async () => {
      if (tunnelCandidateLink && await verifyPublicLink(tunnelCandidateLink)) {
        tunnelLink = tunnelCandidateLink;
        tunnelStarting = false;
        resolve(tunnelStatus());
        return;
      }

      if (!tunnelProcess || Date.now() - startedAt > 60000) {
        tunnelStarting = false;
        tunnelLink = "";
        tunnelCandidateLink = "";
        if (tunnelProcess && !tunnelProcess.killed) {
          tunnelProcess.kill();
        }
        reject(new Error(`Backup public host failed. ${tunnelOutputBuffer.slice(-900)}`));
        return;
      }

      setTimeout(check, 1500);
    };
    check();
  });
}

async function startTunnel() {
  if (tunnelProcess && !tunnelProcess.killed) {
    if (tunnelLink) {
      return tunnelStatus();
    }
    stopTunnel();
  }

  const sshPath = "C:\\Windows\\System32\\OpenSSH\\ssh.exe";
  if (fs.existsSync(sshPath)) {
    return startSshTunnel(sshPath);
  }

  const cloudflaredPath = path.join(root, "cloudflared.exe");
  if (!fs.existsSync(cloudflaredPath)) {
    return Promise.reject(new Error("cloudflared.exe was not found in the Banki folder."));
  }

  return new Promise((resolve, reject) => {
    let attempt = 0;
    let attemptStartedAt = 0;
    let registeredAt = 0;

    const launchAttempt = () => {
      attempt += 1;
      attemptStartedAt = Date.now();
      registeredAt = 0;
      tunnelLink = "";
      tunnelCandidateLink = "";
      tunnelOutputBuffer = "";
      tunnelStarting = true;
      tunnelProcess = spawn(cloudflaredPath, ["tunnel", "--no-autoupdate", "--protocol", "http2", "--url", `http://127.0.0.1:${port}`], {
        cwd: root,
        windowsHide: true,
        env: {
          ...process.env,
          SystemRoot: process.env.SystemRoot || "C:\\Windows",
          WINDIR: process.env.WINDIR || "C:\\Windows",
          USERPROFILE: process.env.USERPROFILE || os.homedir(),
          HOMEDRIVE: process.env.HOMEDRIVE || "C:",
          HOMEPATH: process.env.HOMEPATH || "\\Users\\Dell",
          PATH: process.env.PATH || "C:\\Windows\\System32;C:\\Windows;C:\\Windows\\System32\\WindowsPowerShell\\v1.0"
        }
      });

      const inspectOutput = (chunk) => {
        tunnelOutputBuffer = `${tunnelOutputBuffer}${String(chunk)}`.slice(-20000);
        const match = tunnelOutputBuffer.match(/https:\/\/[a-zA-Z0-9.-]+\.trycloudflare\.com/);
        if (match) {
          tunnelCandidateLink = match[0];
        }
        if (/Registered tunnel connection/i.test(tunnelOutputBuffer) && !registeredAt) {
          registeredAt = Date.now();
        }
      };

      tunnelProcess.stdout.on("data", inspectOutput);
      tunnelProcess.stderr.on("data", inspectOutput);
      tunnelProcess.on("exit", () => {
        if (!tunnelLink) {
          tunnelProcess = null;
          tunnelStarting = false;
          tunnelCandidateLink = "";
        }
      });
    };

    const retryAttempt = () => {
      if (/429 Too Many Requests|rate limit|too many/i.test(tunnelOutputBuffer)) {
        return false;
      }
      if (tunnelProcess && !tunnelProcess.killed) {
        tunnelProcess.kill();
      }
      tunnelProcess = null;
      if (attempt < 3) {
        launchAttempt();
        setTimeout(check, 1500);
        return true;
      }
      return false;
    };

    const check = async () => {
      if (tunnelCandidateLink && /Registered tunnel connection/i.test(tunnelOutputBuffer)) {
        if (await verifyPublicLink(tunnelCandidateLink)) {
          tunnelLink = tunnelCandidateLink;
          tunnelStarting = false;
          resolve(tunnelStatus());
          return;
        }
        if (registeredAt && Date.now() - registeredAt > 18000 && retryAttempt()) {
          return;
        }
      }

      if (!tunnelProcess || Date.now() - attemptStartedAt > 45000) {
        if (retryAttempt()) {
          return;
        }
        tunnelStarting = false;
        tunnelLink = "";
        tunnelCandidateLink = "";
        tunnelOutputBuffer = "";
        if (tunnelProcess && !tunnelProcess.killed) {
          tunnelProcess.kill();
        }
        const output = tunnelOutputBuffer.slice(-900);
        if (/429 Too Many Requests|rate limit|too many/i.test(output)) {
          reject(new Error("Cloudflare is temporarily blocking new public links because too many were requested. Wait 15 to 30 minutes, then click Public Host On again."));
          return;
        }
        if (!output.trim()) {
          reject(new Error("Cloudflare did not return a public link. It is usually temporary after many Public Host attempts. Wait 15 to 30 minutes, then click Public Host On again."));
          return;
        }
        reject(new Error(`Public link could not be created yet. ${output}`));
        return;
      }

      setTimeout(check, 1500);
    };

    launchAttempt();
    check();
  });
}

function stopTunnel() {
  if (tunnelProcess && !tunnelProcess.killed) {
    tunnelProcess.kill();
  }
  tunnelProcess = null;
  tunnelStarting = false;
  tunnelLink = "";
  tunnelCandidateLink = "";
  tunnelOutputBuffer = "";
  return tunnelStatus();
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.url.startsWith("/api/data") && request.method === "GET") {
      sendJson(response, 200, readDb(companyFromRequest(request)));
      return;
    }

    if (request.url.startsWith("/api/data") && request.method === "POST") {
      const companyKey = companyFromRequest(request);
      const body = await readBody(request);
      let parsed;
      try {
        parsed = JSON.parse(body);
      } catch (err) {
        // Try to recover from common problems: surrounding single quotes or BOM
        try {
          let cleaned = String(body || "").trim();
          if (cleaned.startsWith("'") && cleaned.endsWith("'")) {
            cleaned = cleaned.slice(1, -1).trim();
          }
          // strip UTF-8 BOM if present
          cleaned = cleaned.replace(/^\uFEFF/, "");
          parsed = JSON.parse(cleaned);
        } catch (err2) {
          console.error('Failed to parse incoming JSON body:', err.message);
          console.error('Request body (truncated to 200 chars):', String(body || '').slice(0, 200));
          sendJson(response, 400, { error: 'Invalid JSON in request body' });
          return;
        }
      }

      sendJson(response, 200, writeDb(parsed, companyKey));
      return;
    }

    if (request.url.startsWith("/api/accounting-settings") && request.method === "POST") {
      const body = await readBody(request);
      sendJson(response, 200, writeAccountingSettings(JSON.parse(String(body || "{}").replace(/^\uFEFF/, "")), companyFromRequest(request)));
      return;
    }

    if (request.url.startsWith("/api/info") && request.method === "GET") {
      sendJson(response, 200, {
        local: `http://127.0.0.1:${port}`,
        network: getLocalAddresses(),
        tunnel: tunnelStatus()
      });
      return;
    }

    if (request.url.startsWith("/api/tunnel") && request.method === "GET") {
      sendJson(response, 200, tunnelStatus());
      return;
    }

    if (request.url.startsWith("/api/tunnel") && request.method === "POST") {
      const body = await readBody(request);
      const action = JSON.parse(body || "{}").action;
      const status = action === "on" ? await startTunnel() : stopTunnel();
      sendJson(response, 200, status);
      return;
    }

    serveFile(request, response);
  } catch (error) {
    sendJson(response, 500, { error: error.message || "Server error" });
  }
});

ensureDb();
server.listen(port, "0.0.0.0", () => {
  console.log(`Banki central database is running at http://127.0.0.1:${port}`);
  const addresses = getLocalAddresses();
  if (addresses.length > 0) {
    console.log("Other laptops on the same Wi-Fi/LAN can try:");
    addresses.forEach((address) => console.log(`  ${address}`));
  }
  console.log(`Database file: ${dbPath}`);
});
