const sliderWindow = document.getElementById('sliderWindow'); // スライダーウィンドウ要素取得
const sliderContent = document.getElementById('sliderContent'); // スライド全体要素取得
const btnLeft = document.getElementById('btnLeft'); // 左ボタン取得
const btnRight = document.getElementById('btnRight'); // 右ボタン取得
const windowWidth = sliderWindow.offsetWidth; // ウィンドウの幅を動的に取得
const contentWidth = sliderContent.offsetWidth; // コンテンツ全体の幅を動的に取得
let contentLeft = 0;      // コンテンツの左端位置
let isDragging = false;   // ドラッグ中かどうか
let startX = 0;           // ドラッグ開始時のX座標
let startLeft = 0;        // ドラッグ開始時のleft値

// コンテンツの位置を更新する関数
function updateContentPosition() {
  if (contentLeft > 0) contentLeft = 0; // 左端で止める
  if (contentLeft < windowWidth - contentWidth) contentLeft = windowWidth - contentWidth; // 右端で止める
  sliderContent.style.left = contentLeft + 'px'; // leftを更新
}

// 左ボタンで左に動かす
btnLeft.onclick = () => {
  sliderContent.classList.add('smooth'); // アニメーション有効化
  contentLeft += 50; // 50px分左に
  updateContentPosition(); // 位置更新
  setTimeout(() => sliderContent.classList.remove('smooth'), 300); // アニメーション後に無効化
};
// 右ボタンで右に動かす
btnRight.onclick = () => {
  sliderContent.classList.add('smooth'); // アニメーション有効化
  contentLeft -= 50; // 50px分右に
  updateContentPosition(); // 位置更新
  setTimeout(() => sliderContent.classList.remove('smooth'), 300); // アニメーション後に無効化
};

// ドラッグ開始時
sliderContent.addEventListener('mousedown', (e) => {
  isDragging = true; // ドラッグ開始
  startX = e.clientX; // 開始時のX座標
  startLeft = contentLeft; // 開始時のleft値
  sliderContent.style.cursor = 'grabbing'; // カーソル変更
  sliderContent.classList.remove('smooth'); // ドラッグ中はアニメーション無効化
});
// ドラッグ中
document.addEventListener('mousemove', (e) => {
  if (!isDragging) return; // ドラッグ中でなければ何もしない
  const dx = e.clientX - startX; // 移動量
  contentLeft = startLeft + dx; // left値を更新
  updateContentPosition(); // 位置更新
});
// ドラッグ終了時
document.addEventListener('mouseup', () => {
  isDragging = false; // ドラッグ終了
  sliderContent.style.cursor = 'grab'; // カーソル戻す
});

// タッチ開始（スマホ対応）
sliderContent.addEventListener('touchstart', (e) => {
  isDragging = true; // ドラッグ開始
  startX = e.touches[0].clientX; // タッチ開始時のX座標
  startLeft = contentLeft; // 開始時のleft値
  sliderContent.classList.remove('smooth'); // ドラッグ中はアニメーション無効化
});
// タッチ移動中
document.addEventListener('touchmove', (e) => {
  if (!isDragging) return; // ドラッグ中でなければ何もしない
  const dx = e.touches[0].clientX - startX; // 移動量
  contentLeft = startLeft + dx; // left値を更新
  updateContentPosition(); // 位置更新
});
// タッチ終了
document.addEventListener('touchend', () => {
  isDragging = false; // ドラッグ終了
});

// 初期位置を設定
updateContentPosition();