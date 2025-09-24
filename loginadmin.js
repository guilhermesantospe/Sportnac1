document.addEventListener('DOMContentLoaded' , () => {
     const usuarios = [
            {nome: "Ana"  , email:  "robson@email.com", status: "Ativo"},
            {nome: "kaka" , email: "kaka@email.com", status: "Inativo"},
            {nome: "maria", email:"maria@email.com", status: "Ativo"}

     ]
});

const tabela = document.getElementById('tabelaUsuarios');
const ativosElement = document.getElementById('ativos');
const novosElement = document.getElementById('novos');
const faturamentoElement = document.getElementById('faturamento');
const btnTema = document.getElementById('btnTema');

function mostrarUsuarios(){
    tabela.innerHTML = "";
    usuarios.forEach(usuario => {
        const linha = `
        <tr>
            <td>${usuario.nome}</td>
            <td>${usuario.email}</td>
            <td>${usuario.status}</td>
        </tr>

        `;
        tabela.innerHTMl += linha;
    });
}
function atualizarCards(){
    const ativos = usuarios.filter(u => u.status === "Ativo").length;
    ativosElement. textContent = ativos;
    novosElement.textContent = usuarios.length;
    const faturamento = ativos * 100;
    faturamentoElement.textContent = "R$" + faturamento + ",00";
}

btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

mostrarUsuarios();
atualizarCards();