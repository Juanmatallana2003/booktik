import { useState, useEffect } from 'react';

const API_URL = '/api';

function App() {
  const [services, setServices] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({
    nombreCliente: '',
    correoCliente: '',
    fecha: '',
    hora: '',
    servicioId: '',
  });

  useEffect(() => {
    fetchServices();
    fetchAppointments();
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [filter]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const fetchServices = async () => {
    try {
      const res = await fetch(`${API_URL}/services`);
      const data = await res.json();
      setServices(data);
    } catch {
      showMessage('Error al cargar servicios', 'error');
    }
  };

  const fetchAppointments = async () => {
    try {
      const url = filter === 'ALL'
        ? `${API_URL}/appointments`
        : `${API_URL}/appointments?estado=${filter}`;
      const res = await fetch(url);
      const data = await res.json();
      setAppointments(data);
    } catch {
      showMessage('Error al cargar citas', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombreCliente: form.nombreCliente,
          correoCliente: form.correoCliente,
          fecha: form.fecha,
          hora: form.hora,
          servicioId: parseInt(form.servicioId),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showMessage(data.error || 'Error al registrar la cita', 'error');
        return;
      }
      showMessage('Cita registrada exitosamente');
      setForm({ nombreCliente: '', correoCliente: '', fecha: '', hora: '', servicioId: '' });
      fetchAppointments();
    } catch {
      showMessage('Error al registrar la cita', 'error');
    }
  };

  const updateStatus = async (id, estado) => {
    try {
      const res = await fetch(`${API_URL}/appointments/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado }),
      });
      const data = await res.json();
      if (!res.ok) {
        showMessage(data.error || 'Error al actualizar', 'error');
        return;
      }
      showMessage(estado === 'DONE' ? 'Cita marcada como atendida' : 'Cita cancelada');
      fetchAppointments();
    } catch {
      showMessage('Error al actualizar la cita', 'error');
    }
  };

  return (
    <div className="app">
      <header>
        <h1>BookIt</h1>
        <p>Sistema de Reservas de Citas</p>
      </header>

      {message && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      <div className="section">
        <h2>Servicios Disponibles</h2>
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.id} className="service-card">
              <h3>{s.nombre}</h3>
              <p>{s.descripcion}</p>
              <p className="duration">{s.duracionMinutos} min</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Registrar Nueva Cita</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre del cliente</label>
              <input
                type="text"
                value={form.nombreCliente}
                onChange={(e) => setForm({ ...form, nombreCliente: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Correo del cliente</label>
              <input
                type="email"
                value={form.correoCliente}
                onChange={(e) => setForm({ ...form, correoCliente: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Fecha</label>
              <input
                type="date"
                value={form.fecha}
                onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Hora</label>
              <input
                type="time"
                value={form.hora}
                onChange={(e) => setForm({ ...form, hora: e.target.value })}
                required
              />
            </div>
            <div className="form-group full-width">
              <label>Servicio</label>
              <select
                value={form.servicioId}
                onChange={(e) => setForm({ ...form, servicioId: e.target.value })}
                required
              >
                <option value="">Seleccione un servicio</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nombre} ({s.duracionMinutos} min)
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            Registrar Cita
          </button>
        </form>
      </div>

      <div className="section">
        <h2>Citas Registradas</h2>
        <div className="filters">
          {['ALL', 'PENDING', 'DONE', 'CANCELLED'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'ALL' ? 'Todas' : f === 'PENDING' ? 'Pendientes' : f === 'DONE' ? 'Atendidas' : 'Canceladas'}
            </button>
          ))}
        </div>
        <div className="appointments-list">
          {appointments.length === 0 ? (
            <div className="empty-state">No hay citas registradas</div>
          ) : (
            appointments.map((a) => (
              <div key={a.id} className="appointment-card">
                <div className="appointment-info">
                  <h4>{a.nombreCliente}</h4>
                  <p>
                    {a.correoCliente} | {a.servicio?.nombre || 'N/A'} |{' '}
                    {a.fecha} {a.hora?.substring(0, 5)}
                  </p>
                </div>
                <div className="appointment-actions">
                  <span className={`status-badge status-${a.estado}`}>{a.estado}</span>
                  {a.estado === 'PENDING' && (
                    <>
                      <button className="btn btn-done" onClick={() => updateStatus(a.id, 'DONE')}>
                        Atendida
                      </button>
                      <button className="btn btn-cancel" onClick={() => updateStatus(a.id, 'CANCELLED')}>
                        Cancelar
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
