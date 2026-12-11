// ============================================================
//  問題データ（ここに1問ずつ追記していきます）
// ============================================================
//  追加の手順
//   1. 問題PDF（と解答PDF）を、このファイルと同じ場所にアップロードする
//   2. 下の一覧に、{ ... } のかたまりを1つコピーして書き換える
//   3. 書き換えた problems.js を、上書きアップロードする
//
//  各項目の意味
//   title      : 問題のタイトル
//   field      : 分野。「理論」「有機」「高分子」のどれか（表記は完全一致）
//   difficulty : 難易度。1〜5の整数（星の数）
//   problemPdf : 問題PDFのファイル名（例："prodrug.pdf"）
//   answerPdf  : 解答PDFのファイル名。まだ無い場合は null（「準備中」と表示されます）
//
//  注意
//   ・最後の項目以外は、} のあとにカンマ（,）が必要です
//   ・文字は半角の " " （ダブルクォート）で囲みます
//   ・PDFのファイル名は、半角英数字にしておくと安全です
// ============================================================

window.PROBLEMS = [
  {
    title: "プロドラッグ",
    field: "理論",
    difficulty: 4,
    problemPdf: "prodrug.pdf",
    answerPdf: null
  },
  {
    title: "結晶格子と密度",
    field: "理論",
    difficulty: 2,
    problemPdf: "crystal-lattice.pdf",
    answerPdf: null
  },
  {
    title: "麻酔薬の構造決定",
    field: "有機",
    difficulty: 3,
    problemPdf: "procaine.pdf",
    answerPdf: null
  },
   {
    title: "ビタミンB5の構造決定",
    field: "有機",
    difficulty: 4,
    problemPdf: "Pantothenic-acid.pdf",
    answerPdf: "Pantothenic-acid_answer.pdf"
  },
  {
    title: "エンケファリンの配列決定",
    field: "高分子",
    difficulty: 4,
    problemPdf: "enkephalin.pdf",
    answerPdf: null
  },
  {
    title: "デルモルフィンの配列決定",
    field: "高分子",
    difficulty: 4,
    problemPdf: "dermorphin.pdf",
    answerPdf: null
  },
];
