// ============================================
// CONFIGURAÇÕES E CONSTANTES
// ============================================


const TEMAS_PREDEFINIDOS = [
    {
        id: 'padrao_geometrico',
        nome: 'Padrão Geométrico Azul',
        descricao: 'Formas geométricas em tons azuis',
        imagem: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&h=600&fit=crop'
    },
    {
        id: 'textura_azul',
        nome: 'Textura Azul',
        descricao: 'Textura suave em azul',
        imagem: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&h=600&fit=crop'
    },
    {
        id: 'ondas_turquesa',
        nome: 'Ondas Turquesa',
        descricao: 'Ondas suaves em tons turquesa',
        imagem: 'https://images.unsplash.com/photo-1557682268-e3955ed5d83f?w=800&h=600&fit=crop'
    },
    {
        id: 'formas_geometricas',
        nome: 'Formas Geométricas',
        descricao: 'Padrão de formas abstratas',
        imagem: 'https://images.unsplash.com/photo-1557682260-96773eb01377?w=800&h=600&fit=crop'
    },
    {
        id: 'minimalista_claro',
        nome: 'Minimalista Claro',
        descricao: 'Design minimalista e clean',
        imagem: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=600&fit=crop'
    },
    {
        id: 'tema_premium',
        nome: 'Tema Premium',
        descricao: 'Design elegante e sofisticado',
        imagem: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=800&h=600&fit=crop'
    },
    {
        id: 'gradiente_crepusculo',
        nome: 'Gradiente Crepúsculo',
        descricao: 'Gradiente inspirado no pôr do sol',
        imagem: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&h=600&fit=crop&sat=-100'
    }
];

const CATEGORIAS_PADRAO = [
  { id: 1, nome: 'Alimentação', cor: '#FF6B6B', icone: 'utensils' },
  { id: 2, nome: 'Transporte', cor: '#4ECDC4', icone: 'car' },
  { id: 3, nome: 'Lazer', cor: '#FFE66D', icone: 'gamepad' },
  { id: 4, nome: 'Saúde', cor: '#95E1D3', icone: 'heartbeat' },
  { id: 5, nome: 'Educação', cor: '#A8E6CF', icone: 'book' },
  { id: 6, nome: 'Moradia', cor: '#C7CEEA', icone: 'home' },
  { id: 7, nome: 'Outros', cor: '#B4B4B8', icone: 'ellipsis-h' }
];

const TRANSACOES_EXEMPLO = [
  { id: 1, tipo: 'receita', valor: 5000, descricao: 'Salário Novembro', categoria_id: 7, data: '2024-11-01', metodo: 'pix' },
  { id: 2, tipo: 'despesa', valor: 850.50, descricao: 'Supermercado Mensal', categoria_id: 1, data: '2024-11-02', metodo: 'debito' },
  { id: 3, tipo: 'despesa', valor: 200, descricao: 'Uber e Transporte', categoria_id: 2, data: '2024-11-03', metodo: 'credito' },
  { id: 4, tipo: 'despesa', valor: 150, descricao: 'Cinema e Pipoca', categoria_id: 3, data: '2024-10-28', metodo: 'debito' },
  { id: 5, tipo: 'receita', valor: 5000, descricao: 'Salário Outubro', categoria_id: 7, data: '2024-10-01', metodo: 'pix' },
  { id: 6, tipo: 'despesa', valor: 120, descricao: 'Consulta Médica', categoria_id: 4, data: '2024-10-15', metodo: 'dinheiro' },
  { id: 7, tipo: 'despesa', valor: 300, descricao: 'Curso Online', categoria_id: 5, data: '2024-10-10', metodo: 'credito' },
  { id: 8, tipo: 'despesa', valor: 1200, descricao: 'Aluguel Outubro', categoria_id: 6, data: '2024-10-05', metodo: 'pix' },
  { id: 9, tipo: 'receita', valor: 500, descricao: 'Freelance', categoria_id: 7, data: '2024-10-20', metodo: 'pix' },
  { id: 10, tipo: 'despesa', valor: 80, descricao: 'Restaurante', categoria_id: 1, data: '2024-10-22', metodo: 'debito' }
];

const USUARIO_DEMO = {
  id: 1,
  nome: 'Usuário Teste',
  email: 'teste@exemplo.com',
  senha: 'Teste@123',
  tema_preferido: 'escuro',
  tema_atual: 'ondas_turquesa',
  tema_opacidade: 80,
  imagem_tema_personalizada: null
};

// ============================================
// VARIÁVEIS GLOBAIS - Armazenamento em memória
// ============================================

let usuarioLogado = null;
let transacoes = [];
let categorias = [];
let usuarios = [];
let chartDespesasCategoria = null;
let chartReceitasDespesas = null;
let chartRelatorioPizza = null;
let chartRelatorioLinha = null;

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  inicializarDados();
  configurarEventos();
  navegarPara(window.location.hash || '#login');
});

window.addEventListener('hashchange', function() {
  navegarPara(window.location.hash);
});

function inicializarDados() {
  // Inicializar dados em memória
  if (usuarios.length === 0) {
    usuarios = [JSON.parse(JSON.stringify(USUARIO_DEMO))];
  }
  
  if (categorias.length === 0) {
    categorias = JSON.parse(JSON.stringify(CATEGORIAS_PADRAO));
  }
  
  if (transacoes.length === 0) {
    transacoes = JSON.parse(JSON.stringify(TRANSACOES_EXEMPLO));
  }
}

// ============================================
// NAVEGAÇÃO
// ============================================

function navegarPara(hash) {
  const pagina = hash.replace('#', '') || 'login';
  
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  
  const paginaElemento = document.getElementById(`page-${pagina}`);
  if (paginaElemento) {
    paginaElemento.style.display = 'block';
  }
  
  const paginasAutenticadas = ['dashboard', 'transacoes', 'categorias', 'relatorios', 'perfil'];
  
  if (paginasAutenticadas.includes(pagina)) {
    if (!usuarioLogado) {
      window.location.hash = '#login';
      return;
    }
    document.getElementById('header').style.display = 'block';
    atualizarHeader();
    aplicarTema();
  } else {
    document.getElementById('header').style.display = 'none';
  }
  
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === hash) {
      link.classList.add('active');
    }
  });
  
  switch(pagina) {
    case 'dashboard':
      carregarDashboard();
      break;
    case 'transacoes':
      carregarTransacoes();
      break;
    case 'categorias':
      carregarCategorias();
      break;
    case 'relatorios':
      carregarRelatorios();
      break;
    case 'perfil':
      carregarPerfil();
      break;
  }
}

function atualizarHeader() {
  if (usuarioLogado) {
    document.getElementById('user-name').textContent = usuarioLogado.nome;
    document.getElementById('user-avatar').src = usuarioLogado.foto_perfil;
  }
}

// ============================================
// AUTENTICAÇÃO
// ============================================

function configurarEventos() {
  document.getElementById('form-login').addEventListener('submit', fazerLogin);
  document.getElementById('form-cadastro').addEventListener('submit', fazerCadastro);
  document.getElementById('btn-logout').addEventListener('click', fazerLogout);
  document.getElementById('toggle-tema').addEventListener('click', alternarTemaInterface);
  
  document.getElementById('btn-nova-transacao').addEventListener('click', () => abrirModalTransacao());
  document.getElementById('form-transacao').addEventListener('submit', salvarTransacao);
  
  document.getElementById('btn-nova-categoria').addEventListener('click', () => abrirModalCategoria());
  document.getElementById('form-categoria').addEventListener('submit', salvarCategoria);
  
  document.getElementById('btn-limpar-filtros').addEventListener('click', limparFiltros);
  document.getElementById('filtro-tipo').addEventListener('change', aplicarFiltros);
  document.getElementById('filtro-categoria').addEventListener('change', aplicarFiltros);
  document.getElementById('filtro-data-inicio').addEventListener('change', aplicarFiltros);
  document.getElementById('filtro-data-fim').addEventListener('change', aplicarFiltros);
  
  document.getElementById('btn-gerar-relatorio').addEventListener('click', gerarRelatorio);
  document.getElementById('btn-exportar-csv').addEventListener('click', exportarCSV);
  
  document.getElementById('form-perfil').addEventListener('submit', salvarPerfil);
  document.getElementById('form-alterar-senha').addEventListener('submit', alterarSenha);
  document.getElementById('btn-alterar-foto').addEventListener('click', () => document.getElementById('perfil-foto-input').click());
  document.getElementById('perfil-foto-input').addEventListener('change', alterarFotoPerfil);
  
  document.getElementById('switch-tema-preferencia').addEventListener('change', alternarTemaPreferencia);
  document.getElementById('tema-opacidade').addEventListener('input', alterarOpacidadeTema);
  document.getElementById('btn-tema-upload').addEventListener('click', () => document.getElementById('tema-upload').click());
  document.getElementById('tema-upload').addEventListener('change', uploadTemaPersonalizado);
  document.getElementById('btn-remover-tema').addEventListener('click', removerTemaPersonalizado);
}

function fazerLogin(e) {
  e.preventDefault();
  
  const email = document.getElementById('login-email').value;
  const senha = document.getElementById('login-senha').value;
  
  const usuario = usuarios.find(u => u.email === email && u.senha === senha);
  
  if (usuario) {
    usuarioLogado = JSON.parse(JSON.stringify(usuario));
    mostrarToast('Login realizado com sucesso!', 'success');
    window.location.hash = '#dashboard';
  } else {
    mostrarToast('Email ou senha incorretos', 'error');
  }
}

function fazerCadastro(e) {
  e.preventDefault();
  
  const nome = document.getElementById('cadastro-nome').value;
  const email = document.getElementById('cadastro-email').value;
  const senha = document.getElementById('cadastro-senha').value;
  const confirmarSenha = document.getElementById('cadastro-confirmar-senha').value;
  
  if (senha !== confirmarSenha) {
    mostrarToast('As senhas não coincidem', 'error');
    return;
  }
  
  if (!validarSenhaForte(senha)) {
    mostrarToast('A senha deve conter pelo menos 6 caracteres, incluindo maiúscula, minúscula e número', 'error');
    return;
  }
  
  if (usuarios.find(u => u.email === email)) {
    mostrarToast('Este email já está cadastrado', 'error');
    return;
  }
  
  const novoUsuario = {
    id: Date.now(),
    nome,
    email,
    senha,
    foto_perfil: 'https://i.pravatar.cc/150?img=' + Math.floor(Math.random() * 70),
    tema_preferido: 'escuro',
    tema_atual: 'ondas_turquesa',
    tema_opacidade: 80,
    imagem_tema_personalizada: null
  };
  
  usuarios.push(novoUsuario);
  
  mostrarToast('Cadastro realizado com sucesso!', 'success');
  window.location.hash = '#login';
}

function fazerLogout() {
  usuarioLogado = null;
  mostrarToast('Logout realizado com sucesso!', 'success');
  window.location.hash = '#login';
}

function validarSenhaForte(senha) {
  return senha.length >= 6 && /[A-Z]/.test(senha) && /[a-z]/.test(senha) && /[0-9]/.test(senha);
}

// ============================================
// DASHBOARD
// ============================================

function carregarDashboard() {
  const dataAtual = new Date();
  const mesAtual = dataAtual.getMonth();
  const anoAtual = dataAtual.getFullYear();
  
  const transacoesMes = transacoes.filter(t => {
    const dataTransacao = new Date(t.data);
    return dataTransacao.getMonth() === mesAtual && dataTransacao.getFullYear() === anoAtual;
  });
  
  const receitas = transacoesMes.filter(t => t.tipo === 'receita').reduce((sum, t) => sum + t.valor, 0);
  const despesas = transacoesMes.filter(t => t.tipo === 'despesa').reduce((sum, t) => sum + t.valor, 0);
  const saldo = receitas - despesas;
  
  document.getElementById('stat-saldo').textContent = formatarMoeda(saldo);
  document.getElementById('stat-receitas').textContent = formatarMoeda(receitas);
  document.getElementById('stat-despesas').textContent = formatarMoeda(despesas);
  
  carregarGraficoDespesasCategoria();
  carregarGraficoReceitasDespesas();
  carregarUltimasTransacoes();
}

function carregarGraficoDespesasCategoria() {
  const dataAtual = new Date();
  const mesAtual = dataAtual.getMonth();
  const anoAtual = dataAtual.getFullYear();
  
  const despesas = transacoes.filter(t => {
    const dataTransacao = new Date(t.data);
    return t.tipo === 'despesa' && 
           dataTransacao.getMonth() === mesAtual && 
           dataTransacao.getFullYear() === anoAtual;
  });
  
  const despesasPorCategoria = {};
  
  despesas.forEach(t => {
    const categoria = categorias.find(c => c.id === t.categoria_id);
    const nomeCategoria = categoria ? categoria.nome : 'Outros';
    despesasPorCategoria[nomeCategoria] = (despesasPorCategoria[nomeCategoria] || 0) + t.valor;
  });
  
  const labels = Object.keys(despesasPorCategoria);
  const data = Object.values(despesasPorCategoria);
  const cores = labels.map(label => {
    const categoria = categorias.find(c => c.nome === label);
    return categoria ? categoria.cor : '#B4B4B8';
  });
  
  const ctx = document.getElementById('chart-despesas-categoria');
  
  if (chartDespesasCategoria) {
    chartDespesasCategoria.destroy();
  }
  
  chartDespesasCategoria = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: cores
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto')
          }
        }
      }
    }
  });
}

function carregarGraficoReceitasDespesas() {
  const dataAtual = new Date();
  const meses = [];
  const receitasData = [];
  const despesasData = [];
  
  for (let i = 5; i >= 0; i--) {
    const data = new Date(dataAtual.getFullYear(), dataAtual.getMonth() - i, 1);
    const mes = data.getMonth();
    const ano = data.getFullYear();
    
    meses.push(data.toLocaleDateString('pt-BR', { month: 'short' }));
    
    const transacoesMes = transacoes.filter(t => {
      const dataTransacao = new Date(t.data);
      return dataTransacao.getMonth() === mes && dataTransacao.getFullYear() === ano;
    });
    
    const receitas = transacoesMes.filter(t => t.tipo === 'receita').reduce((sum, t) => sum + t.valor, 0);
    const despesas = transacoesMes.filter(t => t.tipo === 'despesa').reduce((sum, t) => sum + t.valor, 0);
    
    receitasData.push(receitas);
    despesasData.push(despesas);
  }
  
  const ctx = document.getElementById('chart-receitas-despesas');
  
  if (chartReceitasDespesas) {
    chartReceitasDespesas.destroy();
  }
  
  chartReceitasDespesas = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: meses,
      datasets: [
        {
          label: 'Receitas',
          data: receitasData,
          backgroundColor: '#22C55E'
        },
        {
          label: 'Despesas',
          data: despesasData,
          backgroundColor: '#EF4444'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto')
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto-secundario')
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-borda')
          }
        },
        x: {
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto-secundario')
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-borda')
          }
        }
      }
    }
  });
}

function carregarUltimasTransacoes() {
  const tbody = document.querySelector('#ultimas-transacoes tbody');
  tbody.innerHTML = '';
  
  const ultimasTransacoes = [...transacoes]
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .slice(0, 5);
  
  if (ultimasTransacoes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><i class="fas fa-inbox"></i><p>Nenhuma transação encontrada</p></td></tr>';
    return;
  }
  
  ultimasTransacoes.forEach(t => {
    const categoria = categorias.find(c => c.id === t.categoria_id);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${formatarData(t.data)}</td>
      <td>${t.descricao}</td>
      <td>${categoria ? categoria.nome : 'N/A'}</td>
      <td><span class="badge badge-${t.tipo}">${t.tipo === 'receita' ? 'Receita' : 'Despesa'}</span></td>
      <td style="color: ${t.tipo === 'receita' ? '#22C55E' : '#EF4444'}; font-weight: 600;">${formatarMoeda(t.valor)}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ============================================
// TRANSAÇÕES
// ============================================

function carregarTransacoes() {
  preencherSelectCategorias('filtro-categoria');
  preencherSelectCategorias('transacao-categoria');
  aplicarFiltros();
}

function aplicarFiltros() {
  const tipo = document.getElementById('filtro-tipo').value;
  const categoriaId = parseInt(document.getElementById('filtro-categoria').value);
  const dataInicio = document.getElementById('filtro-data-inicio').value;
  const dataFim = document.getElementById('filtro-data-fim').value;
  
  let transacoesFiltradas = [...transacoes];
  
  if (tipo) {
    transacoesFiltradas = transacoesFiltradas.filter(t => t.tipo === tipo);
  }
  
  if (categoriaId) {
    transacoesFiltradas = transacoesFiltradas.filter(t => t.categoria_id === categoriaId);
  }
  
  if (dataInicio) {
    transacoesFiltradas = transacoesFiltradas.filter(t => t.data >= dataInicio);
  }
  
  if (dataFim) {
    transacoesFiltradas = transacoesFiltradas.filter(t => t.data <= dataFim);
  }
  
  renderizarTabelaTransacoes(transacoesFiltradas);
}

function limparFiltros() {
  document.getElementById('filtro-tipo').value = '';
  document.getElementById('filtro-categoria').value = '';
  document.getElementById('filtro-data-inicio').value = '';
  document.getElementById('filtro-data-fim').value = '';
  aplicarFiltros();
}

function renderizarTabelaTransacoes(transacoesParaRenderizar) {
  const tbody = document.querySelector('#tabela-transacoes tbody');
  tbody.innerHTML = '';
  
  if (transacoesParaRenderizar.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state"><i class="fas fa-inbox"></i><p>Nenhuma transação encontrada</p></td></tr>';
    return;
  }
  
  transacoesParaRenderizar
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .forEach(t => {
      const categoria = categorias.find(c => c.id === t.categoria_id);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${formatarData(t.data)}</td>
        <td>${t.descricao}</td>
        <td>${categoria ? categoria.nome : 'N/A'}</td>
        <td><span class="badge badge-${t.tipo}">${t.tipo === 'receita' ? 'Receita' : 'Despesa'}</span></td>
        <td>${t.metodo.toUpperCase()}</td>
        <td style="color: ${t.tipo === 'receita' ? '#22C55E' : '#EF4444'}; font-weight: 600;">${formatarMoeda(t.valor)}</td>
        <td>
          <button class="btn-icon" onclick="editarTransacao(${t.id})" title="Editar">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-icon" onclick="excluirTransacao(${t.id})" title="Excluir">
            <i class="fas fa-trash" style="color: var(--cor-erro);"></i>
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
}

function abrirModalTransacao(transacaoId = null) {
  const modal = document.getElementById('modal-transacao');
  const titulo = document.getElementById('modal-transacao-titulo');
  const form = document.getElementById('form-transacao');
  
  form.reset();
  
  if (transacaoId) {
    const transacao = transacoes.find(t => t.id === transacaoId);
    titulo.textContent = 'Editar Transação';
    document.getElementById('transacao-id').value = transacao.id;
    document.getElementById('transacao-tipo').value = transacao.tipo;
    document.getElementById('transacao-valor').value = transacao.valor;
    document.getElementById('transacao-descricao').value = transacao.descricao;
    document.getElementById('transacao-categoria').value = transacao.categoria_id;
    document.getElementById('transacao-data').value = transacao.data;
    document.getElementById('transacao-metodo').value = transacao.metodo;
  } else {
    titulo.textContent = 'Nova Transação';
    document.getElementById('transacao-id').value = '';
    document.getElementById('transacao-data').value = new Date().toISOString().split('T')[0];
  }
  
  modal.classList.add('active');
}

function salvarTransacao(e) {
  e.preventDefault();
  
  const id = document.getElementById('transacao-id').value;
  const tipo = document.getElementById('transacao-tipo').value;
  const valor = parseFloat(document.getElementById('transacao-valor').value);
  const descricao = document.getElementById('transacao-descricao').value;
  const categoria_id = parseInt(document.getElementById('transacao-categoria').value);
  const data = document.getElementById('transacao-data').value;
  const metodo = document.getElementById('transacao-metodo').value;
  
  if (valor <= 0) {
    mostrarToast('O valor deve ser positivo', 'error');
    return;
  }
  
  if (descricao.length < 3) {
    mostrarToast('A descrição deve ter pelo menos 3 caracteres', 'error');
    return;
  }
  
  if (id) {
    const index = transacoes.findIndex(t => t.id === parseInt(id));
    transacoes[index] = { id: parseInt(id), tipo, valor, descricao, categoria_id, data, metodo };
    mostrarToast('Transação atualizada com sucesso!', 'success');
  } else {
    const novaTransacao = {
      id: Date.now(),
      tipo,
      valor,
      descricao,
      categoria_id,
      data,
      metodo
    };
    transacoes.push(novaTransacao);
    mostrarToast('Transação adicionada com sucesso!', 'success');
  }
  
  fecharModal('modal-transacao');
  aplicarFiltros();
}

function editarTransacao(id) {
  abrirModalTransacao(id);
}

function excluirTransacao(id) {
  abrirModalConfirmacao(
    'Excluir Transação',
    'Tem certeza que deseja excluir esta transação?',
    () => {
      transacoes = transacoes.filter(t => t.id !== id);
      mostrarToast('Transação excluída com sucesso!', 'success');
      aplicarFiltros();
    }
  );
}

// ============================================
// CATEGORIAS
// ============================================

function carregarCategorias() {
  const grid = document.getElementById('categorias-grid');
  grid.innerHTML = '';
  
  if (categorias.length === 0) {
    grid.innerHTML = '<div class="empty-state"><i class="fas fa-tags"></i><p>Nenhuma categoria cadastrada</p></div>';
    return;
  }
  
  categorias.forEach(c => {
    const transacoesCategoria = transacoes.filter(t => t.categoria_id === c.id);
    const card = document.createElement('div');
    card.className = 'categoria-card';
    card.innerHTML = `
      <div class="categoria-header">
        <div class="categoria-icon" style="background-color: ${c.cor};">
          <i class="fas fa-${c.icone}"></i>
        </div>
        <div class="categoria-info">
          <h4>${c.nome}</h4>
          <p>${transacoesCategoria.length} transações</p>
        </div>
      </div>
      <div class="categoria-actions">
        <button class="btn btn-sm btn-secondary" onclick="editarCategoria(${c.id})">
          <i class="fas fa-edit"></i> Editar
        </button>
        <button class="btn btn-sm btn-danger" onclick="excluirCategoria(${c.id})">
          <i class="fas fa-trash"></i> Excluir
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function abrirModalCategoria(categoriaId = null) {
  const modal = document.getElementById('modal-categoria');
  const titulo = document.getElementById('modal-categoria-titulo');
  const form = document.getElementById('form-categoria');
  
  form.reset();
  
  if (categoriaId) {
    const categoria = categorias.find(c => c.id === categoriaId);
    titulo.textContent = 'Editar Categoria';
    document.getElementById('categoria-id').value = categoria.id;
    document.getElementById('categoria-nome').value = categoria.nome;
    document.getElementById('categoria-cor').value = categoria.cor;
    document.getElementById('categoria-icone').value = categoria.icone;
  } else {
    titulo.textContent = 'Nova Categoria';
    document.getElementById('categoria-id').value = '';
    document.getElementById('categoria-cor').value = '#2F81F7';
  }
  
  modal.classList.add('active');
}

function salvarCategoria(e) {
  e.preventDefault();
  
  const id = document.getElementById('categoria-id').value;
  const nome = document.getElementById('categoria-nome').value;
  const cor = document.getElementById('categoria-cor').value;
  const icone = document.getElementById('categoria-icone').value;
  
  if (nome.length < 3) {
    mostrarToast('O nome deve ter pelo menos 3 caracteres', 'error');
    return;
  }
  
  const categoriaExistente = categorias.find(c => c.nome.toLowerCase() === nome.toLowerCase() && c.id !== parseInt(id));
  if (categoriaExistente) {
    mostrarToast('Já existe uma categoria com este nome', 'error');
    return;
  }
  
  if (id) {
    const index = categorias.findIndex(c => c.id === parseInt(id));
    categorias[index] = { id: parseInt(id), nome, cor, icone };
    mostrarToast('Categoria atualizada com sucesso!', 'success');
  } else {
    const novaCategoria = {
      id: Date.now(),
      nome,
      cor,
      icone
    };
    categorias.push(novaCategoria);
    mostrarToast('Categoria adicionada com sucesso!', 'success');
  }
  
  fecharModal('modal-categoria');
  carregarCategorias();
}

function editarCategoria(id) {
  abrirModalCategoria(id);
}

function excluirCategoria(id) {
  const transacoesCategoria = transacoes.filter(t => t.categoria_id === id);
  
  if (transacoesCategoria.length > 0) {
    mostrarToast('Não é possível excluir uma categoria com transações associadas', 'error');
    return;
  }
  
  abrirModalConfirmacao(
    'Excluir Categoria',
    'Tem certeza que deseja excluir esta categoria?',
    () => {
      categorias = categorias.filter(c => c.id !== id);
      mostrarToast('Categoria excluída com sucesso!', 'success');
      carregarCategorias();
    }
  );
}

// ============================================
// RELATÓRIOS
// ============================================

function carregarRelatorios() {
  preencherSelectsMesAno();
  gerarRelatorio();
}

function preencherSelectsMesAno() {
  const selectMes = document.getElementById('relatorio-mes');
  const selectAno = document.getElementById('relatorio-ano');
  
  selectMes.innerHTML = '';
  selectAno.innerHTML = '';
  
  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  
  const dataAtual = new Date();
  const mesAtual = dataAtual.getMonth();
  const anoAtual = dataAtual.getFullYear();
  
  meses.forEach((mes, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = mes;
    if (index === mesAtual) option.selected = true;
    selectMes.appendChild(option);
  });
  
  for (let ano = anoAtual; ano >= anoAtual - 5; ano--) {
    const option = document.createElement('option');
    option.value = ano;
    option.textContent = ano;
    if (ano === anoAtual) option.selected = true;
    selectAno.appendChild(option);
  }
}

function gerarRelatorio() {
  const mes = parseInt(document.getElementById('relatorio-mes').value);
  const ano = parseInt(document.getElementById('relatorio-ano').value);
  
  const transacoesPeriodo = transacoes.filter(t => {
    const dataTransacao = new Date(t.data);
    return dataTransacao.getMonth() === mes && dataTransacao.getFullYear() === ano;
  });
  
  const receitas = transacoesPeriodo.filter(t => t.tipo === 'receita').reduce((sum, t) => sum + t.valor, 0);
  const despesas = transacoesPeriodo.filter(t => t.tipo === 'despesa').reduce((sum, t) => sum + t.valor, 0);
  const saldo = receitas - despesas;
  
  const maiorDespesa = transacoesPeriodo
    .filter(t => t.tipo === 'despesa')
    .sort((a, b) => b.valor - a.valor)[0];
  
  document.getElementById('rel-total-receitas').textContent = formatarMoeda(receitas);
  document.getElementById('rel-total-despesas').textContent = formatarMoeda(despesas);
  document.getElementById('rel-saldo-periodo').textContent = formatarMoeda(saldo);
  document.getElementById('rel-maior-despesa').textContent = maiorDespesa ? formatarMoeda(maiorDespesa.valor) : 'R$ 0,00';
  
  carregarGraficoRelatorioPizza(transacoesPeriodo);
  carregarGraficoRelatorioLinha();
  renderizarTabelaRelatorio(transacoesPeriodo);
}

function carregarGraficoRelatorioPizza(transacoesPeriodo) {
  const despesas = transacoesPeriodo.filter(t => t.tipo === 'despesa');
  const despesasPorCategoria = {};
  
  despesas.forEach(t => {
    const categoria = categorias.find(c => c.id === t.categoria_id);
    const nomeCategoria = categoria ? categoria.nome : 'Outros';
    despesasPorCategoria[nomeCategoria] = (despesasPorCategoria[nomeCategoria] || 0) + t.valor;
  });
  
  const labels = Object.keys(despesasPorCategoria);
  const data = Object.values(despesasPorCategoria);
  const cores = labels.map(label => {
    const categoria = categorias.find(c => c.nome === label);
    return categoria ? categoria.cor : '#B4B4B8';
  });
  
  const ctx = document.getElementById('chart-relatorio-pizza');
  
  if (chartRelatorioPizza) {
    chartRelatorioPizza.destroy();
  }
  
  chartRelatorioPizza = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: cores
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto')
          }
        }
      }
    }
  });
}

function carregarGraficoRelatorioLinha() {
  const dataAtual = new Date();
  const meses = [];
  const receitasData = [];
  const despesasData = [];
  
  for (let i = 5; i >= 0; i--) {
    const data = new Date(dataAtual.getFullYear(), dataAtual.getMonth() - i, 1);
    const mes = data.getMonth();
    const ano = data.getFullYear();
    
    meses.push(data.toLocaleDateString('pt-BR', { month: 'short' }));
    
    const transacoesMes = transacoes.filter(t => {
      const dataTransacao = new Date(t.data);
      return dataTransacao.getMonth() === mes && dataTransacao.getFullYear() === ano;
    });
    
    const receitas = transacoesMes.filter(t => t.tipo === 'receita').reduce((sum, t) => sum + t.valor, 0);
    const despesas = transacoesMes.filter(t => t.tipo === 'despesa').reduce((sum, t) => sum + t.valor, 0);
    
    receitasData.push(receitas);
    despesasData.push(despesas);
  }
  
  const ctx = document.getElementById('chart-relatorio-linha');
  
  if (chartRelatorioLinha) {
    chartRelatorioLinha.destroy();
  }
  
  chartRelatorioLinha = new Chart(ctx, {
    type: 'line',
    data: {
      labels: meses,
      datasets: [
        {
          label: 'Receitas',
          data: receitasData,
          borderColor: '#22C55E',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          tension: 0.4
        },
        {
          label: 'Despesas',
          data: despesasData,
          borderColor: '#EF4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto')
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto-secundario')
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-borda')
          }
        },
        x: {
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-texto-secundario')
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--cor-borda')
          }
        }
      }
    }
  });
}

function renderizarTabelaRelatorio(transacoesPeriodo) {
  const tbody = document.querySelector('#tabela-relatorio tbody');
  tbody.innerHTML = '';
  
  if (transacoesPeriodo.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><i class="fas fa-inbox"></i><p>Nenhuma transação neste período</p></td></tr>';
    return;
  }
  
  transacoesPeriodo
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .forEach(t => {
      const categoria = categorias.find(c => c.id === t.categoria_id);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${formatarData(t.data)}</td>
        <td>${t.descricao}</td>
        <td>${categoria ? categoria.nome : 'N/A'}</td>
        <td><span class="badge badge-${t.tipo}">${t.tipo === 'receita' ? 'Receita' : 'Despesa'}</span></td>
        <td style="color: ${t.tipo === 'receita' ? '#22C55E' : '#EF4444'}; font-weight: 600;">${formatarMoeda(t.valor)}</td>
      `;
      tbody.appendChild(tr);
    });
}

function exportarCSV() {
  const mes = parseInt(document.getElementById('relatorio-mes').value);
  const ano = parseInt(document.getElementById('relatorio-ano').value);
  
  const transacoesPeriodo = transacoes.filter(t => {
    const dataTransacao = new Date(t.data);
    return dataTransacao.getMonth() === mes && dataTransacao.getFullYear() === ano;
  });
  
  if (transacoesPeriodo.length === 0) {
    mostrarToast('Nenhuma transação para exportar', 'error');
    return;
  }
  
  let csv = 'Data,Descrição,Categoria,Tipo,Valor\n';
  
  transacoesPeriodo.forEach(t => {
    const categoria = categorias.find(c => c.id === t.categoria_id);
    csv += `${formatarData(t.data)},${t.descricao},${categoria ? categoria.nome : 'N/A'},${t.tipo},${t.valor}\n`;
  });
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `relatorio_${mes + 1}_${ano}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
  
  mostrarToast('Relatório exportado com sucesso!', 'success');
}

// ============================================
// PERFIL
// ============================================

function carregarPerfil() {
  if (!usuarioLogado) return;
  
  document.getElementById('perfil-nome').value = usuarioLogado.nome;
  document.getElementById('perfil-email').value = usuarioLogado.email;
  document.getElementById('perfil-foto').src = usuarioLogado.foto_perfil;
  
  const switchTema = document.getElementById('switch-tema-preferencia');
  switchTema.checked = usuarioLogado.tema_preferido === 'claro';
  
  const sliderOpacidade = document.getElementById('tema-opacidade');
  sliderOpacidade.value = usuarioLogado.tema_opacidade || 80;
  document.getElementById('opacidade-valor').textContent = sliderOpacidade.value;
  
  carregarTemasGrid();
  
  const btnRemoverTema = document.getElementById('btn-remover-tema');
  if (usuarioLogado.imagem_tema_personalizada) {
    btnRemoverTema.style.display = 'inline-flex';
  } else {
    btnRemoverTema.style.display = 'none';
  }
}

function carregarTemasGrid() {
  const grid = document.getElementById('temas-grid');
  grid.innerHTML = '';
  
  TEMAS_PREDEFINIDOS.forEach(tema => {
    const temaItem = document.createElement('div');
    temaItem.className = 'tema-item';
    if (usuarioLogado.tema_atual === tema.id && !usuarioLogado.imagem_tema_personalizada) {
      temaItem.classList.add('active');
    }
    
    temaItem.innerHTML = `
      <img src="${tema.imagem}" alt="${tema.nome}" class="tema-preview">
      <div class="tema-nome">${tema.nome}</div>
    `;
    
    temaItem.addEventListener('click', () => {
      aplicarTemaPredefinido(tema.id);
      document.querySelectorAll('.tema-item').forEach(item => item.classList.remove('active'));
      temaItem.classList.add('active');
    });
    
    grid.appendChild(temaItem);
  });
}

function aplicarTemaPredefinido(temaId) {
  const tema = TEMAS_PREDEFINIDOS.find(t => t.id === temaId);
  if (!tema) return;
  
  const opacidade = parseInt(document.getElementById('tema-opacidade').value);
  
  let bgContainer = document.getElementById('background-theme-container');
  if (!bgContainer) {
    bgContainer = document.createElement('div');
    bgContainer.id = 'background-theme-container';
    document.body.appendChild(bgContainer);
  }
  
  bgContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-image: url('${tema.imagem}');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    opacity: ${opacidade / 100};
    z-index: -1;
    pointer-events: none;
  `;
  
  usuarioLogado.tema_atual = temaId;
  usuarioLogado.tema_opacidade = opacidade;
  usuarioLogado.imagem_tema_personalizada = null;
  atualizarUsuarioLogado();
  
  document.getElementById('btn-remover-tema').style.display = 'none';
  
  mostrarToast('Tema aplicado com sucesso!', 'success');
}

function alterarOpacidadeTema(e) {
  const opacidade = parseInt(e.target.value);
  document.getElementById('opacidade-valor').textContent = opacidade;
  
  const bgContainer = document.getElementById('background-theme-container');
  if (bgContainer) {
    bgContainer.style.opacity = opacidade / 100;
  }
  
  if (usuarioLogado) {
    usuarioLogado.tema_opacidade = opacidade;
    atualizarUsuarioLogado();
  }
}

function uploadTemaPersonalizado(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  if (!file.type.startsWith('image/')) {
    mostrarToast('Por favor, selecione uma imagem válida', 'error');
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(event) {
    const imagemBase64 = event.target.result;
    const opacidade = parseInt(document.getElementById('tema-opacidade').value);
    
    let bgContainer = document.getElementById('background-theme-container');
    if (!bgContainer) {
      bgContainer = document.createElement('div');
      bgContainer.id = 'background-theme-container';
      document.body.appendChild(bgContainer);
    }
    
    bgContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-image: url('${imagemBase64}');
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      opacity: ${opacidade / 100};
      z-index: -1;
      pointer-events: none;
    `;
    
    usuarioLogado.imagem_tema_personalizada = imagemBase64;
    usuarioLogado.tema_atual = null;
    atualizarUsuarioLogado();
    
    document.querySelectorAll('.tema-item').forEach(item => item.classList.remove('active'));
    document.getElementById('btn-remover-tema').style.display = 'inline-flex';
    
    mostrarToast('Imagem personalizada aplicada com sucesso!', 'success');
  };
  
  reader.readAsDataURL(file);
}

function removerTemaPersonalizado() {
  const bgContainer = document.getElementById('background-theme-container');
  if (bgContainer) {
    bgContainer.remove();
  }
  
  usuarioLogado.imagem_tema_personalizada = null;
  usuarioLogado.tema_atual = 'ondas_turquesa';
  atualizarUsuarioLogado();
  
  document.getElementById('btn-remover-tema').style.display = 'none';
  
  aplicarTemaPredefinido('ondas_turquesa');
  carregarTemasGrid();
  
  mostrarToast('Tema personalizado removido', 'success');
}

function salvarPerfil(e) {
  e.preventDefault();
  
  const nome = document.getElementById('perfil-nome').value;
  
  if (nome.length < 3) {
    mostrarToast('O nome deve ter pelo menos 3 caracteres', 'error');
    return;
  }
  
  usuarioLogado.nome = nome;
  atualizarUsuarioLogado();
  atualizarHeader();
  
  mostrarToast('Perfil atualizado com sucesso!', 'success');
}

function alterarSenha(e) {
  e.preventDefault();
  
  const senhaAtual = document.getElementById('senha-atual').value;
  const senhaNova = document.getElementById('senha-nova').value;
  const senhaConfirmar = document.getElementById('senha-confirmar').value;
  
  if (senhaAtual !== usuarioLogado.senha) {
    mostrarToast('Senha atual incorreta', 'error');
    return;
  }
  
  if (senhaNova !== senhaConfirmar) {
    mostrarToast('As senhas não coincidem', 'error');
    return;
  }
  
  if (!validarSenhaForte(senhaNova)) {
    mostrarToast('A senha deve conter pelo menos 6 caracteres, incluindo maiúscula, minúscula e número', 'error');
    return;
  }
  
  usuarioLogado.senha = senhaNova;
  atualizarUsuarioLogado();
  
  document.getElementById('form-alterar-senha').reset();
  mostrarToast('Senha alterada com sucesso!', 'success');
}

function alterarFotoPerfil(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  if (!file.type.startsWith('image/')) {
    mostrarToast('Por favor, selecione uma imagem válida', 'error');
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(event) {
    const imagemBase64 = event.target.result;
    usuarioLogado.foto_perfil = imagemBase64;
    document.getElementById('perfil-foto').src = imagemBase64;
    atualizarUsuarioLogado();
    atualizarHeader();
    mostrarToast('Foto atualizada com sucesso!', 'success');
  };
  
  reader.readAsDataURL(file);
}

function alternarTemaPreferencia(e) {
  const temaClaro = e.target.checked;
  usuarioLogado.tema_preferido = temaClaro ? 'claro' : 'escuro';
  atualizarUsuarioLogado();
  aplicarTemaInterface();
  mostrarToast(`Tema ${temaClaro ? 'claro' : 'escuro'} aplicado!`, 'success');
}

function alternarTemaInterface() {
  if (usuarioLogado) {
    const temaAtual = usuarioLogado.tema_preferido;
    usuarioLogado.tema_preferido = temaAtual === 'claro' ? 'escuro' : 'claro';
    atualizarUsuarioLogado();
    aplicarTemaInterface();
  }
}

function aplicarTemaInterface() {
  if (usuarioLogado && usuarioLogado.tema_preferido === 'claro') {
    document.documentElement.setAttribute('data-tema', 'claro');
    document.getElementById('toggle-tema').innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    document.documentElement.setAttribute('data-tema', 'escuro');
    document.getElementById('toggle-tema').innerHTML = '<i class="fas fa-moon"></i>';
  }
}

function aplicarTema() {
  aplicarTemaInterface();
  
  if (!usuarioLogado) return;
  
  const opacidade = usuarioLogado.tema_opacidade || 80;
  
  if (usuarioLogado.imagem_tema_personalizada) {
    let bgContainer = document.getElementById('background-theme-container');
    if (!bgContainer) {
      bgContainer = document.createElement('div');
      bgContainer.id = 'background-theme-container';
      document.body.appendChild(bgContainer);
    }
    
    bgContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-image: url('${usuarioLogado.imagem_tema_personalizada}');
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      opacity: ${opacidade / 100};
      z-index: -1;
      pointer-events: none;
    `;
  } else if (usuarioLogado.tema_atual) {
    const tema = TEMAS_PREDEFINIDOS.find(t => t.id === usuarioLogado.tema_atual);
    if (tema) {
      let bgContainer = document.getElementById('background-theme-container');
      if (!bgContainer) {
        bgContainer = document.createElement('div');
        bgContainer.id = 'background-theme-container';
        document.body.appendChild(bgContainer);
      }
      
      bgContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background-image: url('${tema.imagem}');
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
        opacity: ${opacidade / 100};
        z-index: -1;
        pointer-events: none;
      `;
    }
  }
}

function atualizarUsuarioLogado() {
  const index = usuarios.findIndex(u => u.id === usuarioLogado.id);
  if (index !== -1) {
    usuarios[index] = JSON.parse(JSON.stringify(usuarioLogado));
  }
}

// ============================================
// UTILITÁRIOS
// ============================================

function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);
}

function formatarData(data) {
  return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR');
}

function preencherSelectCategorias(selectId) {
  const select = document.getElementById(selectId);
  const valorAtual = select.value;
  
  const options = categorias.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
  
  if (selectId === 'filtro-categoria') {
    select.innerHTML = '<option value="">Todas</option>' + options;
  } else {
    select.innerHTML = options;
  }
  
  if (valorAtual) {
    select.value = valorAtual;
  }
}

function fecharModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function abrirModalConfirmacao(titulo, mensagem, callback) {
  const modal = document.getElementById('modal-confirmacao');
  document.getElementById('confirmacao-titulo').textContent = titulo;
  document.getElementById('confirmacao-mensagem').textContent = mensagem;
  
  const btnConfirmar = document.getElementById('btn-confirmar');
  const novoBtn = btnConfirmar.cloneNode(true);
  btnConfirmar.parentNode.replaceChild(novoBtn, btnConfirmar);
  
  novoBtn.addEventListener('click', () => {
    callback();
    fecharModal('modal-confirmacao');
  });
  
  modal.classList.add('active');
}

function mostrarToast(mensagem, tipo = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = mensagem;
  toast.className = `toast show ${tipo}`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

window.fecharModal = fecharModal;
window.editarTransacao = editarTransacao;
window.excluirTransacao = excluirTransacao;
window.editarCategoria = editarCategoria;
window.excluirCategoria = excluirCategoria;