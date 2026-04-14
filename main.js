// async function carregarUsuarios() {
//     const url = 'https://jsonplaceholder.typicode.com/users';
//     const container = document.getElementById('lista-usuarios');

//     try {
//         const resposta = await fetch(url);
        
//         if (!resposta.ok) throw new Error("Erro ao acessar a API");

//         const usuarios = await resposta.json();

//         container.innerHTML = usuarios.map(usuario => `
//             <div class="user-card">
//                 <p><strong>Nome:</strong> ${usuario.name}</p>
//                 <p><strong>Email:</strong> ${usuario.email}</p>
//             </div>
//         `).join('');

//     } catch (erro) {
//         container.innerHTML = <p style="color: red;">Erro: ${erro.message}</p>;
//         console.error("Ops! Algo deu errado:", erro);
//     }
// }

// carregarUsuarios();

// async function buscarPosts() {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const posts = await res.json();
//     const container = document.getElementById('posts-container');
    
//     container.innerHTML = posts.slice(0, 5).map(post => `
//         <div>
//             <h3>${post.title}</h3>
//             <p>${post.body}</p>
//         </div>
//     `).join('');
// }

// async function carregarUsuarios() {
//     const res = await fetch('https://jsonplaceholder.typicode.com/users');
//     const usuarios = await res.json();
//     const lista = document.getElementById('lista-nomes');
//     lista.innerHTML = usuarios.map(u => <li>${u.name}</li>).join('');
// }

// buscarPosts();

// async function buscarUsuarioPorId() {
//     const id = document.getElementById('input-id').value;
//     const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
//     const u = await res.json();
//     document.getElementById('resultado-id').innerHTML = <p>${u.name} - ${u.phone}</p>;
// }

// async function listarUsuarios() {
//     const res = await fetch('https://jsonplaceholder.typicode.com/users');
//     const users = await res.json();
//     document.getElementById('lista-clicavel').innerHTML = users.map(u => `
//         <div onclick="alert('Email: ${u.email}\\nTel: ${u.phone}\\nEmpresa: ${u.company.name}')" style="cursor:pointer; border:1px solid #ccc; margin:5px; padding:5px">
//             ${u.name} (Clique aqui)
//         </div>
//     `).join('');
// }

// let todosPosts = [];
// async function pegarPosts() {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     todosPosts = await res.json();
// }

// function filtrarPosts() {
//     const termo = document.getElementById('filtro-texto').value.toLowerCase();
//     const filtrados = todosPosts.filter(p => p.title.toLowerCase().includes(termo));
//     document.getElementById('posts-filtrados').innerHTML = filtrados.map(p => <p>${p.title}</p>).join('');
// }

// listarUsuarios();
// pegarPosts();

// async function carregarCards() {
//     const status = document.getElementById('status');
//     const container = document.getElementById('container-cards');

//     status.innerHTML = "Carregando...";

//     try {
//         const res = await fetch('https://jsonplaceholder.typicode.com/users');
//         const users = await res.json();
//         status.innerHTML = ""; 
//         container.innerHTML = users.map(u => `
//             <div style="border:1px solid #000; margin:10px; padding:10px; width:200px">
//                 <h4>${u.name}</h4>
//                 <p>${u.email}</p>
//                 <small>${u.address.city}</small>
//             </div>
//         `).join('');
//     } catch (erro) {
//         status.innerHTML = "Erro ao carregar dados";
//     }
// }

// async function forçarErro() {
//     try {
//         await fetch('https://api-que-nao-existe.com.br');
//     } catch (e) {
//         alert("Erro ao carregar dados");
//     }
// }

// carregarCards();

// async function buscarCep() {
//     const cep = document.getElementById('cep').value;
//     const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
//     const d = await res.json();
//     document.getElementById('end').innerHTML = ${d.logradouro}, ${d.bairro}, ${d.localidade};
// }

// document.getElementById('formUser').onsubmit = async (e) => {
//     e.preventDefault();
//     const dados = {
//         nome: document.getElementById('nome').value,
//         email: document.getElementById('email').value
//     };

//     const res = await fetch('https://jsonplaceholder.typicode.com/users', {
//         method: 'POST',
//         body: JSON.stringify(dados),
//         headers: { 'Content-type': 'application/json' }
//     });
//     const resposta = await res.json();
//     console.log("Resposta da API:", resposta);
//     alert("Dados enviados! Olhe o console.");
// };