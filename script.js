const STORAGE_KEY = 'kokushi_121_schedule_v2';
const EXAM_DATE_STR = '2027-02-06';

const PHASE_META = {
  tier1: { title: '【最優先】小児科・公衆衛生・代謝内分泌', short: '最優先' },
  tier2: { title: '【重点】感染症・消化管・神経・腎臓・呼吸器・泌尿器', short: '重点' },
  tier3: { title: '【標準】産婦人科・血液・皮膚科・循環器・肝胆膵', short: '標準' },
  tier4: { title: '【軽め】救急・眼科・精神・耳鼻・整形・免疫', short: '軽め' },
  final: { title: '【直前期】総仕上げ・調整期間', short: '直前総仕上げ' }
};

const BASE_TASKS = [
  // Phase 1: 内科・外科 (24日間)
  { id: 1, phase: 'phase1', date: '2026-12-08', type: 'watch', title: 'A 消化管', detail: '全4動画 / 01:40:47', minutes: 101 },
  { id: 2, phase: 'phase1', date: '2026-12-09', type: 'qb', title: 'A 消化管（QB演習）', detail: '1周目・重要問題中心にアウトプット', minutes: 0 },
  { id: 3, phase: 'phase1', date: '2026-12-10', type: 'watch', title: 'B 肝胆膵', detail: '全2動画 / 01:35:11', minutes: 95 },
  { id: 4, phase: 'phase1', date: '2026-12-11', type: 'qb', title: 'B 肝胆膵（QB演習）', detail: '1周目・重要問題中心にアウトプット', minutes: 0 },
  { id: 5, phase: 'phase1', date: '2026-12-12', type: 'watch', title: 'C 循環器 ★new★', detail: '全4動画 / 02:40:29', minutes: 160 },
  { id: 6, phase: 'phase1', date: '2026-12-13', type: 'qb', title: 'C 循環器（QB演習）', detail: '心電図・血行動態を含めて演習', minutes: 0 },
  { id: 7, phase: 'phase1', date: '2026-12-14', type: 'watch', title: 'D 内分泌・代謝 ①前半', detail: '前半3動画 / 約1時間45分', minutes: 105 },
  { id: 8, phase: 'phase1', date: '2026-12-15', type: 'qb', title: 'D 内分泌・代謝 ①前半（QB演習）', detail: '視聴範囲のQBを当日中に定着', minutes: 0 },
  { id: 9, phase: 'phase1', date: '2026-12-16', type: 'watch', title: 'D 内分泌・代謝 ②後半', detail: '後半2動画 / 約1時間15分', minutes: 75 },
  { id: 10, phase: 'phase1', date: '2026-12-17', type: 'qb', title: 'D 内分泌・代謝 ②後半（QB演習）', detail: '代謝・糖尿病範囲を中心に演習', minutes: 0 },
  { id: 11, phase: 'phase1', date: '2026-12-18', type: 'watch', title: 'E 腎臓', detail: '全3動画 / 01:45:10', minutes: 105 },
  { id: 12, phase: 'phase1', date: '2026-12-19', type: 'qb', title: 'E 腎臓（QB演習）', detail: '酸塩基平衡・電解質・糸球体疾患', minutes: 0 },
  { id: 13, phase: 'phase1', date: '2026-12-20', type: 'watch', title: 'F 免疫・膠原病', detail: '全3動画 / 01:41:26', minutes: 101 },
  { id: 14, phase: 'phase1', date: '2026-12-21', type: 'qb', title: 'F 免疫・膠原病（QB演習）', detail: '自己抗体・血管炎の整理', minutes: 0 },
  { id: 15, phase: 'phase1', date: '2026-12-22', type: 'watch', title: 'G 血液（生講義版）', detail: '全3動画 / 01:54:30', minutes: 115 },
  { id: 16, phase: 'phase1', date: '2026-12-23', type: 'qb', title: 'G 血液（QB演習）', detail: '貧血・造血器腫瘍・凝固異常', minutes: 0 },
  { id: 17, phase: 'phase1', date: '2026-12-24', type: 'watch', title: 'H 感染症（生講義版）', detail: '全2動画 / 01:46:16', minutes: 106 },
  { id: 18, phase: 'phase1', date: '2026-12-25', type: 'qb', title: 'H 感染症（QB演習）', detail: '抗菌薬選択・届出基準の確認', minutes: 0 },
  { id: 19, phase: 'phase1', date: '2026-12-26', type: 'watch', title: 'I 呼吸器（生講義版）', detail: '全3動画 / 01:44:24', minutes: 104 },
  { id: 20, phase: 'phase1', date: '2026-12-27', type: 'qb', title: 'I 呼吸器（QB演習）', detail: '画像読影・呼吸機能検査を中心に演習', minutes: 0 },
  { id: 21, phase: 'phase1', date: '2026-12-28', type: 'watch', title: 'J 神経 ①前半', detail: '前半3動画 / 約1時間31分', minutes: 91 },
  { id: 22, phase: 'phase1', date: '2026-12-29', type: 'qb', title: 'J 神経 ①前半（QB演習）', detail: '脳血管障害・神経解剖の定着', minutes: 0 },
  { id: 23, phase: 'phase1', date: '2026-12-30', type: 'watch', title: 'J 神経 ②後半', detail: '後半3動画 / 約1時間31分', minutes: 91 },
  { id: 24, phase: 'phase1', date: '2026-12-31', type: 'qb', title: 'J 神経 ②後半（QB演習）', detail: '変性疾患・末梢神経・筋疾患を演習', minutes: 0 },

  // Phase 2: 小児・産婦 (10日間)
  { id: 25, phase: 'phase2', date: '2027-01-01', type: 'watch', title: 'O 小児科 ①前半', detail: '前半4動画 / 約2時間20分', minutes: 140 },
  { id: 26, phase: 'phase2', date: '2027-01-02', type: 'qb', title: 'O 小児科 ①前半（QB演習）', detail: '新生児・成長発達・先天性心疾患', minutes: 0 },
  { id: 27, phase: 'phase2', date: '2027-01-03', type: 'watch', title: 'O 小児科 ②後半', detail: '後半4動画 / 約2時間20分', minutes: 140 },
  { id: 28, phase: 'phase2', date: '2027-01-04', type: 'qb', title: 'O 小児科 ②後半（QB演習）', detail: '小児感染症・神経・内分泌を演習', minutes: 0 },
  { id: 29, phase: 'phase2', date: '2027-01-05', type: 'watch', title: 'PQ 産婦人科 ①', detail: '約6動画 / 約2時間分（改訂版対応）', minutes: 120 },
  { id: 30, phase: 'phase2', date: '2027-01-06', type: 'qb', title: 'PQ 産婦人科 ①（QB演習）', detail: '正常妊娠・産科合併症の演習', minutes: 0 },
  { id: 31, phase: 'phase2', date: '2027-01-07', type: 'watch', title: 'PQ 産婦人科 ②', detail: '約6動画 / 約2時間分（改訂版対応）', minutes: 120 },
  { id: 32, phase: 'phase2', date: '2027-01-08', type: 'qb', title: 'PQ 産婦人科 ②（QB演習）', detail: '分娩管理・CTG判読・新生児蘇生', minutes: 0 },
  { id: 33, phase: 'phase2', date: '2027-01-09', type: 'watch', title: 'PQ 産婦人科 ③', detail: '約6動画 / 約2時間13分分（改訂版対応）', minutes: 133 },
  { id: 34, phase: 'phase2', date: '2027-01-10', type: 'qb', title: 'PQ 産婦人科 ③（QB演習）', detail: '婦人科腫瘍・内分泌・不妊症を演習', minutes: 0 },

  // Phase 3: マイナー・救急・公衆衛生 (16日間)
  { id: 35, phase: 'phase3', date: '2027-01-11', type: 'watch', title: 'R 眼科 ★NEW★', detail: '全8動画 / 02:21:22', minutes: 141 },
  { id: 36, phase: 'phase3', date: '2027-01-12', type: 'qb', title: 'R 眼科（QB演習）', detail: '眼底所見・視野障害・緑内障の整理', minutes: 0 },
  { id: 37, phase: 'phase3', date: '2027-01-13', type: 'watch', title: 'S 耳鼻咽喉科', detail: '全6動画 / 02:05:47', minutes: 126 },
  { id: 38, phase: 'phase3', date: '2027-01-14', type: 'qb', title: 'S 耳鼻咽喉科（QB演習）', detail: 'めまい・難聴・頭頸部腫瘍を演習', minutes: 0 },
  { id: 39, phase: 'phase3', date: '2027-01-15', type: 'watch', title: 'T 整形外科 ★NEW★', detail: '全7動画 / 02:12:52', minutes: 133 },
  { id: 40, phase: 'phase3', date: '2027-01-16', type: 'qb', title: 'T 整形外科（QB演習）', detail: '脊椎・関節・骨折・神経絞扼障害', minutes: 0 },
  { id: 41, phase: 'phase3', date: '2027-01-17', type: 'watch', title: 'U 精神科', detail: '全9動画 / 02:32:16', minutes: 152 },
  { id: 42, phase: 'phase3', date: '2027-01-18', type: 'qb', title: 'U 精神科（QB演習）', detail: '診断基準・向精神薬・精神保健福祉法', minutes: 0 },
  { id: 43, phase: 'phase3', date: '2027-01-19', type: 'watch', title: 'V 皮膚科 ★NEW★', detail: '全8動画 / 02:00:27', minutes: 120 },
  { id: 44, phase: 'phase3', date: '2027-01-20', type: 'qb', title: 'V 皮膚科（QB演習）', detail: '皮疹写真・水疱症・薬疹の整理', minutes: 0 },
  { id: 45, phase: 'phase3', date: '2027-01-21', type: 'watch', title: 'W 泌尿器科 ★New★', detail: '全6動画 / 01:38:20', minutes: 98 },
  { id: 46, phase: 'phase3', date: '2027-01-22', type: 'qb', title: 'W 泌尿器科（QB演習）', detail: '前立腺・尿路結石・排尿障害を演習', minutes: 0 },
  { id: 47, phase: 'phase3', date: '2027-01-23', type: 'watch', title: '救急・中毒・麻酔 改訂版 ★NEW★', detail: '全13動画 / 02:22:53', minutes: 143 },
  { id: 48, phase: 'phase3', date: '2027-01-24', type: 'qb', title: '救急・中毒・麻酔（QB演習）', detail: 'ABCDE・ショック・中毒起因物質', minutes: 0 },
  { id: 49, phase: 'phase3', date: '2027-01-25', type: 'watch', title: '公衆衛生', detail: '全3動画 / 02:31:20', minutes: 151 },
  { id: 50, phase: 'phase3', date: '2027-01-26', type: 'qb', title: '公衆衛生（QB演習）', detail: '疫学計算・医療制度・母子/産業保健', minutes: 0 },

  // Phase 4: 直前期総仕上げ・調整期間 (10日間)
  { id: 51, phase: 'phase4', date: '2027-01-27', type: 'review', title: '回数別過去問 第118回 演習＆復習', detail: '本番時間配分を意識して通し演習', minutes: 0 },
  { id: 52, phase: 'phase4', date: '2027-01-28', type: 'review', title: '回数別過去問 第119回 演習＆復習', detail: '必修・一般・臨床の失点パターン分析', minutes: 0 },
  { id: 53, phase: 'phase4', date: '2027-01-29', type: 'review', title: '回数別過去問 第120回 演習＆復習', detail: '最新出題傾向・画像問題の最終確認', minutes: 0 },
  { id: 54, phase: 'phase4', date: '2027-01-30', type: 'review', title: '必修対策① ガイドライン・頻出症候', detail: 'Q-Assist必修ガイドライン講座＆要項確認', minutes: 0 },
  { id: 55, phase: 'phase4', date: '2027-01-31', type: 'review', title: '必修対策② 必修QB最終点検・禁忌肢', detail: '8割死守に向けた取りこぼし防止', minutes: 0 },
  { id: 56, phase: 'phase4', date: '2027-02-01', type: 'review', title: '総復習① 内科・外科 間違えた問題', detail: '付箋・誤答リストの2周目潰し込み', minutes: 0 },
  { id: 57, phase: 'phase4', date: '2027-02-02', type: 'review', title: '総復習② 小児・産婦・マイナー誤答', detail: '画像・数値・基準値の最終チェック', minutes: 0 },
  { id: 58, phase: 'phase4', date: '2027-02-03', type: 'review', title: '公衆衛生 数値・制度・法律 最終暗記', detail: '人口動態・感染症法・社会保障の詰め', minutes: 0 },
  { id: 59, phase: 'phase4', date: '2027-02-04', type: 'review', title: '予備日・弱点ピンポイント補強', detail: '遅れ調整または不安単元の最終確認', minutes: 0 },
  { id: 60, phase: 'phase4', date: '2027-02-05', type: 'review', title: '国試前日 持ち物準備・最終確認・早め就寝', detail: '受験票・筆記具確認、コンディション調整', minutes: 0 }
];

// 模試成績に基づく優先順（講座→QBのペアは維持）。日付は12/8から1日ずつ自動で割り当てる
const TIER_ORDER = {
  tier1: [25, 26, 27, 28, 49, 50, 7, 8, 9, 10], // 小児科・公衆衛生・代謝内分泌
  tier2: [17, 18, 1, 2, 21, 22, 23, 24, 11, 12, 19, 20, 45, 46], // 感染症・消化管・神経・腎・呼吸器・泌尿器
  tier3: [29, 30, 31, 32, 33, 34, 15, 16, 43, 44, 5, 6, 3, 4], // 産婦人科・血液・皮膚・循環器・肝胆膵
  tier4: [47, 48, 35, 36, 41, 42, 37, 38, 39, 40, 13, 14] // 救急・眼科・精神・耳鼻・整形・免疫
};
const INITIAL_TASKS = (() => {
  const byId = new Map(BASE_TASKS.map(t => [t.id, t]));
  const out = [];
  let d = '2026-12-08';
  Object.entries(TIER_ORDER).forEach(([tier, ids]) =>
    ids.forEach(id => { out.push({ ...byId.get(id), phase: tier, date: d }); d = addDaysISO(d, 1); })
  );
  BASE_TASKS.filter(t => t.phase === 'phase4').forEach(t => out.push({ ...t, phase: 'final' }));
  return out;
})();

let tasks = [];
const HISSU_KEY = 'kokushi_121_hissu_v1';
let hissu = {}; // { 'YYYY-MM-DD': true } 毎日の必修10問

// --- クラウド同期（Cloudflare D1） ---
const SYNC_KEY_STORAGE = 'kokushi_sync_key';
const SYNC_TS_STORAGE = 'kokushi_sync_updated_at';
let syncPushTimer = null;

function getSyncKey() {
  return localStorage.getItem(SYNC_KEY_STORAGE) || '';
}

function pushToCloud() {
  const key = getSyncKey();
  if (!key) return;
  clearTimeout(syncPushTimer);
  syncPushTimer = setTimeout(async () => {
    try {
      const res = await fetch(`/api/sync?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: 2, tasks, hissu })
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json.updatedAt) localStorage.setItem(SYNC_TS_STORAGE, String(json.updatedAt));
    } catch (e) {
      console.warn('Cloud push failed:', e);
    }
  }, 600);
}

async function pullFromCloud(force = false) {
  const key = getSyncKey();
  if (!key) return;
  try {
    const res = await fetch(`/api/sync?key=${encodeURIComponent(key)}`);
    if (!res.ok) return;
    const json = await res.json();
    if (!json.found) {
      pushToCloud();
      return;
    }
    const localTs = Number(localStorage.getItem(SYNC_TS_STORAGE) || 0);
    if (force || json.updatedAt > localTs) {
      const imported = normalizeTasks(json.data?.tasks, true);
      if (imported) {
        tasks = imported;
        hissu = json.data?.hissu && typeof json.data.hissu === 'object' ? json.data.hissu : {};
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        localStorage.setItem(HISSU_KEY, JSON.stringify(hissu));
        localStorage.setItem(SYNC_TS_STORAGE, String(json.updatedAt));
        renderAll();
        if (force) showToast('クラウドから最新データを同期しました');
      }
    }
  } catch (e) {
    console.warn('Cloud pull failed:', e);
  }
}

function rangeOf(key) {
  const ds = tasks.filter(t => t.phase === key).map(t => t.date).sort();
  return ds.length ? `${formatJapaneseDate(ds[0])}〜${formatJapaneseDate(ds[ds.length - 1])}（${ds.length}日）` : '';
}

// QB演習の3日後に「間違えた問題だけやり直す」15〜20分（QBの日付に連動するので、予定をずらしても追従する）
const REVIEW_LAG_DAYS = 3;
function reviewDate(t) { return addDaysISO(t.date, REVIEW_LAG_DAYS); }

function reviewRowHTML(t, today) {
  if (t.type !== 'qb') return '';
  const rd = reviewDate(t);
  const state = t.reviewDone ? 'is-done' : rd < today ? 'is-late' : rd === today ? 'is-due' : '';
  return `<div class="review-row ${state}">
    <button type="button" class="review-check" data-review-id="${t.id}" aria-pressed="${!!t.reviewDone}" aria-label="間違い直しを完了にする">
      <span class="material-symbols-rounded">check</span>
    </button>
    <span>間違い直し（15〜20分）・${formatJapaneseDate(rd)}</span>
  </div>`;
}

function reviewRowsHTML(today) {
  const due = tasks.filter(t => t.type === 'qb' && !t.reviewDone && reviewDate(t) <= today);
  const rows = due.slice(0, 3).map(t => `<div class="today-task-box review-box">
    <button type="button" class="check-btn" data-review-id="${t.id}" aria-pressed="false" aria-label="${escapeHtml(t.title)}の間違い直しを完了にする">
      <span class="material-symbols-rounded">check</span>
    </button>
    <div class="today-task-info">
      <div class="today-task-title">間違い直し：${escapeHtml(t.title.replace('（QB演習）', ''))}</div>
      <div class="today-task-meta">${formatJapaneseDate(t.date)}のQBで間違えた問題だけ・15〜20分${reviewDate(t) < today ? '（遅れ）' : ''}</div>
    </div>
  </div>`).join('');
  return rows + (due.length > 3 ? `<p class="today-task-meta">ほか${due.length - 3}件の間違い直しが残っています</p>` : '');
}

function toggleReview(id) {
  const t = tasks.find(x => x.id === id);
  if (!t) return;
  t.reviewDone = !t.reviewDone;
  saveTasks();
  renderAll();
  if (t.reviewDone) showToast('間違い直し 完了！');
}

function loadHissu() {
  try { hissu = JSON.parse(localStorage.getItem(HISSU_KEY) || '{}') || {}; } catch { hissu = {}; }
}
function saveHissu() {
  try {
    localStorage.setItem(HISSU_KEY, JSON.stringify(hissu));
    pushToCloud();
  } catch (e) {
    console.error(e);
  }
}
function toggleHissu(date) {
  if (hissu[date]) delete hissu[date]; else hissu[date] = true;
  saveHissu();
  renderDashboard();
  if (hissu[date]) showToast('今日の必修10問 完了！');
}
function hissuRowHTML(today) {
  const done = !!hissu[today];
  const week = Array.from({ length: 7 }, (_, i) => addDaysISO(today, -i)).filter(d => hissu[d]).length;
  return `<div class="today-task-box hissu-box">
    <button type="button" class="check-btn ${done ? 'checked' : ''}" data-hissu="${today}" aria-pressed="${done}" aria-label="今日の必修10問を完了にする">
      <span class="material-symbols-rounded">check</span>
    </button>
    <div class="today-task-info">
      <div class="today-task-title">毎日の必修10問</div>
      <div class="today-task-meta">直近7日で ${week}/7日 達成</div>
    </div>
  </div>`;
}

function applyTheme(t, persist) {
  document.documentElement.dataset.theme = t;
  if (persist) { try { localStorage.setItem('kokushi_theme', t); } catch {} }
  const btn = document.getElementById('btn-theme');
  if (btn) {
    btn.querySelector('.material-symbols-rounded').textContent = t === 'dark' ? 'light_mode' : 'dark_mode';
    btn.setAttribute('aria-label', t === 'dark' ? 'ライトモードに切り替え' : 'ダークモードに切り替え');
  }
  document.getElementById('theme-color-meta')?.setAttribute('content', t === 'dark' ? '#0f141b' : '#f4f7fb');
}
let activeFilter = 'all';

const escapeHtml = s =>
  String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isISODate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

// 保存データ/バックアップを検証し、日付・完了・メモだけ引き継ぐ（タイトル等は常に最新の定義を使う）
function normalizeTasks(raw, keepDates = true) {
  if (!Array.isArray(raw)) return null;
  const byId = new Map(raw.filter(r => r && typeof r === 'object').map(r => [Number(r.id), r]));
  if (!INITIAL_TASKS.some(t => byId.has(t.id))) return null;
  return INITIAL_TASKS.map(init => {
    const saved = byId.get(init.id) || {};
    return {
      ...init,
      date: keepDates && isISODate(saved.date) ? saved.date : init.date,
      completed: saved.completed === true,
      reviewDone: saved.reviewDone === true,
      note: typeof saved.note === 'string' ? saved.note : ''
    };
  });
}

// --- Utility Functions ---
function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysISO(isoStr, deltaDays) {
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function diffDaysISO(startISO, endISO) {
  const [y1, m1, d1] = startISO.split('-').map(Number);
  const [y2, m2, d2] = endISO.split('-').map(Number);
  const t1 = new Date(y1, m1 - 1, d1).getTime();
  const t2 = new Date(y2, m2 - 1, d2).getTime();
  return Math.round((t2 - t1) / 86400000);
}

function formatJapaneseDate(isoStr) {
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
  return `${m}/${d}(${weekdays[dt.getDay()]})`;
}

// --- Storage ---
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { // 旧スケジュール(v1)からは完了・メモのみ引き継ぐ（日付は新しい順序）
      const old = normalizeTasks(JSON.parse(localStorage.getItem('kokushi_121_schedule_v1') || 'null'), false);
      if (old) { tasks = old; saveTasks(); return; }
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      const normalized = normalizeTasks(parsed);
      if (normalized) {
        tasks = normalized;
        return;
      }
    }
  } catch (e) {
    console.error('Failed to load schedule:', e);
  }
  tasks = INITIAL_TASKS.map(t => ({ ...t, completed: false, note: '' }));
  saveTasks();
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    pushToCloud();
  } catch (e) {
    console.error('Failed to save schedule:', e);
    showToast('保存できませんでした（容量不足/プライベートモード）');
  }
}

// --- Toast & Confetti ---
let toastTimer = null;
function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function launchConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#0f62fe', '#0d9488', '#4f46e5', '#f59e0b', '#10b981'];
  const pieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 3 + Math.random() * 4,
    vx: -2 + Math.random() * 4,
    rot: Math.random() * 360,
    vrot: -6 + Math.random() * 12
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 95) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

// --- PWA Manifest & Apple Touch Icon Generation ---
function setupPWA() {
  try {
    const iconCanvas = document.createElement('canvas');
    iconCanvas.width = 512;
    iconCanvas.height = 512;
    const ctx = iconCanvas.getContext('2d');

    ctx.fillStyle = '#0f62fe';
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 130px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('121', 256, 215);

    ctx.font = '700 54px sans-serif';
    ctx.fillStyle = '#dbeafe';
    ctx.fillText('QB 60DAYS', 256, 345);

    const iconUrl = iconCanvas.toDataURL('image/png');
    document.getElementById('apple-touch-icon').href = iconUrl;

    const manifest = {
      name: '第121回 医師国試 60日スケジュール',
      short_name: '国試60日プラン',
      start_url: location.href.split('#')[0],
      display: 'standalone',
      background_color: '#f4f7fb',
      theme_color: '#f4f7fb',
      icons: [{ src: iconUrl, sizes: '512x512', type: 'image/png' }]
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
    document.getElementById('app-manifest').href = URL.createObjectURL(blob);
  } catch (e) {
    console.warn('PWA setup skipped:', e);
  }
}

// --- Actions ---
function toggleTaskComplete(id) {
  const target = tasks.find(t => t.id === id);
  if (!target) return;
  target.completed = !target.completed;
  saveTasks();
  renderAll();

  if (target.completed) {
    const doneCount = tasks.filter(t => t.completed).length;
    if (doneCount % 10 === 0 || doneCount === tasks.length) {
      launchConfetti();
      showToast(`素晴らしい！${doneCount}ステップ達成しました！`);
    } else {
      showToast(`完了：「${target.title}」`);
    }
  }
}

let noteTimer = null;
function updateTaskNote(id, value) {
  const target = tasks.find(t => t.id === id);
  if (!target) return;
  target.note = value;
  clearTimeout(noteTimer);
  noteTimer = setTimeout(saveTasks, 400); // 1文字ごとの保存を避ける
}

function shiftSingleOrCascade(index, deltaDays) {
  const cascade = document.getElementById('cascade-mode').checked;
  if (cascade) {
    for (let i = index; i < tasks.length; i++) {
      if (!tasks[i].completed || i === index) {
        tasks[i].date = addDaysISO(tasks[i].date, deltaDays);
      }
    }
    showToast(`${deltaDays > 0 ? '+' : ''}${deltaDays}日シフトしました（以降も連動）`);
  } else {
    tasks[index].date = addDaysISO(tasks[index].date, deltaDays);
    showToast(`この予定のみ ${deltaDays > 0 ? '+' : ''}${deltaDays}日移動しました`);
  }
  saveTasks();
  renderAll();
}

function setDirectDate(index, newDateISO) {
  if (!newDateISO) return;
  const delta = diffDaysISO(tasks[index].date, newDateISO);
  if (delta === 0) return;
  shiftSingleOrCascade(index, delta);
}

function shiftAllUncompleted(deltaDays) {
  let count = 0;
  tasks.forEach(t => {
    if (!t.completed) {
      t.date = addDaysISO(t.date, deltaDays);
      count++;
    }
  });
  saveTasks();
  renderAll();
  showToast(`未完了の${count}件を${deltaDays > 0 ? '+' : ''}${deltaDays}日移動しました`);
}

function realignFromToday() {
  const today = getTodayISO();
  let cursor = today;
  let count = 0;
  tasks.forEach(t => {
    if (!t.completed) {
      t.date = cursor;
      cursor = addDaysISO(cursor, 1);
      count++;
    }
  });
  saveTasks();
  renderAll();
  const last = addDaysISO(cursor, -1);
  if (count > 0 && diffDaysISO(last, EXAM_DATE_STR) < 1) {
    showToast(`⚠ 最終予定が${formatJapaneseDate(last)}になり、本番前日までに収まりません`);
  } else {
    showToast(`未完了${count}件を今日(${formatJapaneseDate(today)})から再配置しました`);
  }
}

// --- Rendering ---
function renderDashboard() {
  const today = getTodayISO();
  const daysLeft = Math.max(0, diffDaysISO(today, EXAM_DATE_STR));
  document.getElementById('days-left').textContent = daysLeft;

  const total = tasks.length;
  const completedTasks = tasks.filter(t => t.completed);
  const doneCount = completedTasks.length;
  const pct = Math.round((doneCount / total) * 100);

  document.getElementById('overall-ratio').textContent = `完了 ${doneCount} / ${total} ステップ`;
  document.getElementById('overall-percent').textContent = `${pct}%`;

  const circumference = 263.89;
  const offset = circumference - (pct / 100) * circumference;
  document.getElementById('ring-fg').style.strokeDashoffset = offset;

  // Video & QB metrics
  const totalMinutes = tasks.reduce((sum, t) => sum + (t.minutes || 0), 0);
  const doneMinutes = completedTasks.reduce((sum, t) => sum + (t.minutes || 0), 0);
  document.getElementById('video-hours-stat').textContent =
    `${(doneMinutes / 60).toFixed(1)}h / ${(totalMinutes / 60).toFixed(1)}h`;

  const watchTasks = tasks.filter(t => t.type === 'watch');
  const watchDone = watchTasks.filter(t => t.completed).length;
  document.getElementById('lecture-count-stat').textContent = `${watchDone} / ${watchTasks.length}`;

  const practiceTasks = tasks.filter(t => t.type !== 'watch');
  const practiceDone = practiceTasks.filter(t => t.completed).length;
  document.getElementById('qb-count-stat').textContent = `${practiceDone} / ${practiceTasks.length}`;

  // Today Mission
  document.getElementById('today-date-label').textContent = `今日 ${formatJapaneseDate(today)} のミッション`;
  const overdueTasks = tasks.filter(t => !t.completed && t.date < today);
  const overdueBadge = document.getElementById('overdue-badge');
  if (overdueTasks.length > 0) {
    overdueBadge.textContent = `遅れ ${overdueTasks.length}件`;
    overdueBadge.classList.remove('hidden');
  } else {
    overdueBadge.classList.add('hidden');
  }

  // 今日の予定＋遅れている未完了（多すぎる場合は4件まで）
  const todayTasks = tasks.filter(t => t.date === today || (!t.completed && t.date < today)).slice(0, 4);
  const missionContainer = document.getElementById('today-mission-container');

  if (todayTasks.length > 0) {
    missionContainer.innerHTML = todayTasks
      .map(
        t => `
      <div class="today-task-box">
        <button type="button" class="check-btn ${t.completed ? 'checked' : ''}" data-toggle-id="${t.id}" aria-label="完了切り替え">
          <span class="material-symbols-rounded">check</span>
        </button>
        <div class="today-task-info">
          <div class="today-task-title">${!t.completed && t.date < today ? '【遅延】' : ''}${t.title}</div>
          <div class="today-task-meta">${t.detail}</div>
        </div>
      </div>
    `
      )
      .join('');
  } else {
    const nextTask = tasks.find(t => !t.completed);
    missionContainer.innerHTML = nextTask
      ? `
      <div class="today-task-box">
        <div class="today-task-info">
          <div class="today-task-title">本日の予定はありません</div>
          <div class="today-task-meta">次の未完了予定：${formatJapaneseDate(nextTask.date)}「${nextTask.title}」</div>
        </div>
      </div>`
      : `
      <div class="today-task-box">
        <div class="today-task-info">
          <div class="today-task-title">全60ステップ完了！</div>
          <div class="today-task-meta">本番まで体調管理を万全に！</div>
        </div>
      </div>`;
  }

  missionContainer.insertAdjacentHTML('beforeend', reviewRowsHTML(today) + hissuRowHTML(today));

  // Phase Progress Bars
  const phaseContainer = document.getElementById('phase-bars-container');
  phaseContainer.innerHTML = Object.entries(PHASE_META)
    .map(([key, meta]) => {
      const pTasks = tasks.filter(t => t.phase === key);
      const pDone = pTasks.filter(t => t.completed).length;
      const pPct = pTasks.length ? Math.round((pDone / pTasks.length) * 100) : 0;
      return `
      <div class="phase-row">
        <div class="phase-row-top">
          <span>${meta.short}</span>
          <span>${pDone}/${pTasks.length} (${pPct}%)</span>
        </div>
        <div class="phase-track">
          <div class="phase-fill" style="width: ${pPct}%"></div>
        </div>
      </div>
    `;
    })
    .join('');
}

function renderScheduleList() {
  const listEl = document.getElementById('schedule-list');
  const today = getTodayISO();

  const filtered = tasks
    .map((task, idx) => ({ task, idx }))
    .filter(({ task }) => {
      if (activeFilter === 'uncompleted') return !task.completed;
      if (PHASE_META[activeFilter]) return task.phase === activeFilter;
      return true;
    });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="bento-card"><p class="label-muted">該当する予定はありません。</p></div>`;
    return;
  }

  let lastPhase = '';
  const html = filtered
    .map(({ task, idx }) => {
      let headerHTML = '';
      if (task.phase !== lastPhase) {
        lastPhase = task.phase;
        const meta = PHASE_META[task.phase];
        headerHTML = `
        <div class="phase-divider">
          <h2>${meta.title}</h2>
          <span>${rangeOf(task.phase)}</span>
        </div>
      `;
      }

      const isToday = task.date === today;
      const isOverdue = !task.completed && task.date < today;
      const typeLabel =
        task.type === 'watch' ? '講座視聴' : task.type === 'qb' ? 'QB演習' : '直前仕上げ';
      const typeClass =
        task.type === 'watch' ? 'type-watch' : task.type === 'qb' ? 'type-qb' : 'type-review';

      return `
      ${headerHTML}
      <article id="task-card-${task.id}" class="task-card ${task.completed ? 'is-completed' : ''} ${
        isToday ? 'is-today' : ''
      } ${isOverdue ? 'is-overdue' : ''}">
        <button type="button" class="check-btn" data-toggle-id="${task.id}" aria-label="${escapeHtml(task.title)}を完了にする" aria-pressed="${task.completed}">
          <span class="material-symbols-rounded">check</span>
        </button>

        <div class="task-main">
          <div class="task-top-row">
            <span class="day-pill">Day ${idx + 1}</span>
            <label class="date-picker-label" title="タップして日付を直接変更">
              <span>${formatJapaneseDate(task.date)}</span>
              <input type="date" class="date-input-hidden" data-date-index="${idx}" value="${task.date}" />
            </label>
            <span class="type-tag ${typeClass}">${typeLabel}</span>
            ${isToday ? '<span class="status-tag status-today">TODAY</span>' : ''}
            ${isOverdue ? '<span class="status-tag status-overdue">遅延中</span>' : ''}
          </div>
          <div class="task-title">${task.title}</div>
          <div class="task-detail">${task.detail}</div>
          <div class="task-note-row">
            <input type="text" class="task-note-input" data-note-id="${task.id}"
              placeholder="メモ（例：1.5倍速で視聴、間違えた問題番号など）"
              value="${escapeHtml(task.note)}" />
          </div>
          ${reviewRowHTML(task, today)}
        </div>

        <div class="task-actions">
          <button type="button" class="mini-shift-btn" data-shift-index="${idx}" data-delta="-1" title="1日早める">-1日</button>
          <button type="button" class="mini-shift-btn" data-shift-index="${idx}" data-delta="1" title="1日遅らせる">+1日</button>
        </div>
      </article>
    `;
    })
    .join('');

  listEl.innerHTML = html;
}

function renderAll() {
  renderDashboard();
  renderScheduleList();
}

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
  setupPWA();
  loadTasks();
  loadHissu();
  applyTheme(document.documentElement.dataset.theme || 'light', false);
  document.getElementById('btn-theme').addEventListener('click', () =>
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));
  renderAll();
  pullFromCloud();

  // 日付が変わった（開きっぱなし/バックグラウンド復帰）ら再描画、あわせてクラウドから最新データを取得
  let renderedDay = getTodayISO();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      if (getTodayISO() !== renderedDay) {
        renderedDay = getTodayISO();
        renderAll();
      }
      pullFromCloud();
    }
  });
  window.addEventListener('pagehide', saveTasks);

  // Delegate clicks
  document.body.addEventListener('click', e => {
    // 日付ラベル：非表示のdate inputを確実にピッカー表示する（iOS等で効かない対策）
    const dateLabel = e.target.closest('.date-picker-label');
    if (dateLabel) {
      e.preventDefault();
      const input = dateLabel.querySelector('input');
      try { input.showPicker(); } catch { input.focus(); }
      return;
    }

    const reviewBtn = e.target.closest('[data-review-id]');
    if (reviewBtn) {
      toggleReview(Number(reviewBtn.dataset.reviewId));
      return;
    }

    const hissuBtn = e.target.closest('[data-hissu]');
    if (hissuBtn) {
      toggleHissu(hissuBtn.dataset.hissu);
      return;
    }

    const toggleBtn = e.target.closest('[data-toggle-id]');
    if (toggleBtn) {
      toggleTaskComplete(Number(toggleBtn.dataset.toggleId));
      return;
    }

    const shiftBtn = e.target.closest('[data-shift-index]');
    if (shiftBtn) {
      shiftSingleOrCascade(Number(shiftBtn.dataset.shiftIndex), Number(shiftBtn.dataset.delta));
      return;
    }

    const filterChip = e.target.closest('[data-filter]');
    if (filterChip) {
      activeFilter = filterChip.dataset.filter;
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      filterChip.classList.add('active');
      renderScheduleList();
    }
  });

  // Direct date change & note inputs
  document.body.addEventListener('change', e => {
    if (e.target.matches('[data-date-index]')) {
      setDirectDate(Number(e.target.dataset.dateIndex), e.target.value);
    }
  });

  document.body.addEventListener('input', e => {
    if (e.target.matches('[data-note-id]')) {
      updateTaskNote(Number(e.target.dataset.noteId), e.target.value);
    }
  });

  // Top & Bento controls
  document.getElementById('btn-jump-today').addEventListener('click', () => {
    const today = getTodayISO();
    const target = tasks.find(t => t.date === today) || tasks.find(t => !t.completed);
    if (!target) return;
    activeFilter = 'all';
    document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.dataset.filter === 'all'));
    renderScheduleList();
    const el = document.getElementById(`task-card-${target.id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('btn-shift-earlier').addEventListener('click', () => shiftAllUncompleted(-1));
  document.getElementById('btn-shift-later').addEventListener('click', () => shiftAllUncompleted(1));
  document.getElementById('btn-realign-today').addEventListener('click', realignFromToday);

  // Cloud Sync Setup
  document.getElementById('btn-sync-setup')?.addEventListener('click', () => {
    const current = getSyncKey();
    const input = prompt(
      '全端末で共通の「同期ID（推測されにくい英数字）」を入力してください。\n空欄でOKを押すと同期を解除します。',
      current
    );
    if (input === null) return;
    const trimmed = input.trim();
    if (!trimmed) {
      localStorage.removeItem(SYNC_KEY_STORAGE);
      localStorage.removeItem(SYNC_TS_STORAGE);
      showToast('クラウド同期を解除しました');
      return;
    }
    localStorage.setItem(SYNC_KEY_STORAGE, trimmed);
    localStorage.removeItem(SYNC_TS_STORAGE);
    pullFromCloud(true);
  });

  // Backup Export / Import / Reset
  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ version: 2, tasks, hissu }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `kokushi-schedule-backup-${getTodayISO()}.json`;
    a.click();
    showToast('バックアップファイルを保存しました');
  });

  document.getElementById('input-import').addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        const isOld = Array.isArray(data); // 旧形式は日付が旧順序のため引き継がない
        const imported = normalizeTasks(isOld ? data : data?.tasks, !isOld);
        if (!imported) throw new Error('invalid backup');
        tasks = imported;
        hissu = !isOld && data.hissu && typeof data.hissu === 'object' ? data.hissu : {};
        saveHissu();
        saveTasks();
        renderAll();
        showToast('バックアップから復元しました');
      } catch {
        showToast('ファイルの読み込みに失敗しました');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // 同じファイルを再選択できるように
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (!confirm('すべての進捗・メモ・日付調整を初期状態（12/8開始）に戻しますか？')) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(HISSU_KEY);
    hissu = {};
    loadTasks();
    renderAll();
    showToast('初期スケジュールにリセットしました');
  });
});