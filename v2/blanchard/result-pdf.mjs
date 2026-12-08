let assetsPromise, libraryAttempt = 0, modelAttempt = 0;
async function loadAssets() {
  const modelPath = modelAttempt ? `../ozak/report-model.mjs?retry=${modelAttempt}` : '../ozak/report-model.mjs';
  let model;
  try { model = await import(modelPath); }
  catch (error) { modelAttempt++; throw error; }
  const libraryPath = libraryAttempt ? `../ozak/vendor/jspdf-4.2.1.umd.min.js?retry=${libraryAttempt}` : '../ozak/vendor/jspdf-4.2.1.umd.min.js';
  try { await import(libraryPath); }
  catch (error) { libraryAttempt++; throw error; }
  const load = async path => {
    const response = await fetch(new URL(path, import.meta.url));
    if (!response.ok) throw new Error('Report asset unavailable');
    return new Uint8Array(await response.arrayBuffer());
  };
  const [regular, bold, logo] = await Promise.all([
    load('../ozak/assets/fonts/Manrope-Regular.ttf'),
    load('../ozak/assets/fonts/Manrope-Bold.ttf'),
    load('./assets/blanchard-logo.png')
  ]);
  return {jsPDF: globalThis.jspdf.jsPDF, regular, bold, logo, ...model};
}
function binary(bytes) {
  let value = '';
  for (let index = 0; index < bytes.length; index += 8192) value += String.fromCharCode(...bytes.subarray(index, index + 8192));
  return value;
}
const colors = {
  navy: [19, 43, 66],
  gold: [234, 196, 122],
  ink: [23, 46, 68],
  muted: [83, 101, 120],
  paper: [247, 248, 250],
  white: [255, 255, 255],
  line: [224, 230, 235],
  rowAlt: [242, 245, 248],
  ok: [22, 121, 79],
  bad: [185, 45, 45],
};

// Only text and fixed local images are drawn; no HTML, scripts or remote report service.
export async function createResultPdf(result, profile, language = 'tr') {
  assetsPromise ||= loadAssets().catch(error => {assetsPromise = null; throw error;});
  const {jsPDF, regular, bold, logo, createReportModel, reportFilename} = await assetsPromise;
  const model = createReportModel(result, profile, language);
  model.title = model.title.replace('â', 'a');
  const en = language === 'en', copy = (tr, english) => en ? english : tr;
  const pdf = new jsPDF({unit: 'mm', format: 'a4', compress: true, putOnlyUsedFonts: true});
  pdf.addFileToVFS('Manrope-Regular.ttf', binary(regular));
  pdf.addFont('Manrope-Regular.ttf', 'Manrope', 'normal');
  pdf.addFileToVFS('Manrope-Bold.ttf', binary(bold));
  pdf.addFont('Manrope-Bold.ttf', 'Manrope', 'bold');
  pdf.setLanguage(en ? 'en-GB' : 'tr-TR');
  pdf.setProperties({title: model.title, subject: `${model.phase} - ${model.code}`, author: 'Metin Tiryaki', creator: 'Blanchard Türkiye Eğitim Değerlendirmesi'});
  const text = (value, x, y, size = 10, color = colors.ink, weight = 'normal', options = {}) => {
    pdf.setFont('Manrope', weight); pdf.setFontSize(size); pdf.setTextColor(...color);
    pdf.text(String(value), x, y, options);
  };
  const lines = (value, width, size, weight = 'normal') => {
    pdf.setFont('Manrope', weight); pdf.setFontSize(size);
    return pdf.splitTextToSize(String(value), width);
  };
  const card = (y, height, color = colors.white) => {
    pdf.setFillColor(...color); pdf.setDrawColor(...colors.line);
    pdf.roundedRect(18, y, 174, height, 4, 4, 'FD');
  };
  const background = () => {pdf.setFillColor(...colors.paper); pdf.rect(0, 0, 210, 297, 'F');};
  background();
  const hasQuestionTable = result.phase === 'post' && Array.isArray(profile?.questions) && profile.questions.length > 0 && result.answers && typeof result.answers === 'object';
  const headerH = hasQuestionTable ? 45 : 60;
  pdf.setFillColor(...colors.navy); pdf.rect(0, 0, 210, headerH, 'F');
  text('BLANCHARD TÜRKİYE', 18, hasQuestionTable ? 11 : 15, 8, colors.gold, 'bold');
  text(copy('Yapay Zeka Eğitimi', 'AI Training'), 18, hasQuestionTable ? 21.5 : 29, hasQuestionTable ? 16.5 : 19, colors.white, 'bold');
  text(copy('Değerlendirme Sonucu', 'Assessment Result'), 18, hasQuestionTable ? 30 : 39, hasQuestionTable ? 16.5 : 19, colors.white, 'bold');
  text(model.phase, 18, hasQuestionTable ? 39.5 : 52, 9.5, colors.gold, 'bold');
  pdf.setFillColor(255, 253, 247); pdf.roundedRect(137, hasQuestionTable ? 9 : 14, 55, hasQuestionTable ? 21 : 25, 3, 3, 'F');
  pdf.addImage(logo, 'PNG', 142, hasQuestionTable ? 13 : 19, 45, 45 * 134 / 434);
  text('Metin Tiryaki', 164.5, hasQuestionTable ? 38.5 : 50, 9, colors.white, 'normal', {align: 'center'});

  const nameLines = lines(model.name, 160, 13, 'bold');
  const extraNameHeight = Math.max(0, nameLines.length - 1) * 5.5;
  const participantTop = hasQuestionTable ? 50 : 70;
  const participantHeight = (hasQuestionTable ? 36 : 56) + extraNameHeight;
  card(participantTop, participantHeight);
  text(copy('KATILIMCI', 'PARTICIPANT'), 25, participantTop + 7, 7.5, colors.muted, 'bold');
  nameLines.forEach((line, index) => text(line, 25, participantTop + 14.5 + index * 5.5, 13, colors.ink, 'bold'));
  const metaY = participantTop + (hasQuestionTable ? 21.5 : 31) + extraNameHeight;
  text(copy('Katılımcı kodu', 'Participant code'), 25, metaY, 7.5, colors.muted);
  text(model.code, 25, metaY + 4.8, 9.5, colors.ink, 'bold');
  text(copy('Grup', 'Group'), 120, metaY, 7.5, colors.muted);
  text(model.group, 120, metaY + 4.8, 9.5, colors.ink, 'bold');
  text(model.dateLabel, 25, metaY + (hasQuestionTable ? 10.8 : 17), 7.5, colors.muted);

  let y = participantTop + participantHeight + (hasQuestionTable ? 5 : 10);
  const scoreCardH = hasQuestionTable ? 31 : 46;
  card(y, scoreCardH, colors.navy);
  text(copy('BU DENEMENİN PUANI', 'THIS ATTEMPT’S SCORE'), 25, y + (hasQuestionTable ? 7.5 : 10), 7.5, colors.gold, 'bold');
  text(model.score, 25, y + (hasQuestionTable ? 23.5 : 32), hasQuestionTable ? 26 : 35, colors.white, 'bold');
  text('/ 100', hasQuestionTable ? 48 : 54, y + (hasQuestionTable ? 23.5 : 32), 11, colors.gold);
  [[model.correct, copy('doğru', 'correct')], [model.wrong, copy('yanlış', 'wrong')], [model.empty, copy('boş', 'unanswered')]].forEach(([value, label], index) => {
    const x = 108 + index * 30;
    text(value, x, y + (hasQuestionTable ? 17.5 : 24), hasQuestionTable ? 17 : 22, colors.white, 'bold', {align: 'center'});
    text(label, x, y + (hasQuestionTable ? 25 : 33), 7.5, colors.white, 'normal', {align: 'center'});
  });
  y += scoreCardH + (hasQuestionTable ? 5.2 : 8);
  text(`${copy('Kullanılan süre', 'Time taken')}: ${model.elapsedLabel}`, 20, y, 8.2, colors.muted);
  y += hasQuestionTable ? 4.2 : 9;
  if (model.comparison) {
    const compH = hasQuestionTable ? 20 : 29;
    card(y, compH);
    const comparison = model.comparison;
    const delta = `${comparison.delta > 0 ? '+' : ''}${comparison.delta}`;
    [[copy('Ön test', 'Pre-test'), `${comparison.baseline}/100`], [copy('Son test', 'Post-test'), `${comparison.current}/100`], [copy('Puan farkı', 'Score difference'), delta]].forEach(([label, value], index) => {
      const x = 47 + index * 58;
      text(label, x, y + (hasQuestionTable ? 6.5 : 9), 7.5, colors.muted, 'normal', {align: 'center'});
      text(value, x, y + (hasQuestionTable ? 15 : 21), hasQuestionTable ? 13.5 : 16, colors.ink, 'bold', {align: 'center'});
    });
    y += compH + (hasQuestionTable ? 5 : 10);
  }
  if (hasQuestionTable) {
    const questions = profile.questions;
    const preAnswers = result.baselineAnswers && typeof result.baselineAnswers === 'object' ? result.baselineAnswers : null;
    const postAnswers = result.answers;
    const grade = (answersMap, q) => {
      if (!answersMap) return {label: '–', color: colors.muted};
      const val = answersMap[q.id];
      if (!Number.isInteger(val) || val < 0 || val >= q.options.length) return {label: copy('Boş', '–'), color: colors.muted};
      return val === q.correct
        ? {label: copy('D', 'C'), color: colors.ok}
        : {label: copy('Y', 'W'), color: colors.bad};
    };
    const rowH = 5.4;
    const tableH = 13.5 + questions.length * rowH;
    card(y, tableH);
    text(copy('SORU BAZLI GELİŞİM', 'QUESTION-BY-QUESTION PROGRESS'), 24, y + 6.5, 7.5, colors.muted, 'bold');
    const colPreX = 148;
    const colPostX = 176;
    text(copy('İlk sınav', 'Pre-test'), colPreX, y + 6.5, 7.5, colors.muted, 'bold', {align: 'center'});
    text(copy('Son sınav', 'Post-test'), colPostX, y + 6.5, 7.5, colors.muted, 'bold', {align: 'center'});
    pdf.setDrawColor(...colors.line);
    pdf.line(22, y + 9.2, 188, y + 9.2);
    questions.forEach((q, idx) => {
      const rowTop = y + 10.5 + idx * rowH;
      if (idx % 2 === 1) {
        pdf.setFillColor(...colors.rowAlt);
        pdf.rect(20, rowTop - 0.8, 170, rowH, 'F');
      }
      const baselineY = rowTop + 3.1;
      const topic = q.topic ? ` · ${q.topic}` : '';
      const rowLabel = `${copy('Soru', 'Q')} ${idx + 1}${topic}`;
      const clipped = rowLabel.length > 54 ? `${rowLabel.slice(0, 53)}…` : rowLabel;
      text(clipped, 24, baselineY, 8, colors.ink, 'normal');
      const pre = grade(preAnswers, q);
      const post = grade(postAnswers, q);
      text(pre.label, colPreX, baselineY, 8.2, pre.color, 'bold', {align: 'center'});
      text(post.label, colPostX, baselineY, 8.2, post.color, 'bold', {align: 'center'});
    });
    y += tableH + 5;
  }
  text(copy('SONUCUN HAKKINDA', 'ABOUT YOUR RESULT'), 20, y, 7.5, colors.muted, 'bold');
  y += hasQuestionTable ? 5 : 7;
  for (const notice of model.notices) {
    const wrapped = lines(notice, 168, hasQuestionTable ? 8 : 9);
    const step = hasQuestionTable ? 4.1 : 4.7;
    const height = wrapped.length * step;
    if (y + height > 276) {
      pdf.addPage(); background();
      text(model.title, 18, 22, 12, colors.ink, 'bold'); y = 34;
    }
    wrapped.forEach((line, index) => text(line, 20, y + index * step, hasQuestionTable ? 8 : 9, colors.muted));
    y += height + (hasQuestionTable ? 2.5 : 4);
  }
  const pageCount = pdf.getNumberOfPages();
  for (let page = 1; page <= pageCount; page++) {
    pdf.setPage(page); pdf.setDrawColor(...colors.line); pdf.line(18, 282, 192, 282);
    text('Blanchard Türkiye · Metin Tiryaki', 18, 289, 8, colors.muted);
    text(`${page} / ${pageCount}`, 192, 289, 8, colors.muted, 'normal', {align: 'right'});
  }
  return {blob: pdf.output('blob'), filename: reportFilename(result, profile).replace(/^OZAK-/, 'BLANCHARD-')};
}

export async function downloadResultPdf(result, profile, language) {
  const {blob, filename} = await createResultPdf(result, profile, language);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url; anchor.download = filename;
  document.body.append(anchor); anchor.click(); anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
