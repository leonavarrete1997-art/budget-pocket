const STORAGE_KEY = "budget-pocket-v1";

const translations = {
  en: {
    appTitle: "Monthly Money Tracker",
    navHome: "Home",
    navAdd: "Add",
    navBills: "Bills",
    navCategories: "Categories",
    navMore: "More",
    settings: "Settings",
    language: "Language",
    themeMode: "Theme mode",
    dangerZone: "Danger zone",
    clearAll: "Clear All",
    month: "Month",
    leftToSpend: "Left to Spend",
    budget: "Budget",
    spent: "Spent",
    income: "Income",
    plan: "Plan",
    monthlyBudget: "Monthly budget",
    monthlyIncome: "Monthly income",
    savePlan: "Save Plan",
    addTransaction: "Add Transaction",
    addTransactionButton: "Add Transaction",
    expense: "Expense",
    name: "Name",
    namePlaceholder: "Groceries",
    amount: "Amount",
    category: "Category",
    date: "Date",
    receipt: "Receipt",
    takeReceiptPhoto: "Take Receipt Photo",
    chooseReceiptPhoto: "Choose Photo",
    retakeReceipt: "Retake",
    removeReceipt: "Remove Receipt",
    viewReceipt: "View receipt",
    categories: "Categories",
    transactions: "Transactions",
    bills: "Bills",
    billName: "Bill name",
    billNamePlaceholder: "Electric",
    dueDay: "Due day",
    addBill: "Add Bill",
    due: "due",
    paid: "Paid",
    unpaid: "Unpaid",
    dueOn: "Due day",
    deleteBill: "Delete bill",
    limitCategory: "Limit category",
    categoryLimit: "Monthly limit",
    saveLimit: "Save Limit",
    limit: "limit",
    noBills: "No bills added for this month.",
    search: "Search",
    searchPlaceholder: "Groceries, gas...",
    noSearchResults: "No transactions match that search.",
    export: "Export",
    import: "Import",
    used: "used",
    noSpending: "No spending yet for this month.",
    firstTransaction: "Add your first transaction to start tracking.",
    importError: "That backup file could not be imported.",
    clearConfirm: "Clear all saved budget data from this device?",
    noDate: "No date",
    deleteTransaction: "Delete transaction",
    clearTitle: "Clear all saved budget data",
    darkMode: "Dark mode",
    lightMode: "Light mode",
    catFood: "Food",
    catGas: "Gas",
    catRent: "Rent",
    catUtilities: "Utilities",
    catPhone: "Phone",
    catHealth: "Health",
    catShopping: "Shopping",
    catFun: "Fun",
    catSavings: "Savings",
    catOther: "Other",
    about: "About",
    appName: "App name",
    creator: "Creator",
    version: "Version",
    close: "Close"
  },
  es: {
    appTitle: "Control del Dinero Mensual",
    navHome: "Inicio",
    navAdd: "Agregar",
    navBills: "Cuentas",
    navCategories: "Categorias",
    navMore: "Mas",
    settings: "Ajustes",
    language: "Idioma",
    themeMode: "Modo de tema",
    dangerZone: "Zona peligrosa",
    clearAll: "Borrar Todo",
    month: "Mes",
    leftToSpend: "Disponible para Gastar",
    budget: "Presupuesto",
    spent: "Gastado",
    income: "Ingresos",
    plan: "Plan",
    monthlyBudget: "Presupuesto mensual",
    monthlyIncome: "Ingreso mensual",
    savePlan: "Guardar Plan",
    addTransaction: "Agregar Movimiento",
    addTransactionButton: "Agregar Movimiento",
    expense: "Gasto",
    name: "Nombre",
    namePlaceholder: "Comida",
    amount: "Cantidad",
    category: "Categoría",
    date: "Fecha",
    receipt: "Recibo",
    takeReceiptPhoto: "Tomar Foto del Recibo",
    chooseReceiptPhoto: "Escoger Foto",
    retakeReceipt: "Tomar Otra",
    removeReceipt: "Quitar Recibo",
    viewReceipt: "Ver recibo",
    categories: "Categorias",
    transactions: "Movimientos",
    bills: "Cuentas",
    billName: "Nombre de cuenta",
    billNamePlaceholder: "Electricidad",
    dueDay: "Dia de pago",
    addBill: "Agregar Cuenta",
    due: "pendientes",
    paid: "Pagada",
    unpaid: "Pendiente",
    dueOn: "Dia",
    deleteBill: "Borrar cuenta",
    limitCategory: "Limite por categoria",
    categoryLimit: "Limite mensual",
    saveLimit: "Guardar Limite",
    limit: "limite",
    noBills: "No hay cuentas agregadas este mes.",
    search: "Buscar",
    searchPlaceholder: "Comida, gasolina...",
    noSearchResults: "No hay movimientos con esa busqueda.",
    export: "Exportar",
    import: "Importar",
    used: "usadas",
    noSpending: "Todavía no hay gastos este mes.",
    firstTransaction: "Agrega tu primer movimiento para empezar.",
    importError: "No se pudo importar ese archivo de respaldo.",
    clearConfirm: "¿Borrar todos los datos guardados de este dispositivo?",
    noDate: "Sin fecha",
    deleteTransaction: "Borrar movimiento",
    clearTitle: "Borrar todos los datos guardados",
    darkMode: "Modo oscuro",
    lightMode: "Modo claro",
    catFood: "Comida",
    catGas: "Gasolina",
    catRent: "Renta",
    catUtilities: "Servicios",
    catPhone: "Teléfono",
    catHealth: "Salud",
    catShopping: "Compras",
    catFun: "Diversión",
    catSavings: "Ahorros",
    catOther: "Otro",
    about: "Acerca de",
    appName: "Nombre de la app",
    creator: "Creador",
    version: "Version",
    close: "Cerrar"
  }
};

const categoryKeys = {
  Food: "catFood",
  Gas: "catGas",
  Rent: "catRent",
  Utilities: "catUtilities",
  Phone: "catPhone",
  Health: "catHealth",
  Shopping: "catShopping",
  Fun: "catFun",
  Savings: "catSavings",
  Other: "catOther",
  food: "catFood",
  gas: "catGas",
  rent: "catRent",
  utilities: "catUtilities",
  phone: "catPhone",
  health: "catHealth",
  shopping: "catShopping",
  fun: "catFun",
  savings: "catSavings",
  other: "catOther"
};

const state = loadState();
let currentType = "expense";
let language = state.language || getDefaultLanguage();
let theme = state.theme || "dark";
let pendingReceipt = "";

const elements = {
  monthPicker: document.querySelector("#monthPicker"),
  monthlyBudget: document.querySelector("#monthlyBudget"),
  monthlyIncome: document.querySelector("#monthlyIncome"),
  budgetForm: document.querySelector("#budgetForm"),
  transactionForm: document.querySelector("#transactionForm"),
  transactionName: document.querySelector("#transactionName"),
  transactionAmount: document.querySelector("#transactionAmount"),
  transactionCategory: document.querySelector("#transactionCategory"),
  transactionDate: document.querySelector("#transactionDate"),
  receiptPhoto: document.querySelector("#receiptPhoto"),
  receiptGallery: document.querySelector("#receiptGallery"),
  takeReceiptButton: document.querySelector("#takeReceiptButton"),
  chooseReceiptButton: document.querySelector("#chooseReceiptButton"),
  retakeReceiptButton: document.querySelector("#retakeReceiptButton"),
  receiptPreview: document.querySelector("#receiptPreview"),
  clearReceiptButton: document.querySelector("#clearReceiptButton"),
  receiptDialog: document.querySelector("#receiptDialog"),
  receiptDialogImage: document.querySelector("#receiptDialogImage"),
  closeReceiptDialog: document.querySelector("#closeReceiptDialog"),
  typeButtons: document.querySelectorAll(".type-toggle button"),
  remainingAmount: document.querySelector("#remainingAmount"),
  budgetAmount: document.querySelector("#budgetAmount"),
  spentAmount: document.querySelector("#spentAmount"),
  incomeAmount: document.querySelector("#incomeAmount"),
  budgetMeter: document.querySelector("#budgetMeter"),
  categoryList: document.querySelector("#categoryList"),
  categoryCount: document.querySelector("#categoryCount"),
  transactionList: document.querySelector("#transactionList"),
  billForm: document.querySelector("#billForm"),
  billName: document.querySelector("#billName"),
  billAmount: document.querySelector("#billAmount"),
  billDueDay: document.querySelector("#billDueDay"),
  billList: document.querySelector("#billList"),
  billCount: document.querySelector("#billCount"),
  limitForm: document.querySelector("#limitForm"),
  limitCategory: document.querySelector("#limitCategory"),
  categoryLimit: document.querySelector("#categoryLimit"),
  transactionSearch: document.querySelector("#transactionSearch"),
  template: document.querySelector("#transactionTemplate"),
  exportButton: document.querySelector("#exportButton"),
  importInput: document.querySelector("#importInput"),
  themeToggleButton: document.querySelector("#themeToggleButton"),
  resetDemoButton: document.querySelector("#resetDemoButton"),
  languageButtons: document.querySelectorAll(".language-toggle button")
  ,
  screens: document.querySelectorAll(".app-screen"),
  navButtons: document.querySelectorAll(".bottom-nav button")
};

initialize();

function initialize() {
  const today = new Date();
  elements.monthPicker.value = state.currentMonth || toMonth(today);
  elements.transactionDate.value = toDate(today);
  state.currentMonth = elements.monthPicker.value;

  elements.monthPicker.addEventListener("change", () => {
    state.currentMonth = elements.monthPicker.value;
    saveState();
    render();
  });

  elements.budgetForm.addEventListener("submit", event => {
    event.preventDefault();
    const month = monthRecord();
    month.budget = toCents(elements.monthlyBudget.value);
    month.income = toCents(elements.monthlyIncome.value);
    saveState();
    render();
  });

  elements.typeButtons.forEach(button => {
    button.addEventListener("click", () => {
      currentType = button.dataset.type;
      elements.typeButtons.forEach(item => item.classList.toggle("active", item === button));
    });
  });

  elements.languageButtons.forEach(button => {
    button.addEventListener("click", () => {
      language = button.dataset.lang;
      state.language = language;
      saveState();
      applyLanguage();
      render();
    });
  });

  elements.themeToggleButton.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    state.theme = theme;
    saveState();
    applyTheme();
  });

  elements.navButtons.forEach(button => {
    button.addEventListener("click", () => {
      setActiveScreen(button.dataset.targetScreen);
    });
  });

  elements.transactionForm.addEventListener("submit", event => {
    event.preventDefault();
    const amount = toCents(elements.transactionAmount.value);
    if (amount <= 0) return;

    monthRecord().transactions.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      type: currentType,
      name: elements.transactionName.value.trim(),
      amount,
      category: elements.transactionCategory.value,
      date: elements.transactionDate.value,
      receipt: pendingReceipt
    });

    elements.transactionName.value = "";
    elements.transactionAmount.value = "";
    clearPendingReceipt();
    saveState();
    render();
    elements.transactionName.focus();
  });

  elements.receiptPhoto.addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    readReceiptFile(file);
  });

  elements.receiptGallery.addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    readReceiptFile(file);
  });

  elements.takeReceiptButton.addEventListener("click", () => elements.receiptPhoto.click());
  elements.chooseReceiptButton.addEventListener("click", () => elements.receiptGallery.click());
  elements.retakeReceiptButton.addEventListener("click", () => elements.receiptPhoto.click());
  elements.clearReceiptButton.addEventListener("click", clearPendingReceipt);
  elements.closeReceiptDialog.addEventListener("click", () => elements.receiptDialog.close());
  elements.receiptDialog.addEventListener("click", event => {
    if (event.target === elements.receiptDialog) elements.receiptDialog.close();
  });

  elements.billForm.addEventListener("submit", event => {
    event.preventDefault();
    const amount = toCents(elements.billAmount.value);
    const dueDay = Math.max(1, Math.min(31, Number(elements.billDueDay.value) || 1));
    const name = elements.billName.value.trim();
    if (!name || amount <= 0) return;

    monthRecord().bills.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name,
      amount,
      dueDay,
      paid: false
    });

    elements.billName.value = "";
    elements.billAmount.value = "";
    elements.billDueDay.value = "";
    saveState();
    render();
    elements.billName.focus();
  });

  elements.limitForm.addEventListener("submit", event => {
    event.preventDefault();
    const month = monthRecord();
    month.categoryLimits[elements.limitCategory.value] = toCents(elements.categoryLimit.value);
    saveState();
    render();
  });

  elements.limitCategory.addEventListener("change", () => {
    const limit = monthRecord().categoryLimits[elements.limitCategory.value] || 0;
    elements.categoryLimit.value = limit ? (limit / 100).toFixed(2) : "";
  });

  elements.transactionSearch.addEventListener("input", render);

  elements.exportButton.addEventListener("click", exportData);
  elements.importInput.addEventListener("change", importData);
  elements.resetDemoButton.addEventListener("click", clearData);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }

  applyLanguage();
  applyTheme();
  render();
}

function setActiveScreen(screenName) {
  elements.screens.forEach(screen => {
    screen.classList.toggle("active", screen.dataset.screen === screenName);
  });
  elements.navButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.targetScreen === screenName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { months: {} };
  } catch {
    return { months: {} };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function monthRecord() {
  const key = elements.monthPicker.value || toMonth(new Date());
  state.months[key] ||= { budget: 0, income: 0, transactions: [] };
  state.months[key].transactions ||= [];
  state.months[key].bills ||= [];
  state.months[key].categoryLimits ||= {};
  return state.months[key];
}

function render() {
  const month = monthRecord();
  const totals = getTotals(month);
  const remaining = month.budget - totals.expenses;
  const percent = month.budget > 0 ? Math.min(100, (totals.expenses / month.budget) * 100) : 0;
  const money = moneyFormatter();

  elements.monthlyBudget.value = month.budget ? (month.budget / 100).toFixed(2) : "";
  elements.monthlyIncome.value = month.income ? (month.income / 100).toFixed(2) : "";
  elements.remainingAmount.textContent = money.format(remaining / 100);
  elements.budgetAmount.textContent = money.format(month.budget / 100);
  elements.spentAmount.textContent = money.format(totals.expenses / 100);
  elements.incomeAmount.textContent = money.format((month.income + totals.extraIncome) / 100);
  elements.budgetMeter.style.width = `${percent}%`;
  const selectedLimit = month.categoryLimits[elements.limitCategory.value] || 0;
  elements.categoryLimit.value = selectedLimit ? (selectedLimit / 100).toFixed(2) : "";

  renderBills(month.bills);
  renderCategories(month.transactions, totals.expenses, month.categoryLimits);
  renderTransactions(month.transactions);
}

function getTotals(month) {
  return month.transactions.reduce(
    (totals, transaction) => {
      if (transaction.type === "income") totals.extraIncome += transaction.amount;
      if (transaction.type === "expense") totals.expenses += transaction.amount;
      return totals;
    },
    { expenses: 0, extraIncome: 0 }
  );
}

function renderBills(bills) {
  const money = moneyFormatter();
  const sortedBills = [...bills].sort((a, b) => a.paid - b.paid || a.dueDay - b.dueDay);
  const unpaidCount = bills.filter(bill => !bill.paid).length;
  elements.billCount.textContent = `${unpaidCount} ${t("due")}`;
  elements.billList.innerHTML = "";

  if (!sortedBills.length) {
    elements.billList.innerHTML = `<li class="empty-state">${t("noBills")}</li>`;
    return;
  }

  sortedBills.forEach(bill => {
    const row = document.createElement("li");
    row.className = bill.paid ? "bill-paid" : "";
    row.innerHTML = `
      <input type="checkbox" ${bill.paid ? "checked" : ""} aria-label="${t("paid")}">
      <div class="bill-main">
        <strong>${escapeHtml(bill.name)}</strong>
        <span>${t("dueOn")} ${bill.dueDay} - ${bill.paid ? t("paid") : t("unpaid")}</span>
      </div>
      <strong class="bill-amount">${money.format(bill.amount / 100)}</strong>
      <button class="bill-delete" type="button" title="${t("deleteBill")}" aria-label="${t("deleteBill")}">X</button>
    `;

    row.querySelector("input").addEventListener("change", event => toggleBillPaid(bill.id, event.target.checked));
    row.querySelector("button").addEventListener("click", () => deleteBill(bill.id));
    elements.billList.append(row);
  });
}

function renderCategories(transactions, totalExpenses, categoryLimits) {
  const categories = transactions
    .filter(transaction => transaction.type === "expense")
    .reduce((grouped, transaction) => {
      grouped[transaction.category] = (grouped[transaction.category] || 0) + transaction.amount;
      return grouped;
    }, {});

  const limitRows = Object.keys(categoryLimits)
    .filter(category => categoryLimits[category] > 0 && !categories[category])
    .map(category => [category, 0]);
  const rows = Object.entries(categories).concat(limitRows).sort((a, b) => b[1] - a[1]);
  const money = moneyFormatter();
  elements.categoryCount.textContent = `${rows.length} ${t("used")}`;
  elements.categoryList.innerHTML = "";

  if (!rows.length) {
    elements.categoryList.innerHTML = `<p class="empty-state">${t("noSpending")}</p>`;
    return;
  }

  rows.forEach(([category, amount]) => {
    const row = document.createElement("div");
    row.className = "category-row";
    const limit = categoryLimits[category] || 0;
    const percent = limit > 0 ? Math.min(100, (amount / limit) * 100) : totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
    const label = limit > 0 ? `${money.format(amount / 100)} / ${money.format(limit / 100)} ${t("limit")}` : money.format(amount / 100);
    row.innerHTML = `
      <span>${escapeHtml(categoryLabel(category))}</span>
      <div class="bar"><div style="width: ${percent}%"></div></div>
      <strong>${money.format(amount / 100)}</strong>
      <small>${label}</small>
    `;
    elements.categoryList.append(row);
  });
}

function renderTransactions(transactions) {
  elements.transactionList.innerHTML = "";
  const money = moneyFormatter();
  const query = elements.transactionSearch.value.trim().toLowerCase();
  const visibleTransactions = query
    ? transactions.filter(transaction => {
        const haystack = `${transaction.name} ${categoryLabel(transaction.category)} ${transaction.type}`.toLowerCase();
        return haystack.includes(query);
      })
    : transactions;

  if (!transactions.length) {
    elements.transactionList.innerHTML = `<li class="empty-state">${t("firstTransaction")}</li>`;
    return;
  }

  if (!visibleTransactions.length) {
    elements.transactionList.innerHTML = `<li class="empty-state">${t("noSearchResults")}</li>`;
    return;
  }

  visibleTransactions.forEach(transaction => {
    const node = elements.template.content.firstElementChild.cloneNode(true);
    const title = node.querySelector(".transaction-main strong");
    const meta = node.querySelector(".transaction-main span");
    const receiptButton = node.querySelector(".receipt-thumb");
    const receiptImage = node.querySelector(".receipt-thumb img");
    const amount = node.querySelector(".transaction-side strong");
    const deleteButton = node.querySelector(".transaction-side > button:last-child");

    title.textContent = transaction.name;
    meta.textContent = `${categoryLabel(transaction.category)} - ${formatDate(transaction.date)}`;
    amount.textContent = `${transaction.type === "expense" ? "-" : "+"}${money.format(transaction.amount / 100)}`;
    amount.className = transaction.type;
    if (transaction.receipt) {
      receiptButton.hidden = false;
      receiptButton.title = t("viewReceipt");
      receiptButton.setAttribute("aria-label", t("viewReceipt"));
      receiptImage.src = transaction.receipt;
      receiptButton.addEventListener("click", () => showReceipt(transaction.receipt));
    }
    deleteButton.title = t("deleteTransaction");
    deleteButton.setAttribute("aria-label", t("deleteTransaction"));
    deleteButton.addEventListener("click", () => deleteTransaction(transaction.id));
    elements.transactionList.append(node);
  });
}

function toggleBillPaid(id, paid) {
  const month = monthRecord();
  const bill = month.bills.find(item => item.id === id);
  if (!bill) return;
  bill.paid = paid;
  saveState();
  render();
}

function deleteBill(id) {
  const month = monthRecord();
  month.bills = month.bills.filter(bill => bill.id !== id);
  saveState();
  render();
}

function deleteTransaction(id) {
  const month = monthRecord();
  month.transactions = month.transactions.filter(transaction => transaction.id !== id);
  saveState();
  render();
}

function readReceiptFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    resizeReceipt(reader.result, dataUrl => {
      pendingReceipt = dataUrl;
      elements.receiptPreview.hidden = false;
      elements.receiptPreview.querySelector("img").src = dataUrl;
    });
  };
  reader.readAsDataURL(file);
}

function resizeReceipt(dataUrl, callback) {
  const image = new Image();
  image.onload = () => {
    const maxSide = 1200;
    const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    callback(canvas.toDataURL("image/jpeg", 0.78));
  };
  image.src = dataUrl;
}

function clearPendingReceipt() {
  pendingReceipt = "";
  elements.receiptPhoto.value = "";
  elements.receiptGallery.value = "";
  elements.receiptPreview.hidden = true;
  elements.receiptPreview.querySelector("img").removeAttribute("src");
}

function showReceipt(dataUrl) {
  elements.receiptDialogImage.src = dataUrl;
  if (typeof elements.receiptDialog.showModal === "function") {
    elements.receiptDialog.showModal();
    return;
  }
  window.open(dataUrl, "_blank");
}

function exportData() {
  const file = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `budget-pocket-${elements.monthPicker.value || "backup"}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!imported.months || typeof imported.months !== "object") throw new Error("Invalid file");
      state.months = imported.months;
      state.currentMonth = imported.currentMonth || state.currentMonth;
      elements.monthPicker.value = state.currentMonth || elements.monthPicker.value;
      saveState();
      render();
    } catch {
      alert(t("importError"));
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function clearData() {
  const ok = confirm(t("clearConfirm"));
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEY);
  state.months = {};
  saveState();
  render();
}

function toCents(value) {
  return Math.round((Number(value) || 0) * 100);
}

function toMonth(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function toDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDate(value) {
  if (!value) return t("noDate");
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(language === "es" ? "es-US" : "en-US", { month: "short", day: "numeric" }).format(new Date(year, month - 1, day));
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(node => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(node => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  elements.languageButtons.forEach(button => button.classList.toggle("active", button.dataset.lang === language));
  elements.resetDemoButton.title = t("clearTitle");
  elements.resetDemoButton.setAttribute("aria-label", t("clearTitle"));
  elements.closeReceiptDialog.setAttribute("aria-label", t("close"));
  applyTheme();
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  elements.themeToggleButton.title = isDark ? t("lightMode") : t("darkMode");
  elements.themeToggleButton.setAttribute("aria-label", elements.themeToggleButton.title);
  elements.themeToggleButton.querySelector("span").textContent = isDark ? "S" : "M";
}

function t(key) {
  return translations[language][key] || translations.en[key] || key;
}

function categoryLabel(category) {
  return t(categoryKeys[category] || "catOther");
}

function moneyFormatter() {
  return new Intl.NumberFormat(language === "es" ? "es-US" : "en-US", { style: "currency", currency: "USD" });
}

function getDefaultLanguage() {
  const preferred = navigator.language || "en";
  return preferred.toLowerCase().startsWith("es") ? "es" : "en";
}
