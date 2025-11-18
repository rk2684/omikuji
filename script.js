// 1 ランダムにおみくじ画像のパスを返す処理
function getRandomImage() {
  const number = Math.floor(Math.random() * 7);
  const imagePath = "./images/omikuji-" + number.toString() + ".png";
  return imagePath
// Math とはJSの標準組み込みオブジェクト。数学チックなメソッドを持つ
//Math.random は０以上１未満の値を返すメソッド
//Math.floor は小数点以下切り捨て
//上記2つのメソッドを組み合わせることで０〜６の整数をランダムに返すプログラムにすることができる
//toStringとは数字を文字列に変換するメソッド
  //const imagePath = `./images/omijikuji-${number.toString()}.png`;でもOK
}
// ２ ボタンを押したらスロットが回転する処理
function playOmikuji() {
  const timer = setInterval(function () {
    document.querySelector("#js-result").setAttribute("src",getRandomImage());
    // 画像要素の取得
    // .setAttribute 第一引数に属性名、第二引数に値を指定することで指定した属性の値を書き換えることができる

  }, 100)

  // ３ 数秒後にスロットが止まる処理
  setTimeout(function () {
    clearInterval(timer)
// setIntervalで実行された処理を取り消す
  }, 3000);
  // 3000 = 3秒
}
// window.setInterval(window. は省略できる)第一引数に設定した関数を第二引数の間隔で繰り返す（ミリ秒）
// setTimeout 指定した時間分処理を遅らせて関数を実行できる

document.querySelector("#js-button").addEventListener("click", playOmikuji);
//ボタンを押したらplayOmikujiが発動する
