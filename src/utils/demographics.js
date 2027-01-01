const CATEGORY_KEYS = {
  race: 'race',
  age: 'age',
  gender: 'gender',
}

export function formatScore(score) {
  return `${(Number(score) * 100).toFixed(2)}%`
}

export function formatLabel(category, value) {
  if (!value) return ''
  if (category === 'gender') return value.toUpperCase()
  if (category === 'age') return value
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function sortedOptions(scores = {}) {
  return Object.entries(scores)
    .map(([name, score]) => ({ name, score: Number(score) || 0 }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
}

export function topPrediction(scores = {}) {
  return sortedOptions(scores)[0] || { name: '', score: 0 }
}

export function defaultSelections(demographics) {
  return {
    race: topPrediction(demographics?.race).name,
    age: topPrediction(demographics?.age).name,
    gender: topPrediction(demographics?.gender).name,
  }
}

export function categoryScores(demographics, category) {
  return demographics?.[CATEGORY_KEYS[category]] || {}
}
