import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { adicionarPeca, editarPeca, removerPeca } from './store';
import styles from './App.module.css';

export default function App() {
  const fila = useSelector((state) => state.fila);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [peca, setPeca] = useState('');
  const [filamento, setFilamento] = useState('');
  const [status, setStatus] = useState('Na Fila');

  function handleSubmit(e) {
    e.preventDefault();
    if (!peca.trim() || !filamento.trim()) return;

    if (editId) {
      dispatch(editarPeca({ id: editId, peca, filamento, status }));
      setEditId(null);
    } else {
      dispatch(adicionarPeca({ peca, filamento, status }));
    }
    setPeca('');
    setFilamento('');
    setStatus('Na Fila');
  }

  function iniciarEdicao(item) {
    setEditId(item.id);
    setPeca(item.peca);
    setFilamento(item.filamento);
    setStatus(item.status);
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Next Print — Gestão de Produção 3D</h1>
        <span className={styles.badge}>Flashforge AD5X • React + Redux</span>
      </header>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input className={styles.input} placeholder="Nome do modelo / peça" value={peca} onChange={e => setPeca(e.target.value)} required />
        <input className={styles.input} placeholder="Filamento (ex: PLA Preto, PETG)" value={filamento} onChange={e => setFilamento(e.target.value)} required />
        <select className={styles.select} value={status} onChange={e => setStatus(e.target.value)}>
          <option value="Na Fila">Na Fila</option>
          <option value="Imprimindo">Imprimindo</option>
          <option value="Concluído">Concluído</option>
        </select>
        <button type="submit" className={styles.btnPrimary}>
          {editId ? 'Atualizar Pedido' : 'Adicionar à Fila'}
        </button>
      </form>

      <div className={styles.lista}>
        {fila.map(item => (
          <div key={item.id} className={styles.card}>
            <div>
              <strong>{item.peca}</strong>
              <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '0.9rem' }}>
                Material: {item.filamento} • Status: <b>{item.status}</b>
              </p>
            </div>
            <div className={styles.acoes}>
              <button className={styles.btnEdit} onClick={() => iniciarEdicao(item)}>Editar</button>
              <button className={styles.btnDel} onClick={() => dispatch(removerPeca(item.id))}>Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
