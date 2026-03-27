let feedbackStore = []
let nextId = 1

export function getFeedback() {
  return [...feedbackStore]
}

export function addFeedback(entry) {
  const item = { id: nextId++, ...entry }
  feedbackStore = [item, ...feedbackStore]
  return item
}

export function deleteFeedback(id) {
  feedbackStore = feedbackStore.filter((item) => item.id !== id)
}

export function resetFeedback() {
  feedbackStore = []
  nextId = 1
}
