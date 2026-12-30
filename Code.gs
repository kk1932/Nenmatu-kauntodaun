const STORE_KEY = "KOUJOU_SHARED_STATE_V1";
const LOCK_WAIT_MS = 10000;

/** 初回セットアップ後、全参加者が同じ共有データを読み書きします。 */
function doGet() {
  return HtmlService.createHtmlOutput(
    '<!doctype html><meta charset="utf-8"><title>KOUJOU Sync</title><p>KOUJOU共有サーバーは稼働中です。このURLをゲーム本体として開いてください。</p>'
  ).setTitle("KOUJOU Sync");
}

/** 共有状態を取得。 */
function loadData() {
  const fileId = PropertiesService.getScriptProperties().getProperty(STORE_KEY);
  if (!fileId) return "";
  try {
    return DriveApp.getFileById(fileId).getBlob().getDataAsString("UTF-8");
  } catch (e) {
    return "";
  }
}

/** 共有状態を保存。書き込みを直列化してファイル破損を防ぎます。 */
function saveData(value) {
  const data = String(value || "");
  if (data.length > 450000) throw new Error("共有データが大きすぎます。");
  const lock = LockService.getScriptLock();
  lock.waitLock(LOCK_WAIT_MS);
  try {
    const props = PropertiesService.getScriptProperties();
    let fileId = props.getProperty(STORE_KEY);
    let file;
    if (fileId) {
      try { file = DriveApp.getFileById(fileId); } catch (e) { file = null; }
    }
    if (file) file.setContent(data);
    else {
      file = DriveApp.createFile("KOUJOU_SHARED_STATE.json", data, MimeType.PLAIN_TEXT);
      props.setProperty(STORE_KEY, file.getId());
    }
    return true;
  } finally {
    lock.releaseLock();
  }
}

/** 管理者が共有ワールドを初期化したい場合のみ実行。 */
function resetSharedWorld() {
  const lock = LockService.getScriptLock();
  lock.waitLock(LOCK_WAIT_MS);
  try {
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty(STORE_KEY);
    if (id) {
      try { DriveApp.getFileById(id).setTrashed(true); } catch (e) {}
      props.deleteProperty(STORE_KEY);
    }
  } finally {
    lock.releaseLock();
  }
}
