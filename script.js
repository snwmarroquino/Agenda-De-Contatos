

let contatos = JSON.parse(localStorage.getItem('contatos_magnata')) || [];
let editIndex = -1;

const listaContatosEl = document.getElementById('listaContatos');
const totalContatosEl = document.getElementById('totalContatos');
const filterInput = document.getElementById('filterInput');

// Inicialização
render();

function handleSave() {
    const nome = document.getElementById('inputNome').value;
    const email = document.getElementById('inputEmail').value;
    const telefone = document.getElementById('inputTelefone').value;

    if (!nome || !email || !telefone) return alert("Preencha todos os campos!");

    const novoContato = { nome, email, telefone };

    if (editIndex === -1) {
        contatos.push(novoContato);
    } else {
        contatos[editIndex] = novoContato;
        editIndex = -1;
        document.getElementById('btnSalvar').innerText = "Cadastrar";
    }

    saveAndRender();
    clearInputs();
}

function deleteContact(index) {
    if (confirm("Deseja excluir este contato?")) {
        contatos.splice(index, 1);
        saveAndRender();
    }
}

function editContact(index) {
    const c = contatos[index];
    document.getElementById('inputNome').value = c.nome;
    document.getElementById('inputEmail').value = c.email;
    document.getElementById('inputTelefone').value = c.telefone;
    
    editIndex = index;
    document.getElementById('btnSalvar').innerText = "Atualizar";
    window.scrollTo(0, 0);
}

// Filtro em tempo real
filterInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    render(term);
});

function saveAndRender() {
    localStorage.setItem('contatos_magnata', JSON.stringify(contatos));
    render();
}

function render(filter = "") {
    listaContatosEl.innerHTML = "";
    const filtered = contatos.filter(c => c.nome.toLowerCase().includes(filter));

    filtered.forEach((c, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.nome}</td>
            <td>${c.email}</td>
            <td>${c.telefone}</td>
            <td>
                <button class="btn-edit" onclick="editContact(${index})">Alterar</button>
                <button class="btn-delete" onclick="deleteContact(${index})">Excluir</button>
            </td>
        `;
        listaContatosEl.appendChild(tr);
    });

    totalContatosEl.innerText = `Total de Contatos: ${filtered.length}`;
}

function clearInputs() {
    document.querySelectorAll('input:not(#filterInput)').forEach(i => i.value = "");
}