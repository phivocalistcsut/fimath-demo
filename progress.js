"use strict";

const FimathProgress = (() => {
  const { courses, questions } = FimathBank;
  const practiceIds = new Set(Object.values(courses).flatMap(course => course.topics.flatMap(topic => topic.practice)));
  const exams = new Map(Object.entries(courses).flatMap(([grade, course]) =>
    course.exams.map(exam => [exam.id, { ...exam, grade: Number(grade) }])));
  const baseKey = "fimath-demo.learning.v1";
  const keyFor = uid => uid ? `${baseKey}.account.${uid}` : baseKey;
  const validAttemptId = id => typeof id === "string" && /^[A-Za-z0-9-]{3,96}$/.test(id);
  const mapOrEmpty = value => value && typeof value === "object" && !Array.isArray(value) ? value : {};

  function parseAnswer(raw) {
    if (typeof raw !== "string") return NaN;
    const answer = raw.trim().replaceAll("−", "-").replaceAll(",", ".");
    const part = "[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)";
    const match = answer.match(new RegExp(`^(${part})(?:\\s*/\\s*(${part}))?(\\s*%)?$`));
    if (!match || (match[2] !== undefined && Number(match[2]) === 0)) return NaN;
    const value = Number(match[1]) / (match[2] === undefined ? 1 : Number(match[2])) / (match[3] ? 100 : 1);
    return Number.isFinite(value) ? value : NaN;
  }

  function isAnswered(question, answer) {
    return question.type === "number" ? Number.isFinite(parseAnswer(answer)) : question.options.includes(answer);
  }

  function isCorrect(question, answer) {
    if (question.type !== "number") return question.answer === answer;
    return Math.abs(parseAnswer(answer) - question.answer) <= 1e-8;
  }

  function completedExam(id, item, finished, reason, answers) {
    const exam = exams.get(item);
    if (!validAttemptId(id) || !exam || !Number.isSafeInteger(finished) || finished < 0
      || finished > 4102444800000 || !["manual", "time"].includes(reason)) return null;
    const answersForExam = Object.fromEntries(exam.ids
      .filter(qid => typeof answers[qid] === "string" && answers[qid].length <= 96 && isAnswered(questions[qid], answers[qid]))
      .map(qid => [qid, answers[qid]]));
    const correct = exam.ids.filter(qid => isCorrect(questions[qid], answersForExam[qid])).length;
    return {
      id, item, title: exam.title, mode: "exam", grade: exam.grade, ids: exam.ids,
      answers: answersForExam, finished, reason, correct, unanswered: exam.ids.length - Object.keys(answersForExam).length
    };
  }

  function decodeExam(id, data) {
    if (typeof data?.answersJson !== "string" || data.answersJson.length > 2400) return null;
    try {
      return completedExam(id, data.item, data.finished, data.reason, mapOrEmpty(JSON.parse(data.answersJson)));
    } catch {
      return null;
    }
  }

  function encodeExam(result) {
    return {
      item: result.item, finished: result.finished, reason: result.reason,
      answersJson: JSON.stringify(result.answers)
    };
  }

  function decodePractice(id, data) {
    return practiceIds.has(id) && data?.tried === true ? { correct: data.correct === true } : null;
  }

  function localProgress(snapshot) {
    const practice = Object.fromEntries(Object.entries(mapOrEmpty(snapshot.practice))
      .filter(([id, entry]) => practiceIds.has(id) && typeof entry?.correct === "boolean"));
    const exams = Object.values(mapOrEmpty(snapshot.results))
      .filter(entry => entry?.mode === "exam")
      .map(entry => completedExam(entry.id, entry.item, entry.finished, entry.reason, mapOrEmpty(entry.answers)))
      .filter(Boolean);
    return { practice, exams };
  }

  function newProgress(snapshot, progress) {
    const practice = Object.fromEntries(Object.entries(progress.practice)
      .filter(([id, entry]) => !snapshot.practice[id] || entry.correct && !snapshot.practice[id].correct));
    const exams = progress.exams.filter(entry => !Object.hasOwn(snapshot.results, entry.id));
    return { practice, exams };
  }

  function merge(snapshot, progress) {
    const added = newProgress(snapshot, progress);
    Object.assign(snapshot.practice, added.practice);
    for (const result of added.exams) snapshot.results[result.id] = result;
    return Object.keys(added.practice).length > 0 || added.exams.length > 0;
  }

  return { keyFor, isAnswered, isCorrect, decodeExam, encodeExam, decodePractice, localProgress, newProgress, merge };
})();
