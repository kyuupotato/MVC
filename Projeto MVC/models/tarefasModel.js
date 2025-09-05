let tarefas = [
   { id: 1, descricao: "Fazer as atividades do Mario", concluida: false },
   { id: 2, descricao: "Estudar para a prova do Mario", concluida: true },
   { id: 3, descricao: "Ir para a aula", concluida: false },
   { id: 4, descricao: "Corrigir as atividades", concluida:
false }
];
module.exports = {
  listar() {
   return tarefas;
 },
  adicionar(tarefa) {
   tarefa.id = tarefas.length + 1;
   tarefas.push(tarefa);
 },
  editar(id, dados) {
   const tarefa = tarefas.find((t) => t.id == id);
     if (tarefa) {
       tarefa.descricao = dados.descricao;
       tarefa.concluida = dados.concluida === 'on';
     }
 },
  excluir(id) {
   tarefas = tarefas.filter((t) => t.id != id);
 }
};