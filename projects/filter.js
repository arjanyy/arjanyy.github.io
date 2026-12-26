const tools = document.querySelector('#tools')
const query = document.querySelector('#query')
const web = document.querySelector('#web')
const cards = [...document.querySelectorAll('article')]
const filters = [...tools.querySelectorAll('button')]
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const text = cards.map(card => normalize(card.id + ' ' + card.textContent))
let group = filters[0]
function update() {
  const words = normalize(query.value.trim()).split(/\s+/)
  let count = 0
  cards.forEach((card, i) => {
    card.hidden = (group !== filters[0] && card.dataset.group !== group.textContent)
      || (web.checked && !card.querySelector('.try'))
      || !words.every(word => text[i].includes(word))
    if (!card.hidden) count++
  })
  filters.forEach(button => button.setAttribute('aria-pressed', String(button === group)))
  tools.querySelector('output').textContent = count + ' nga ' + cards.length
  document.querySelector('#empty').hidden = count !== 0
}
filters.forEach(button => button.onclick = () => {
  group = button
  update()
})
query.oninput = web.onchange = update
document.querySelector('#clear').onclick = () => {
  query.value = ''
  group = filters[0]
  web.checked = false
  update()
  query.focus()
}
update()
tools.hidden = false

const themeButton = document.getElementById('theme')
const refreshTheme = () => {themeButton.textContent=document.documentElement.dataset.theme==='light'?'Tema e errët':'Tema e çelët'}
themeButton.onclick = () => {
  const next=document.documentElement.dataset.theme==='light'?'dark':'light'
  document.documentElement.dataset.theme=next
  try{localStorage.setItem('ag-theme',next)}catch{}
  refreshTheme()
}
refreshTheme()
