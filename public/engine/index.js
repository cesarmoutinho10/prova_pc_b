const dinheiro = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const buscarUsuarios = () => fetch('./engine/user.json').then(r => r.json())

async function prepararAcesso() {
    const lista = document.getElementById('perfil')
    if (!lista) return
    for (const u of await buscarUsuarios()) lista.add(new Option(u.name, u.id))
}

async function entrar() {
    const id = Number(document.getElementById('perfil').value)
    const usuario = (await buscarUsuarios()).find(u => u.id === id)
    if (!usuario) return alert('Não foi possível carregar o perfil. Tente novamente.')
    localStorage.setItem('perfilSupley', JSON.stringify(usuario))
    window.location.href = './dashboard.html'
}

function carregarPainel() {
    const u = JSON.parse(localStorage.getItem('perfilSupley'))
    if (!u) return window.location.replace('./index.html')
    document.getElementById('nome').textContent = 'Olá, ' + u.name
    document.getElementById('saldo').textContent = 'Seu saldo: ' + dinheiro(u.saldo)
    document.getElementById('pontos').textContent = 'Seus pontos: ' + u.pontos
    for (const item of u.extrato) {
        const li = document.createElement('li')
        li.className = 'list-group-item d-flex justify-content-between'
        const icone = item.valor < 0 ? 'bi-coin' : 'bi-cash-coin'
        li.innerHTML = `<span><i class="bi ${icone}"></i> ${item.descricao}<br><small>${item.data.split('-').reverse().join('/')}</small></span><strong class="${item.valor < 0 ? 'text-danger' : 'text-success'}">${dinheiro(item.valor)}</strong>`
        document.getElementById('extrato').appendChild(li)
    }
}

function sair() {
    localStorage.removeItem('perfilSupley')
    window.location.href = './index.html'
}

prepararAcesso()
