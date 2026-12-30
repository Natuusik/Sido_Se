"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const SUPABASE_URL = 'https://vuppdvlpsbyzhcmalhoi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_frIjzGAOaW77jegazxN-_Q_OUqN-hzO';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const TABLE_NAME = 'sidose_tasks';
const ARCHIVE_TABLE_NAME = 'shipment_archives';
const catalogDatabase = [
    { code: "714002", title: "End Paper A4 Portrait White", pdfUrl: "./docs/714002.pdf" },
    { code: "714003", title: "End Paper A4 Landscape White", pdfUrl: "./docs/714003.pdf" },
    { code: "714004", title: "End Paper A3 Portrait White", pdfUrl: "./docs/714004.pdf" },
    { code: "714005", title: "End Paper Letter Portrait White", pdfUrl: "./docs/714005.pdf" },
    { code: "714006", title: "End Paper Letter Landscape White", pdfUrl: "./docs/714006.pdf" },
    { code: "714007", title: "End Paper 305x305 Square White", pdfUrl: "./docs/714007.pdf" },
    { code: "714008", title: "End Paper Ledger Portrait White", pdfUrl: "./docs/714008.pdf" },
    { code: "714011", title: "End Paper A4 Portrait Black", pdfUrl: "./docs/714011.pdf" },
    { code: "714012", title: "End Paper A4 landscape Black", pdfUrl: "./docs/714012.pdf" },
    { code: "714013", title: "End Paper A3 Portrait Black", pdfUrl: "./docs/714013.pdf" },
    { code: "714014", title: "End Paper Letter Portrait Black", pdfUrl: "./docs/714014.pdf" },
    { code: "714016", title: "End Paper 305x305 Square Black", pdfUrl: "./docs/714016.pdf" },
    { code: "732002", title: "BXT A4 Portrait White", pdfUrl: "./docs/732002.pdf" },
    { code: "732005", title: "BXT A4 Landscape Black", pdfUrl: "./docs/732005.pdf" },
    { code: "732007", title: "BXT Letter Landscape White", pdfUrl: "./docs/732007.pdf" },
    { code: "732008", title: "BXT Letter Portrait White", pdfUrl: "./docs/732008.pdf" },
    { code: "732011", title: "BXT Letter Landscape Black", pdfUrl: "./docs/732011.pdf" },
    { code: "732013", title: "BXT A4 Portrait Black", pdfUrl: "./docs/732013.pdf" },
    { code: "732018", title: "BXT 203x203 Square Black", pdfUrl: "./docs/732018.pdf" },
    { code: "732019", title: "BXT 305x305 Square Black", pdfUrl: "./docs/732019.pdf" },
    { code: "732021", title: "BXT 305x305 Square White", pdfUrl: "./docs/732021.pdf" },
    { code: "732024", title: "BXT Letter Portrait Black", pdfUrl: "./docs/732024.pdf" },
    { code: "732048", title: "BXT Black Special Endsheet 295 x 210 Landscape NSM", pdfUrl: "./docs/732048.pdf" },
    { code: "732053", title: "BXT End sheet white 254 x 254 mm Square White", pdfUrl: "./docs/732053.pdf" },
    { code: "732054", title: "BXT End sheet white 254 x 254 mm Square Black", pdfUrl: "./docs/732054.pdf" },
    { code: "714037", title: "Lazer Printable 329x500 50 pcs", pdfUrl: "./docs/714037.pdf", defaultMultiplier: 50 },
    { code: "714039", title: "Lazer Printable 329x500 500 pcs", pdfUrl: "./docs/714039.pdf", pdfUrl2: "./docs/Laser_329x500_RedLebel.pdf", defaultMultiplier: 500 },
    { code: "714040", title: "Lazer Printable 329x660 250 pcs", pdfUrl: "./docs/714040.pdf", defaultMultiplier: 250 },
    { code: "714106", title: "Lazer Printable Lamifree 329x660 250 pcs", pdfUrl: "./docs/714106.pdf", defaultMultiplier: 250 },
    { code: "714041", title: "Inkjet Printable 329x530 50 pcs", pdfUrl: "./docs/714041.pdf", defaultMultiplier: 50 },
    { code: "714043", title: "Inkjet Printable 329x530 500 pcs", pdfUrl: "./docs/714043.pdf", defaultMultiplier: 500 },
    { code: "714044", title: "Inkjet Printable 329x660 250 pcs", pdfUrl: "./docs/714044.pdf", defaultMultiplier: 250 },
    { code: "714047", title: "Grey Board A4 Portrait 207x302 / 2 mm", pdfUrl: "./docs/714047.pdf" },
    { code: "714048", title: "Grey Board A4 Landscape 294x220 / 2 mm", pdfUrl: "./docs/714048.pdf" },
    { code: "714056", title: "Grey Board A4 Portrait 207x302 / 3 mm", pdfUrl: "./docs/714056.pdf" },
    { code: "714057", title: "Grey Board A4 Landscape 294x220 / 3 mm", pdfUrl: "./docs/714057.pdf" },
    { code: "714306", title: "Casing-In Sheet 24 310 (S) x 480 mm", pdfUrl: "./docs/714306.pdf" },
    { code: "714307", title: "Casing-In Sheet 30 310 (S) x 480 mm", pdfUrl: "./docs/714307.pdf" },
    { code: "721003", title: "FM 333x350 White", pdfUrl: "./docs/721003.pdf" },
    { code: "721011", title: "FM 333x350 White", pdfUrl: "./docs/721011.pdf" },
    { code: "722002", title: "FM 333x230 White", pdfUrl: "./docs/722002.pdf" },
    { code: "722004", title: "FM 333x318 White", pdfUrl: "./docs/722004.pdf" },
    { code: "722006", title: "FM 333x318 White / 850mic", pdfUrl: "./docs/722006.pdf", defaultMultiplier: 50 },
    { code: "721005", title: "FM 333x350 White / 850mic", pdfUrl: "./docs/721005.pdf", defaultMultiplier: 50 },
    { code: "722007", title: "FM 333x230 White", pdfUrl: "./docs/722007.pdf" },
    { code: "722016", title: "FM 440x318 White", pdfUrl: "./docs/722016.pdf" },
    { code: "707072", title: "Replaceable drain pan for ONE series (10 pcs)", pdfUrl: "./docs/707072.pdf" },
    { code: "714020", title: "End Paper Pro HD 220x220mm White", pdfUrl: "./docs/714020.pdf" },
    { code: "714023", title: "End Paper Pro HD Letter Portrait White", pdfUrl: "./docs/714023.pdf" },
    { code: "714187", title: "End Paper A5 White", pdfUrl: "./docs/714187.pdf" },
    { code: "714212", title: "End Paper A4 White - New Material", pdfUrl: "./docs/714212.pdf" },
    { code: "721003_Spesial (230)", title: "SPECIAL FB FM End sheet white 333 x 230 mm / 200 mic", pdfUrl: "./docs/721003_Spesial (230).pdf" },
    { code: "721003_Special (318)", title: "SPECIAL FB FM End sheet white 333 x 318 mm / 200 mic", pdfUrl: "./docs/721003_Special (318).pdf" },
    { code: "722029", title: "FM 210x290 White", pdfUrl: "./docs/722029.pdf" },
    { code: "722036", title: "FM 195x190 White", pdfUrl: "./docs/722036.pdf" },
    { code: "732048_Special", title: "BXT Landscape 295x210 Black", pdfUrl: "./docs/732048_Special.pdf" },
];
// ========== Часть 2 ================================
let items = [];
let lastUpdateTime = null;
let cachedArchiveData = [];
const refreshButton = document.getElementById('refresh-btn');
const dashboardContainer = document.getElementById('dashboard-container');
function renderHeaderDate() {
    const dateContainer = document.getElementById('current-date');
    if (!dateContainer)
        return;
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    const today = new Date().toLocaleDateString('en-US', options);
    dateContainer.innerText = today.charAt(0).toUpperCase() + today.slice(1);
}
function pad(n) {
    return n < 10 ? '0' + n : String(n);
}
function renderLastUpdateTime() {
    const timeContainer = document.getElementById('last-update-time');
    if (!timeContainer)
        return;
    if (!lastUpdateTime) {
        timeContainer.innerText = 'Updated: ---';
        return;
    }
    const d = lastUpdateTime;
    timeContainer.innerText =
        `Updated: ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ` +
            `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
function updateLastModifiedTime() {
    return __awaiter(this, void 0, void 0, function* () {
        const now = new Date();
        try {
            const { error } = yield supabaseClient
                .from('app_settings')
                .update({ last_update_time: now.toISOString() })
                .eq('id', 1);
            if (error) {
                console.error('Error saving update time:', error);
            }
            else {
                lastUpdateTime = now;
                renderLastUpdateTime();
            }
        }
        catch (err) {
            console.error('Error updating time:', err);
        }
    });
}
function formatTitle(title) {
    return title.replace(/black/gi, (match) => {
        return `<span style="font-style: italic; text-decoration: underline;">${match}</span>`;
    });
}
// ========== Часть 3 ================================
function formatBatchNameEn(batchName) {
    if (!batchName)
        return 'Shipment';
    let result = batchName
        .replace(/^Отправка\s*/i, 'Shipment ')
        .replace(/[а-яА-ЯёЁ]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    result = result.replace(/\b\d{1,2}[./]\d{1,2}[./]\d{4}\b/g, (match) => formatDateDots(match));
    return result || 'Shipment';
}
function formatArchiveMonthOptionLabel(dateStr) {
    const d = new Date(dateStr);
    const formatted = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}
function formatDateDots(input) {
    if (input instanceof Date) {
        if (isNaN(input.getTime()))
            return '';
        return `${pad(input.getDate())}.${pad(input.getMonth() + 1)}.${input.getFullYear()}`;
    }
    const trimmed = String(input).trim();
    // Если в строке уже есть дата с точками DD.MM.YYYY
    const dotMatch = trimmed.match(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/);
    if (dotMatch) {
        return `${pad(Number(dotMatch[1]))}.${pad(Number(dotMatch[2]))}.${dotMatch[3]}`;
    }
    // Если дата со слэшами (в en-US это M/D/YYYY)
    const slashMatch = trimmed.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/);
    if (slashMatch) {
        const month = Number(slashMatch[1]);
        const day = Number(slashMatch[2]);
        const year = slashMatch[3];
        return `${pad(day)}.${pad(month)}.${year}`;
    }
    const parsed = new Date(trimmed);
    if (!isNaN(parsed.getTime())) {
        return `${pad(parsed.getDate())}.${pad(parsed.getMonth() + 1)}.${parsed.getFullYear()}`;
    }
    return trimmed;
}
// ========== Часть 4 ================================
function formatDateTimeDots(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d.getTime()))
        return String(dateStr);
    return (`${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}, ` +
        `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
}
function fetchItemsFromSupabase() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { data: taskData, error: taskError } = yield supabaseClient
                .from(TABLE_NAME)
                .select('*');
            if (taskError) {
                console.error('Supabase tasks error:', taskError.message);
            }
            else if (taskData) {
                items = taskData;
            }
            const { data: timeData, error: timeError } = yield supabaseClient
                .from('app_settings')
                .select('last_update_time')
                .eq('id', 1)
                .single();
            if (!timeError && timeData && timeData.last_update_time) {
                lastUpdateTime = new Date(timeData.last_update_time);
            }
            else {
                lastUpdateTime = null;
            }
        }
        catch (err) {
            console.error('Fetch exception:', err);
        }
        finally {
            renderDashboard();
            renderLastUpdateTime();
        }
    });
}
// ========== Часть 5 ================================
window.markAsReady = function (itemId) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const item = items.find((i) => i.id === itemId);
            if (!item)
                return;
            const readyItems = items.filter((i) => i.status === 'ready');
            const maxSortOrder = readyItems.length > 0
                ? Math.max(...readyItems.map((i) => { var _a; return (_a = i.sort_order) !== null && _a !== void 0 ? _a : 0; }))
                : -1;
            const { error } = yield supabaseClient
                .from(TABLE_NAME)
                .update({ status: 'ready', sort_order: maxSortOrder + 1 })
                .eq('id', itemId);
            if (error) {
                console.error('Supabase error:', error);
                alert('Failed to update status: ' + error.message);
            }
            else {
                yield updateLastModifiedTime();
                yield fetchItemsFromSupabase();
            }
        }
        catch (err) {
            console.error('Error in markAsReady:', err);
        }
    });
};
// ========== Часть 6 ================================
window.undoLastDelete = function () {
    return __awaiter(this, void 0, void 0, function* () {
        const deletedItems = items.filter((i) => i.status === 'deleted');
        if (deletedItems.length === 0)
            return;
        const lastDeleted = deletedItems[deletedItems.length - 1];
        try {
            const { error } = yield supabaseClient
                .from(TABLE_NAME)
                .update({ status: 'process' })
                .eq('id', lastDeleted.id);
            if (error) {
                console.error('Undo error:', error);
                alert('Failed to restore item: ' + error.message);
            }
            else {
                yield updateLastModifiedTime();
                yield fetchItemsFromSupabase();
            }
        }
        catch (err) {
            console.error('Error in undoLastDelete:', err);
        }
    });
};
// ========== Часть 7 ================================
window.editItemModal = function (itemId) {
    const item = items.find((i) => i.id === itemId);
    if (!item)
        return;
    const newCode = prompt('Edit item code:', item.code);
    if (newCode === null)
        return;
    const newTitle = prompt('Edit item title:', item.title);
    if (newTitle === null)
        return;
    const trimmedCode = newCode.trim();
    const trimmedTitle = newTitle.trim();
    if (!trimmedCode || !trimmedTitle) {
        alert('Code and title cannot be empty!');
        return;
    }
    item.code = trimmedCode;
    item.title = trimmedTitle;
    item.pdfUrl = `./docs/${trimmedCode}.pdf`;
    supabaseClient
        .from(TABLE_NAME)
        .update({ code: trimmedCode, title: trimmedTitle, pdfUrl: item.pdfUrl })
        .eq('id', itemId)
        .then((_a) => __awaiter(this, [_a], void 0, function* ({ error }) {
        if (error) {
            console.error('Update error:', error);
            alert('Failed to save changes.');
        }
        else {
            yield updateLastModifiedTime();
        }
        renderDashboard();
    }));
};
// ========== Часть 8 ================================
window.shipCompletedGoods = function () {
    return __awaiter(this, void 0, void 0, function* () {
        const readyItems = items.filter((i) => i.status === 'ready');
        if (readyItems.length === 0) {
            alert('No completed goods to ship!');
            return;
        }
        const batchName = prompt('Enter shipment name or date:', `Shipment ${new Date().toLocaleDateString('en-US')}`);
        if (!batchName)
            return;
        try {
            const archivePayload = {
                batch_name: batchName.trim(),
                items_json: readyItems,
                total_items: readyItems.length
            };
            const { error: archiveError } = yield supabaseClient
                .from(ARCHIVE_TABLE_NAME)
                .insert([archivePayload]);
            if (archiveError) {
                alert('Error saving to archive: ' + archiveError.message);
                return;
            }
            for (const item of readyItems) {
                yield supabaseClient.from(TABLE_NAME).delete().eq('id', item.id);
            }
            alert('Shipment archived and cleared from screen!');
            yield updateLastModifiedTime();
            yield fetchItemsFromSupabase();
        }
        catch (err) {
            console.error('Shipment error:', err);
            alert('An error occurred while shipping.');
        }
    });
};
// ========== Часть 9 ================================
// ==========================================
// Shipment Archive: Word, PDF, Print, Clear
// ==========================================
window.openShipmentArchiveModal = function () {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        (_a = document.getElementById('archive-modal-overlay')) === null || _a === void 0 ? void 0 : _a.remove();
        const overlay = document.createElement('div');
        overlay.id = 'archive-modal-overlay';
        overlay.className = 'fixed inset-0 bg-stone-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 no-print';
        overlay.innerHTML = `
    <div class="bg-white rounded-3xl p-6 md:p-8 max-w-4xl w-full border border-stone-200 shadow-2xl space-y-4 max-h-[88vh] flex flex-col">
      <div class="flex items-center justify-between border-b border-stone-100 pb-3">
        <h3 class="text-lg font-bold text-stone-900 flex items-center space-x-2">
          <span>📁 Shipment Archive</span>
        </h3>
        <button onclick="document.getElementById('archive-modal-overlay')?.remove()" class="text-stone-400 hover:text-stone-700 text-lg font-bold px-2 py-1">✕</button>
      </div>

      <div id="archive-controls-bar" class="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-50 p-3.5 rounded-2xl border border-stone-200">
        <div class="flex items-center space-x-2">
          <label for="archive-month-filter" class="text-xs font-semibold text-stone-600 whitespace-nowrap">Month:</label>
          <select id="archive-month-filter" onchange="renderFilteredArchiveList()" class="bg-white border border-stone-300 text-stone-800 text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none focus:border-blue-500">
            <option value="all">All Months</option>
          </select>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button onclick="downloadFilteredArchiveWord()" class="bg-sky-600 hover:bg-sky-700 text-white text-xs px-3 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1" title="Download selected period as Word (.doc)">
            <span>📝 Word</span>
          </button>
          <button onclick="downloadFilteredArchivePdf()" class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1" title="Download selected period as PDF">
            <span>📄 PDF</span>
          </button>
          <button onclick="printFilteredArchive()" class="bg-stone-800 hover:bg-stone-900 text-white text-xs px-3 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1" title="Print selected period">
            <span>🖨️ Print</span>
          </button>
          <button onclick="clearAllShipmentArchive()" class="bg-rose-600 hover:bg-rose-700 text-white text-xs px-3 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1" title="Delete all archive records and start fresh">
            <span>🗑️ Clear Archive</span>
          </button>
        </div>
      </div>

      <div id="archive-list-content" class="overflow-y-auto space-y-3 flex-1 pr-1">
        <p class="text-stone-400 text-sm italic text-center py-6">Loading archive...</p>
      </div>

      <div class="flex items-center justify-end pt-2 border-t border-stone-100">
        <button onclick="document.getElementById('archive-modal-overlay')?.remove()" class="bg-stone-800 hover:bg-stone-900 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors">Close</button>
      </div>
    </div>
  `;
        document.body.appendChild(overlay);
        try {
            const { data, error } = yield supabaseClient
                .from(ARCHIVE_TABLE_NAME)
                .select('*')
                .order('shipped_at', { ascending: false });
            const contentContainer = document.getElementById('archive-list-content');
            const controlsBar = document.getElementById('archive-controls-bar');
            if (!contentContainer)
                return;
            if (error || !data || data.length === 0) {
                contentContainer.innerHTML = `<p class="text-stone-400 text-sm italic text-center py-6">Shipment archive is empty.</p>`;
                return;
            }
            cachedArchiveData = data;
            if (controlsBar) {
                controlsBar.classList.remove('hidden');
                controlsBar.classList.add('flex');
            }
            const monthSelect = document.getElementById('archive-month-filter');
            if (monthSelect) {
                const monthsMap = new Map();
                cachedArchiveData.forEach((batch) => {
                    const d = new Date(batch.shipped_at);
                    const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
                    if (!monthsMap.has(key)) {
                        monthsMap.set(key, formatArchiveMonthOptionLabel(batch.shipped_at));
                    }
                });
                let optionsHtml = `<option value="all">All Months (${cachedArchiveData.length})</option>`;
                monthsMap.forEach((label, key) => {
                    optionsHtml += `<option value="${key}">${label}</option>`;
                });
                monthSelect.innerHTML = optionsHtml;
            }
            window.renderFilteredArchiveList();
        }
        catch (err) {
            console.error('Error loading archive:', err);
            const contentContainer = document.getElementById('archive-list-content');
            if (contentContainer) {
                contentContainer.innerHTML = `<p class="text-rose-500 text-sm text-center py-6">Error loading archive data.</p>`;
            }
        }
    });
};
// ========== Часть 10 ================================
function getFilteredArchiveBatches() {
    const monthSelect = document.getElementById('archive-month-filter');
    const selectedMonth = monthSelect ? monthSelect.value : 'all';
    if (selectedMonth === 'all') {
        return cachedArchiveData;
    }
    return cachedArchiveData.filter((batch) => {
        const d = new Date(batch.shipped_at);
        const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
        return key === selectedMonth;
    });
}
window.renderFilteredArchiveList = function () {
    const contentContainer = document.getElementById('archive-list-content');
    if (!contentContainer)
        return;
    const filteredData = getFilteredArchiveBatches();
    if (filteredData.length === 0) {
        contentContainer.innerHTML = `<p class="text-stone-400 text-sm italic text-center py-6">No shipments found for the selected month.</p>`;
        return;
    }
    // ========== Часть 11 ================================
    let html = '';
    filteredData.forEach((batch) => {
        const dateFormatted = new Date(batch.shipped_at).toLocaleString('en-US');
        const cleanBatchName = formatBatchNameEn(batch.batch_name);
        const itemsList = batch.items_json || [];
        let itemsTableHtml = '';
        itemsList.forEach((it, idx) => {
            var _a, _b, _c, _d;
            const rowTotal = ((_a = it.quantity) !== null && _a !== void 0 ? _a : 1) * ((_b = it.multiplier) !== null && _b !== void 0 ? _b : 100);
            itemsTableHtml += `
        <tr class="border-b border-stone-100 text-xs">
          <td class="py-1.5 px-2 text-center font-bold text-stone-500">${idx + 1}</td>
          <td class="py-1.5 px-2 font-mono font-bold">${it.code}</td>
          <td class="py-1.5 px-2">${it.title}</td>
          <td class="py-1.5 px-2 text-right">${(_c = it.quantity) !== null && _c !== void 0 ? _c : 1} × ${(_d = it.multiplier) !== null && _d !== void 0 ? _d : 100}</td>
          <td class="py-1.5 px-2 text-right font-bold text-blue-600">${rowTotal}</td>
        </tr>
      `;
        });
        html += `
      <div class="border border-stone-200 rounded-2xl p-4 bg-stone-50/50 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200/60 pb-2">
          <div>
            <h4 class="font-bold text-stone-900 text-sm">${cleanBatchName}</h4>
            <p class="text-xs text-stone-500">Archived: ${dateFormatted} | Items: ${batch.total_items}</p>
          </div>
          <div class="flex items-center gap-2 self-start sm:self-auto">
            <button onclick="downloadSingleBatchWord(${batch.id})" class="bg-sky-600 hover:bg-sky-700 text-white text-xs px-3 py-1.5 rounded-xl font-medium transition-colors shadow-sm">📝 Word</button>
            <button onclick="downloadSingleBatchPdf(${batch.id})" class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1.5 rounded-xl font-medium transition-colors shadow-sm">📄 PDF</button>
            <button onclick="printArchiveBatch(${batch.id})" class="bg-stone-800 hover:bg-stone-900 text-white text-xs px-3 py-1.5 rounded-xl font-medium transition-colors shadow-sm">🖨️ Print</button>
          </div>
        </div>
        <table class="w-full text-left bg-white rounded-xl overflow-hidden border border-stone-200">
          <thead class="bg-stone-100 text-[11px] text-stone-600 uppercase">
            <tr>
              <th class="py-1.5 px-2 text-center w-8">#</th>
              <th class="py-1.5 px-2 w-24">Code</th>
              <th class="py-1.5 px-2">Product Title</th>
              <th class="py-1.5 px-2 text-right w-24">Calculation</th>
              <th class="py-1.5 px-2 text-right w-20">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsTableHtml}
          </tbody>
        </table>
      </div>
    `;
    });
    contentContainer.innerHTML = html;
};
// ========== Часть 12 ================================
function buildArchiveReportHtml(batches, reportTitle) {
    let sectionsHtml = '';
    batches.forEach((batch) => {
        const dateFormatted = new Date(batch.shipped_at).toLocaleString('en-US');
        const cleanBatchName = formatBatchNameEn(batch.batch_name);
        let tableRowsHtml = '';
        let batchGrandTotal = 0;
        (batch.items_json || []).forEach((it, index) => {
            var _a, _b;
            const qty = (_a = it.quantity) !== null && _a !== void 0 ? _a : 1;
            const mult = (_b = it.multiplier) !== null && _b !== void 0 ? _b : 100;
            const total = qty * mult;
            batchGrandTotal += total;
            tableRowsHtml += `
        <tr>
          <td width="38" style="width: 38px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: center; white-space: nowrap; color: #475569;">${index + 1}</td>
          <td width="92" style="width: 92px; border: 1px solid #cbd5e1; padding: 6px 8px; font-family: Consolas, 'Courier New', monospace; font-weight: bold; white-space: nowrap; color: #0f172a;">${it.code}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 10px; color: #1e293b; word-break: break-word;">${it.title}</td>
          <td width="56" style="width: 56px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; white-space: nowrap; color: #1e293b;">${qty}</td>
          <td width="64" style="width: 64px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; white-space: nowrap; color: #1e293b;">${mult}</td>
          <td width="82" style="width: 82px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; font-weight: bold; white-space: nowrap; color: #0f172a;">${total}</td>
        </tr>
      `;
        });
        sectionsHtml += `
      <div style="margin-bottom: 24px; page-break-inside: avoid;">
        <div style="font-size: 15px; font-weight: bold; color: #0f172a; margin-bottom: 3px;">${cleanBatchName}</div>
        <div style="font-size: 11px; color: #475563; margin-bottom: 8px;">
          Archived: ${dateFormatted}  |  Items: ${batch.total_items}  |  Total units: <strong>${batchGrandTotal}</strong>
        </div>
        <table width="100%" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; table-layout: fixed; font-family: Calibri, Arial, sans-serif; font-size: 12px;">
          <thead>
            <tr style="background-color: #f1f5f9;">
              <th width="38" style="width: 38px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: center; white-space: nowrap; color: #334155;">#</th>
              <th width="92" style="width: 92px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: left; white-space: nowrap; color: #334155;">Code</th>
              <th style="border: 1px solid #cbd5e1; padding: 7px 10px; text-align: left; color: #334155;">Product Title</th>
              <th width="56" style="width: 56px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: right; white-space: nowrap; color: #334155;">Qty</th>
              <th width="64" style="width: 64px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: right; white-space: nowrap; color: #334155;">Mult.</th>
              <th width="82" style="width: 82px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: right; white-space: nowrap; color: #334155;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${tableRowsHtml}
          </tbody>
        </table>
      </div>
    `;
    });
    return `
    <div style="font-family: Calibri, Arial, sans-serif; color: #0f172a;">
      <h2 style="margin: 0 0 14px 0; font-size: 18px; color: #0f172a; border-bottom: 2px solid #cbd5e1; padding-bottom: 6px;">${reportTitle}</h2>
      ${sectionsHtml}
    </div>
  `;
}
// ========== Часть 12/1 ================================
function buildDashboardSectionReportHtml(sectionKey) {
    const sectionTitle = sectionKey === 'ready' ? 'Completed Goods' : 'In Progress';
    const sectionItems = items
        .filter((item) => item.status === sectionKey)
        .sort((a, b) => { var _a, _b; return ((_a = a.sort_order) !== null && _a !== void 0 ? _a : 0) - ((_b = b.sort_order) !== null && _b !== void 0 ? _b : 0); });
    let grandTotal = 0;
    let rowsHtml = '';
    sectionItems.forEach((item, index) => {
        var _a, _b;
        const qty = (_a = item.quantity) !== null && _a !== void 0 ? _a : 1;
        const mult = (_b = item.multiplier) !== null && _b !== void 0 ? _b : 100;
        const total = qty * mult;
        grandTotal += total;
        const noteText = item.note && item.note.trim() ? ` — <em>Note: ${item.note.trim()}</em>` : '';
        rowsHtml += `
      <tr>
        <td width="38" style="width: 38px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: center; white-space: nowrap; color: #475569;">${index + 1}</td>
        <td width="96" style="width: 96px; border: 1px solid #cbd5e1; padding: 6px 8px; font-family: Consolas, 'Courier New', monospace; font-weight: bold; white-space: nowrap; color: #0f172a;">${item.code}</td>
        <td style="border: 1px solid #cbd5e1; padding: 6px 10px; color: #1e293b; word-break: break-word;">${item.title}${noteText}</td>
        <td width="56" style="width: 56px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; white-space: nowrap; color: #1e293b;">${qty}</td>
        <td width="64" style="width: 64px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; white-space: nowrap; color: #1e293b;">${mult}</td>
        <td width="82" style="width: 82px; border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; font-weight: bold; white-space: nowrap; color: #0f172a;">${total}</td>
      </tr>
    `;
    });
    const dateLabel = new Date().toLocaleString('en-US');
    return `
    <div style="font-family: Calibri, Arial, sans-serif; color: #0f172a;">
      <h2 style="margin: 0 0 4px 0; font-size: 18px; color: #0f172a;">ERP Dashboard — ${sectionTitle}</h2>
      <div style="font-size: 11px; color: #475563; margin-bottom: 12px; border-bottom: 2px solid #cbd5e1; padding-bottom: 6px;">
        Generated: ${dateLabel} &nbsp;|&nbsp; Items: ${sectionItems.length} &nbsp;|&nbsp; Total units: <strong>${grandTotal}</strong>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; table-layout: fixed; font-family: Calibri, Arial, sans-serif; font-size: 12px;">
        <thead>
          <tr style="background-color: #f1f5f9;">
            <th width="38" style="width: 38px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: center; white-space: nowrap; color: #334155;">#</th>
            <th width="96" style="width: 96px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: left; white-space: nowrap; color: #334155;">Code</th>
            <th style="border: 1px solid #cbd5e1; padding: 7px 10px; text-align: left; color: #334155;">Product Title</th>
            <th width="56" style="width: 56px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: right; white-space: nowrap; color: #334155;">Qty</th>
            <th width="64" style="width: 64px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: right; white-space: nowrap; color: #334155;">Mult.</th>
            <th width="82" style="width: 82px; border: 1px solid #cbd5e1; padding: 7px 8px; text-align: right; white-space: nowrap; color: #334155;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml || `<tr><td colspan="6" style="border: 1px solid #cbd5e1; padding: 10px; text-align: center; color: #64748b;">No items in this section.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}
// ========== Часть 13 ================================
function exportHtmlToWordFile(htmlContent, fileName) {
    const fullDoc = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8">
      <title>${fileName}</title>
      <style>
        @page {
          size: A4 portrait;
          margin: 14mm;
        }
        body {
          font-family: Calibri, Arial, sans-serif;
          color: #0f172a;
          font-size: 12px;
        }
        table {
          border-collapse: collapse;
          width: 100%;
          table-layout: fixed;
        }
        th, td {
          mso-line-height-rule: exactly;
        }
      </style>
    </head>
    <body>${htmlContent}</body>
    </html>
  `;
    const blob = new Blob(['\ufeff', fullDoc], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
// ========== Часть 14 ================================
function exportBatchesToPdfFile(batches, reportTitle, fileName) {
    var _a;
    const jsPdfLib = (_a = window.jspdf) === null || _a === void 0 ? void 0 : _a.jsPDF;
    if (!jsPdfLib) {
        alert('PDF library is not loaded.');
        return;
    }
    const doc = new jsPdfLib({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    let currentY = 16;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42);
    doc.text(reportTitle, 14, currentY);
    currentY += 4;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.6);
    doc.line(14, currentY, pageWidth - 14, currentY);
    currentY += 8;
    batches.forEach((batch) => {
        var _a;
        var _b;
        if (currentY > 255) {
            doc.addPage();
            currentY = 16;
        }
        const dateFormatted = new Date(batch.shipped_at).toLocaleString('en-US');
        const cleanBatchName = formatBatchNameEn(batch.batch_name);
        let batchGrandTotal = 0;
        const tableBody = (batch.items_json || []).map((it, index) => {
            var _a, _b;
            const qty = (_a = it.quantity) !== null && _a !== void 0 ? _a : 1;
            const mult = (_b = it.multiplier) !== null && _b !== void 0 ? _b : 100;
            const total = qty * mult;
            batchGrandTotal += total;
            return [
                String(index + 1),
                String(it.code),
                String(it.title),
                String(qty),
                String(mult),
                String(total)
            ];
        });
        // ========== Часть 15 ================================
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(15, 23, 42);
        doc.text(cleanBatchName, 14, currentY);
        currentY += 5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        doc.text(`Archived: ${dateFormatted}   |   Items: ${batch.total_items}   |   Total units: ${batchGrandTotal}`, 14, currentY);
        currentY += 3;
        doc.autoTable({
            startY: currentY,
            head: [['#', 'Code', 'Product Title', 'Qty', 'Mult.', 'Total']],
            body: tableBody,
            theme: 'grid',
            margin: { left: 14, right: 14 },
            styles: {
                font: 'helvetica',
                fontSize: 9,
                cellPadding: 2.2,
                textColor: [30, 41, 59],
                lineColor: [203, 213, 225],
                lineWidth: 0.2,
                overflow: 'linebreak'
            },
            headStyles: {
                fillColor: [241, 245, 249],
                textColor: [51, 65, 85],
                fontStyle: 'bold',
                lineColor: [203, 213, 225],
                lineWidth: 0.25
            },
            columnStyles: {
                0: { cellWidth: 10, halign: 'center' },
                1: { cellWidth: 26, font: 'courier', fontStyle: 'bold' },
                2: { cellWidth: 'auto' },
                3: { cellWidth: 15, halign: 'right' },
                4: { cellWidth: 17, halign: 'right' },
                5: { cellWidth: 22, halign: 'right', fontStyle: 'bold' }
            }
        });
        currentY = ((_b = (_a = doc.lastAutoTable) === null || _a === void 0 ? void 0 : _a.finalY) !== null && _b !== void 0 ? _b : currentY + 10) + 10;
    });
    doc.save(`${fileName}.pdf`);
}
function triggerPrintHtml(htmlContent) {
    let printArea = document.getElementById('custom-print-area');
    if (!printArea) {
        printArea = document.createElement('div');
        printArea.id = 'custom-print-area';
        document.body.appendChild(printArea);
    }
    printArea.innerHTML = htmlContent;
    window.print();
}
window.downloadFilteredArchiveWord = function () {
    const batches = getFilteredArchiveBatches();
    if (!batches.length) {
        alert('No archive records to download.');
        return;
    }
    const monthSelect = document.getElementById('archive-month-filter');
    const periodLabel = monthSelect ? monthSelect.options[monthSelect.selectedIndex].text : 'All Months';
    const reportHtml = buildArchiveReportHtml(batches, `Shipment Archive — ${periodLabel}`);
    const safeFileName = `Shipment_Archive_${periodLabel.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
    exportHtmlToWordFile(reportHtml, safeFileName);
};
// ========== Часть 16 ================================
window.downloadFilteredArchivePdf = function () {
    const batches = getFilteredArchiveBatches();
    if (!batches.length) {
        alert('No archive records to download.');
        return;
    }
    const monthSelect = document.getElementById('archive-month-filter');
    const periodLabel = monthSelect ? monthSelect.options[monthSelect.selectedIndex].text : 'All Months';
    const safeFileName = `Shipment_Archive_${periodLabel.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
    exportBatchesToPdfFile(batches, `Shipment Archive — ${periodLabel}`, safeFileName);
};
window.printFilteredArchive = function () {
    const batches = getFilteredArchiveBatches();
    if (!batches.length) {
        alert('No archive records to print.');
        return;
    }
    const monthSelect = document.getElementById('archive-month-filter');
    const periodLabel = monthSelect ? monthSelect.options[monthSelect.selectedIndex].text : 'All Months';
    triggerPrintHtml(buildArchiveReportHtml(batches, `Shipment Archive — ${periodLabel}`));
};
window.downloadSingleBatchWord = function (batchId) {
    const batch = cachedArchiveData.find((b) => b.id === batchId);
    if (!batch)
        return;
    const cleanName = formatBatchNameEn(batch.batch_name);
    const reportHtml = buildArchiveReportHtml([batch], `Shipment Report: ${cleanName}`);
    const safeFileName = `Shipment_${cleanName.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
    exportHtmlToWordFile(reportHtml, safeFileName);
};
window.downloadSingleBatchPdf = function (batchId) {
    const batch = cachedArchiveData.find((b) => b.id === batchId);
    if (!batch)
        return;
    const cleanName = formatBatchNameEn(batch.batch_name);
    const safeFileName = `Shipment_${cleanName.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
    exportBatchesToPdfFile([batch], `Shipment Report: ${cleanName}`, safeFileName);
};
window.printArchiveBatch = function (batchId) {
    const batch = cachedArchiveData.find((b) => b.id === batchId);
    if (!batch)
        return;
    const cleanName = formatBatchNameEn(batch.batch_name);
    triggerPrintHtml(buildArchiveReportHtml([batch], `Shipment Report: ${cleanName}`));
};
window.clearAllShipmentArchive = function () {
    return __awaiter(this, void 0, void 0, function* () {
        if (!cachedArchiveData.length)
            return;
        if (!confirm('Are you sure you want to delete ALL records from the shipment archive? This cannot be undone.')) {
            return;
        }
        if (!confirm('Really clear the entire archive and start fresh? Downloading a Word or PDF backup first is recommended.')) {
            return;
        }
        try {
            const { error } = yield supabaseClient
                .from(ARCHIVE_TABLE_NAME)
                .delete()
                .not('id', 'is', null);
            if (error) {
                alert('Error clearing archive: ' + error.message);
                return;
            }
            cachedArchiveData = [];
            const controlsBar = document.getElementById('archive-controls-bar');
            if (controlsBar) {
                controlsBar.classList.add('hidden');
                controlsBar.classList.remove('flex');
            }
            const contentContainer = document.getElementById('archive-list-content');
            if (contentContainer) {
                contentContainer.innerHTML = `<p class="text-stone-400 text-sm italic text-center py-6">Archive cleared. Ready for a fresh start.</p>`;
            }
            alert('Shipment archive cleared!');
        }
        catch (err) {
            console.error('Error clearing archive:', err);
            alert('An error occurred while clearing the archive.');
        }
    });
};
// ========== Часть 17 ================================
// ==========================================
// Notes
// ==========================================
window.openNoteModal = function (itemId) {
    var _a;
    var _b;
    const item = items.find((i) => i.id === itemId);
    if (!item)
        return;
    (_a = document.getElementById('note-modal-overlay')) === null || _a === void 0 ? void 0 : _a.remove();
    const overlay = document.createElement('div');
    overlay.id = 'note-modal-overlay';
    overlay.className = 'fixed inset-0 bg-stone-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4';
    overlay.innerHTML = `
    <div class="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full border border-red-200 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-stone-100 pb-3">
        <h3 class="text-base font-bold text-stone-900 flex items-center space-x-2">
          <span class="w-3 h-3 rounded-full bg-rose-600 inline-block"></span>
          <span>Note for item: <span class="text-rose-600 font-mono">${item.code}</span></span>
        </h3>
        <button onclick="document.getElementById('note-modal-overlay')?.remove()" class="text-stone-400 hover:text-stone-700 text-lg font-bold px-2 py-1">✕</button>
      </div>

      <div>
        <p class="text-xs text-stone-500 mb-2 font-medium">${item.title}</p>
        <textarea id="modal-note-text" rows="4" class="w-full bg-rose-50/40 border border-red-300 rounded-2xl p-3 text-sm text-stone-800 focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600 font-sans" placeholder="Enter note text...">${(_b = item.note) !== null && _b !== void 0 ? _b : ''}</textarea>
      </div>

      <div class="flex items-center justify-end space-x-3 pt-2">
        <button onclick="document.getElementById('note-modal-overlay')?.remove()" class="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors">Cancel</button>
        <button onclick="saveNoteFromModal(${item.id})" class="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm shadow-rose-600/30">Save Note</button>
      </div>
    </div>
  `;
    document.body.appendChild(overlay);
    const textarea = document.getElementById('modal-note-text');
    textarea === null || textarea === void 0 ? void 0 : textarea.focus();
};
window.saveNoteFromModal = function (itemId) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const textarea = document.getElementById('modal-note-text');
        if (!textarea)
            return;
        const val = textarea.value.trim();
        const targetItem = items.find((i) => i.id === itemId);
        if (targetItem) {
            targetItem.note = val;
        }
        try {
            yield supabaseClient.from(TABLE_NAME).update({ note: val }).eq('id', itemId);
            yield updateLastModifiedTime();
            (_a = document.getElementById('note-modal-overlay')) === null || _a === void 0 ? void 0 : _a.remove();
            renderDashboard();
        }
        catch (err) {
            console.error('Error updating note in Supabase:', err);
            alert('Failed to save note.');
        }
    });
};
// ========== Часть 18 ================================
// ==========================================
// Dashboard Render
// ==========================================
function renderDashboard() {
    if (!dashboardContainer)
        return;
    dashboardContainer.innerHTML = '';
    const addFormContainer = document.createElement('div');
    addFormContainer.id = 'add-item-form-container';
    addFormContainer.className = 'bg-white rounded-2xl p-6 mb-8 border border-stone-200 shadow-md';
    addFormContainer.innerHTML = `
    <h3 class="text-lg font-bold text-stone-900 mb-4 flex items-center space-x-2">
      <span>➕ Add Item to Work</span>
    </h3>
    <form id="add-item-form" class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
      <div class="md:col-span-4">
        <label class="block text-xs font-semibold text-stone-600 mb-1">Code</label>
        <input type="text" id="product-code" list="code-list" placeholder="Enter code..." class="w-full bg-stone-50 border border-stone-300 text-stone-800 text-sm rounded-xl p-2.5 focus:outline-none focus:border-blue-500" required />
        <datalist id="code-list">
          ${catalogDatabase.map((item) => `<option value="${item.code}">${item.title}</option>`).join('')}
        </datalist>
      </div>
      <div class="md:col-span-6">
        <label class="block text-xs font-semibold text-stone-600 mb-1">Title (or select from database)</label>
        <input type="text" id="product-title" list="title-list" placeholder="Product title..." class="w-full bg-stone-50 border border-stone-300 text-stone-800 text-sm rounded-xl p-2.5 focus:outline-none focus:border-blue-500" required />
        <datalist id="title-list">
          ${catalogDatabase.map((item) => `<option value="${item.title}">${item.code}</option>`).join('')}
        </datalist>
      </div>
      <div class="md:col-span-2">
        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs py-2.5 px-3 rounded-xl transition-colors shadow-sm whitespace-nowrap">Add Item</button>
      </div>
    </form>
  `;
    dashboardContainer.appendChild(addFormContainer);
    const codeInput = document.getElementById('product-code');
    const titleInput = document.getElementById('product-title');
    if (codeInput && titleInput) {
        codeInput.addEventListener('input', () => {
            const found = catalogDatabase.find((i) => i.code === codeInput.value.trim());
            if (found)
                titleInput.value = found.title;
        });
        titleInput.addEventListener('input', () => {
            const found = catalogDatabase.find((i) => i.title === titleInput.value.trim());
            if (found)
                codeInput.value = found.code;
        });
    }
    const addItemForm = document.getElementById('add-item-form');
    if (addItemForm) {
        addItemForm.addEventListener('submit', (e) => __awaiter(this, void 0, void 0, function* () {
            var _a;
            e.preventDefault();
            if (!codeInput || !titleInput)
                return;
            const code = codeInput.value.trim();
            const title = titleInput.value.trim();
            if (!code || !title)
                return;
            const catalogMatch = catalogDatabase.find((i) => i.code === code);
            const resolvedPdfUrl = catalogMatch ? catalogMatch.pdfUrl : `./docs/${code}.pdf`;
            const autoMultiplier = (_a = catalogMatch === null || catalogMatch === void 0 ? void 0 : catalogMatch.defaultMultiplier) !== null && _a !== void 0 ? _a : 100;
            const processItems = items.filter((i) => i.status === 'process');
            const maxSortOrder = processItems.length > 0
                ? Math.max(...processItems.map((i) => { var _a; return (_a = i.sort_order) !== null && _a !== void 0 ? _a : 0; }))
                : -1;
            const newItem = {
                id: Date.now(),
                code,
                title,
                status: 'process',
                pdfUrl: resolvedPdfUrl,
                quantity: 1,
                multiplier: autoMultiplier,
                note: '',
                sort_order: maxSortOrder + 1
            };
            const { error } = yield supabaseClient.from(TABLE_NAME).insert([newItem]);
            if (error) {
                console.error('Error inserting item:', error.message);
                alert('Error saving to Supabase: ' + error.message);
            }
            else {
                codeInput.value = '';
                titleInput.value = '';
                yield updateLastModifiedTime();
                yield fetchItemsFromSupabase();
            }
        }));
    }
    const targetSections = [
        {
            key: 'ready',
            title: '✅ Completed Goods',
            bgClass: 'bg-emerald-50 border-emerald-300 shadow-xl shadow-stone-200/50',
            badgeClass: 'bg-emerald-100 text-emerald-800 border border-emerald-300'
        },
        {
            key: 'process',
            title: '🛠️ In Progress',
            bgClass: 'bg-blue-50 border-blue-300 shadow-xl shadow-stone-200/50',
            badgeClass: 'bg-blue-100 text-blue-800 border border-blue-300'
        }
    ];
    const hasDeletedItems = items.filter((i) => i.status === 'deleted').length > 0;
    targetSections.forEach((section) => {
        const groupItems = items
            .filter((item) => item.status === section.key)
            .sort((a, b) => { var _a, _b; return ((_a = a.sort_order) !== null && _a !== void 0 ? _a : 0) - ((_b = b.sort_order) !== null && _b !== void 0 ? _b : 0); });
        const count = groupItems.length;
        const sectionDiv = document.createElement('div');
        sectionDiv.id = `${section.key}-section`;
        sectionDiv.className = `rounded-3xl p-4 md:p-8 border mb-8 ${section.bgClass}`;
        const undoButtonHtml = hasDeletedItems
            ? `<button onclick="undoLastDelete()" class="bg-amber-600 hover:bg-amber-700 text-white text-xs px-3.5 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1" title="Undo last delete"><span>↩️ Undo</span></button>`
            : '';
        const specialActionButtons = section.key === 'ready' && count > 0
            ? `<button onclick="shipCompletedGoods()" class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs px-3.5 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1" title="Archive completed shipment and clear screen"><span>📦 Ship Goods</span></button>`
            : '';
        const archiveHistoryBtn = `<button onclick="openShipmentArchiveModal()" class="bg-stone-700 hover:bg-stone-800 text-white text-xs px-3.5 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1" title="Open shipment archive"><span>📁 Shipment Archive</span></button>`;
        const actionButtonsHtml = `
      <div class="flex flex-wrap items-center gap-2 no-print">
        ${archiveHistoryBtn}
        ${undoButtonHtml}
        ${specialActionButtons}
        <button id="print-${section.key}-table" class="bg-stone-800 hover:bg-stone-900 text-white text-xs px-3.5 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1"><span>🖨️ Print</span></button>
        <button id="copy-${section.key}-table" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3.5 py-2 rounded-xl font-medium transition-colors shadow-sm flex items-center space-x-1"><span>📋 To Word</span></button>
      </div>
    `;
        let tableContent = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div class="flex items-center space-x-3">
          <h2 class="text-lg md:text-xl font-bold text-stone-900">${section.title}</h2>
          <span class="text-xs px-3 py-1 rounded-full font-semibold ${section.badgeClass}">${count} items</span>
        </div>
        ${actionButtonsHtml}
      </div>
    `;
        if (count === 0) {
            tableContent += `<p class="text-stone-400 text-sm italic py-2">No items in this category.</p>`;
        }
        else {
            tableContent += `<div class="space-y-3 task-list-container" data-section="${section.key}">`;
            groupItems.forEach((item, index) => {
                var _a, _b;
                const actionButton = section.key === 'process'
                    ? `<button onclick="markAsReady(${item.id})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-xs font-semibold transition-colors shadow-sm shrink-0">✅ Done</button>`
                    : '';
                const upperText = `${item.title} ${item.code}`.toUpperCase();
                let borderAccentClass = 'border-l-stone-300';
                if (upperText.includes('END PAPER')) {
                    borderAccentClass = 'border-l-sky-500 hover:bg-sky-50/50';
                }
                else if (upperText.includes('BXT')) {
                    borderAccentClass = 'border-l-red-500 hover:bg-red-50/50';
                }
                else if (upperText.includes('FM')) {
                    borderAccentClass = 'border-l-emerald-500 hover:bg-emerald-50/50';
                }
                else if (upperText.includes('INKJET') || upperText.includes('LAZER') || upperText.includes('LASER')) {
                    borderAccentClass = 'border-l-purple-500 hover:bg-purple-50/50';
                }
                // ========== Часть 19 ================================
                const currentQty = (_a = item.quantity) !== null && _a !== void 0 ? _a : 1;
                const currentMultiplier = (_b = item.multiplier) !== null && _b !== void 0 ? _b : 100;
                const rowTotal = currentQty * currentMultiplier;
                const hasNote = Boolean(item.note && item.note.trim().length > 0);
                const catalogEntry = catalogDatabase.find((c) => c.code === item.code);
                let secondFileHtml = '';
                if (catalogEntry === null || catalogEntry === void 0 ? void 0 : catalogEntry.pdfUrl2) {
                    const isWord = /\.(doc|docx)$/i.test(catalogEntry.pdfUrl2);
                    const labelText = isWord ? 'Word' : 'Label';
                    const icon = isWord ? '📝' : '📄';
                    const colorClasses = isWord
                        ? 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-700'
                        : 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-600';
                    secondFileHtml = `
            <a href="${catalogEntry.pdfUrl2}" target="_blank" title="Open Document" class="group flex items-center space-x-1 px-2.5 py-1.5 rounded-xl border transition-colors shrink-0 ${colorClasses}">
              <span class="font-mono font-bold text-xs">${labelText}</span>
              <span class="text-xs">${icon}</span>
            </a>
          `;
                }
                const noteBtnClass = hasNote
                    ? 'bg-rose-600 text-white border-rose-600 hover:bg-rose-700 shadow-sm'
                    : 'bg-stone-50 text-stone-400 hover:text-rose-600 border-stone-200 hover:bg-rose-50';
                const noteButtonHtml = section.key === 'process'
                    ? `<button onclick="openNoteModal(${item.id})" class="p-2 rounded-xl border text-xs transition-colors shrink-0 ${noteBtnClass}" title="${hasNote ? 'Edit note: ' + item.note : 'Add note'}">💬</button>`
                    : '';
                tableContent += `
          <div data-id="${item.id}" class="draggable-row flex flex-col xl:flex-row items-start xl:items-center justify-between p-4 bg-white rounded-2xl border border-stone-200/80 border-l-4 ${borderAccentClass} shadow-sm transition-all hover:shadow-md gap-4">
            <div class="flex items-center space-x-3 w-full xl:w-auto overflow-hidden">
              <div class="flex flex-col space-y-0.5 no-print">
                <button onclick="moveItemUp(${item.id})" class="text-stone-400 hover:text-stone-700 text-xs px-1" title="Move Up">▲</button>
                <button onclick="moveItemDown(${item.id})" class="text-stone-400 hover:text-stone-700 text-xs px-1" title="Move Down">▼</button>
              </div>

              <span class="text-stone-600 font-bold text-xs w-7 h-7 flex items-center justify-center bg-stone-100 border border-stone-200 rounded-lg shrink-0">${index + 1}</span>

              <a href="${item.pdfUrl}" target="_blank" title="Open PDF" class="group flex items-center space-x-1.5 bg-stone-50 hover:bg-blue-50 px-3 py-1.5 rounded-xl border border-stone-200 transition-colors shrink-0">
                <span class="font-mono font-bold text-blue-600 text-sm">${item.code}</span>
                <span class="text-xs text-stone-400 group-hover:text-blue-600">📄</span>
              </a>
              ${secondFileHtml}

              <div class="font-medium text-stone-800 text-sm md:text-base leading-snug truncate xl:truncate-none">
                ${formatTitle(item.title)}
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between xl:justify-end gap-3 w-full xl:w-auto pt-3 xl:pt-0 border-t xl:border-t-0 border-stone-100 shrink-0">
              ${noteButtonHtml}

              <div class="flex items-center space-x-1.5 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200">
                <input type="number" min="1" value="${currentQty}" data-id="${item.id}" data-field="quantity" class="item-calc-input w-12 text-center bg-white border border-stone-300 rounded-lg text-xs py-1 focus:outline-none focus:border-blue-500 font-mono font-bold" />
                <span class="text-xs font-semibold text-stone-500">×</span>
                <input type="number" value="${currentMultiplier}" data-id="${item.id}" data-field="multiplier" class="item-calc-input w-16 text-center bg-white border border-stone-300 rounded-lg text-xs py-1 focus:outline-none focus:border-blue-500 font-mono font-bold" />
                <span class="text-xs font-semibold text-stone-600">= <span class="text-blue-600 font-bold">${rowTotal}</span></span>
              </div>

              <div class="flex items-center space-x-2 no-print">
                ${actionButton}
                <button onclick="editItemModal(${item.id})" class="bg-stone-50 hover:bg-amber-50 text-stone-400 hover:text-amber-600 border border-stone-200 p-2 rounded-xl text-xs transition-colors shadow-xs" title="Edit item">✏️</button>
                <button class="delete-btn bg-stone-50 hover:bg-rose-50 text-stone-400 hover:text-rose-600 border border-stone-200 p-2 rounded-xl text-xs transition-colors shadow-xs" data-id="${item.id}" title="Delete item">🗑️</button>
              </div>
            </div>
          </div>
        `;
            });
            tableContent += `</div>`;
        }
        sectionDiv.innerHTML = tableContent;
        dashboardContainer.appendChild(sectionDiv);
    });
    // ========== Часть 20 ================================
    document.querySelectorAll('.item-calc-input').forEach((input) => {
        input.addEventListener('change', (e) => __awaiter(this, void 0, void 0, function* () {
            const target = e.target;
            const id = Number(target.getAttribute('data-id'));
            const field = target.getAttribute('data-field');
            const val = Number(target.value) || 0;
            const targetItem = items.find((i) => i.id === id);
            if (targetItem && field) {
                targetItem[field] = val;
            }
            try {
                if (field) {
                    yield supabaseClient.from(TABLE_NAME).update({ [field]: val }).eq('id', id);
                    yield updateLastModifiedTime();
                }
            }
            catch (err) {
                console.error('Error updating in Supabase:', err);
            }
            renderDashboard();
        }));
    });
    document.querySelectorAll('.delete-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => __awaiter(this, void 0, void 0, function* () {
            const target = e.currentTarget;
            const id = Number(target.getAttribute('data-id'));
            if (!id)
                return;
            const item = items.find((i) => i.id === id);
            if (!item)
                return;
            if (!confirm(`Delete "${item.title}"? (You can restore it using Undo)`)) {
                return;
            }
            ['ready', 'process'].forEach((sectionKey) => {
                const printBtn = document.getElementById(`print-${sectionKey}-table`);
                const wordBtn = document.getElementById(`copy-${sectionKey}-table`);
                printBtn === null || printBtn === void 0 ? void 0 : printBtn.addEventListener('click', () => {
                    const html = buildDashboardSectionReportHtml(sectionKey);
                    triggerPrintHtml(html);
                });
                wordBtn === null || wordBtn === void 0 ? void 0 : wordBtn.addEventListener('click', () => {
                    const hasItems = items.some((i) => i.status === sectionKey);
                    if (!hasItems) {
                        alert('No items to export.');
                        return;
                    }
                    const html = buildDashboardSectionReportHtml(sectionKey);
                    const stamp = new Date().toISOString().slice(0, 10);
                    exportHtmlToWordFile(html, `Dashboard_${sectionKey}_${stamp}`);
                });
            });
            try {
                const { error } = yield supabaseClient
                    .from(TABLE_NAME)
                    .update({ status: 'deleted' })
                    .eq('id', id);
                if (error) {
                    console.error('Delete error:', error);
                    alert('Failed to delete item: ' + error.message);
                }
                else {
                    item.status = 'deleted';
                    yield updateLastModifiedTime();
                    renderDashboard();
                }
            }
            catch (err) {
                console.error('Delete exception:', err);
            }
        }));
    });
}
// ========== Часть 21 ================================
window.printDashboardSection = function (sectionKey) {
    try {
        const html = buildDashboardSectionReportHtml(sectionKey);
        if (!html || !html.trim()) {
            window.print();
            return;
        }
        triggerPrintHtml(html);
    }
    catch (err) {
        console.error('Dashboard print error:', err);
        window.print();
    }
};
window.exportDashboardSectionWord = function (sectionKey) {
    const hasItems = items.some((i) => i.status === sectionKey);
    if (!hasItems) {
        alert('No items to export.');
        return;
    }
    try {
        const html = buildDashboardSectionReportHtml(sectionKey);
        const stamp = new Date().toISOString().slice(0, 10);
        exportHtmlToWordFile(html, `Dashboard_${sectionKey}_${stamp}`);
    }
    catch (err) {
        console.error('Dashboard Word export error:', err);
        alert('Ошибка экспорта в Word: ' + (err instanceof Error ? err.message : String(err)));
    }
};
window.moveItemUp = function (itemId) {
    return __awaiter(this, void 0, void 0, function* () {
        const item = items.find((i) => i.id === itemId);
        if (!item)
            return;
        const sectionItems = items
            .filter((i) => i.status === item.status)
            .sort((a, b) => { var _a, _b; return ((_a = a.sort_order) !== null && _a !== void 0 ? _a : 0) - ((_b = b.sort_order) !== null && _b !== void 0 ? _b : 0); });
        const index = sectionItems.findIndex((i) => i.id === itemId);
        if (index <= 0)
            return;
        sectionItems.splice(index, 1);
        sectionItems.splice(index - 1, 0, item);
        sectionItems.forEach((it, idx) => {
            it.sort_order = idx;
        });
        items = [...items.filter((i) => i.status !== item.status), ...sectionItems];
        yield saveOrderAndRefresh();
    });
};
window.moveItemDown = function (itemId) {
    return __awaiter(this, void 0, void 0, function* () {
        const item = items.find((i) => i.id === itemId);
        if (!item)
            return;
        const sectionItems = items
            .filter((i) => i.status === item.status)
            .sort((a, b) => { var _a, _b; return ((_a = a.sort_order) !== null && _a !== void 0 ? _a : 0) - ((_b = b.sort_order) !== null && _b !== void 0 ? _b : 0); });
        const index = sectionItems.findIndex((i) => i.id === itemId);
        if (index === -1 || index >= sectionItems.length - 1)
            return;
        sectionItems.splice(index, 1);
        sectionItems.splice(index + 1, 0, item);
        sectionItems.forEach((it, idx) => {
            it.sort_order = idx;
        });
        items = [...items.filter((i) => i.status !== item.status), ...sectionItems];
        yield saveOrderAndRefresh();
    });
};
function saveOrderAndRefresh() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            for (const item of items) {
                yield supabaseClient
                    .from(TABLE_NAME)
                    .update({ sort_order: item.sort_order })
                    .eq('id', item.id);
            }
            yield updateLastModifiedTime();
        }
        catch (err) {
            console.warn('Error saving sort order:', err);
        }
        renderDashboard();
    });
}
function handleRefreshClick() {
    return __awaiter(this, void 0, void 0, function* () {
        if (refreshButton) {
            refreshButton.disabled = true;
            refreshButton.style.opacity = '0.6';
        }
        try {
            yield fetchItemsFromSupabase();
        }
        finally {
            if (refreshButton) {
                refreshButton.disabled = false;
                refreshButton.style.opacity = '1';
            }
        }
    });
}
refreshButton === null || refreshButton === void 0 ? void 0 : refreshButton.addEventListener('click', handleRefreshClick);
document.addEventListener('click', (event) => {
    const target = event.target;
    if (!target)
        return;
    const printBtn = target.closest('#print-ready-table, #print-process-table');
    if (printBtn) {
        event.preventDefault();
        const sectionKey = printBtn.id.includes('ready') ? 'ready' : 'process';
        window.printDashboardSection(sectionKey);
        return;
    }
    const wordBtn = target.closest('#copy-ready-table, #copy-process-table');
    if (wordBtn) {
        event.preventDefault();
        const sectionKey = wordBtn.id.includes('ready') ? 'ready' : 'process';
        window.exportDashboardSectionWord(sectionKey);
    }
});
renderHeaderDate();
fetchItemsFromSupabase();
