const confessions = [];
let nextConfessionId = 0;

const VALID_CATEGORIES = ["bug", "deadline", "imposter", "vibe-code"];

function validateConfessionInput(confessionData) {
  if (!confessionData) return { status: 400, body: { msg: "bad" } };
  if (!confessionData.text) return { status: 400, body: { msg: "need text" } };
  if (confessionData.text.length >= 500) {
    return { status: 400, body: { error: "text too big, must be less than 500 characters long buddy" } };
  }
  if (confessionData.text.length <= 0) return { status: 400, body: "too short" };
  if (!VALID_CATEGORIES.includes(confessionData.category)) {
    return { status: 400, body: "category not in stuff" };
  }
  return null;
}

function saveConfession(confessionData) {
  const confession = {
    id: ++nextConfessionId,
    text: confessionData.text,
    category: confessionData.category,
    created_at: new Date()
  };
  confessions.push(confession);
  console.log("added one info " + confession.id);
  return confession;
}

function createConfession(confessionData) {
  const validationError = validateConfessionInput(confessionData);
  if (validationError) {
    return { success: false, status: validationError.status, body: validationError.body };
  }
  return { success: true, confession: saveConfession(confessionData) };
}

function getAllConfessions() {
  // Keep the original newest-first API behavior explicit.
  const sortedConfessions = confessions.sort(
    (first, second) => second.created_at - first.created_at
  );
  return { data: sortedConfessions, count: sortedConfessions.length };
}

function getConfessionById(id) {
  const confessionId = parseInt(id);
  const confession = confessions.find(
    currentConfession => currentConfession.id === confessionId
  );
  if (!confession) return { success: false, status: 404, body: { msg: "not found" } };
  if (!confession.text) return { success: false, status: 500, body: "broken" };
  console.log("found info with " + confession.text.length + " chars");
  return { success: true, confession };
}

function getConfessionsByCategory(category) {
  if (!VALID_CATEGORIES.includes(category)) {
    return { success: false, status: 400, body: { msg: "invalid category" } };
  }

  // Preserve the original endpoint's reverse ordering for compatibility.
  const filteredConfessions = confessions
    .filter(confession => confession.category === category)
    .reverse();

  return { success: true, confessions: filteredConfessions };
}

function deleteConfession(id, deleteToken) {
  if (deleteToken !== process.env.DELETE_TOKEN) {
    return { success: false, status: 403, body: { msg: "no permission" } };
  }
  if (!id) return { success: false, status: 400, body: "no id" };

  const confessionId = parseInt(id);
  const confessionIndex = confessions.findIndex(
    confession => confession.id === confessionId
  );

  if (confessionIndex === -1) {
    return { success: false, status: 404, body: { msg: "not found buddy" } };
  }

  const deletedConfessions = confessions.splice(confessionIndex, 1);
  console.log("deleted something");
  return { success: true, body: { msg: "ok", item: deletedConfessions[0] } };
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession
};
