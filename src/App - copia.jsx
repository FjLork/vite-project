import { useMemo, useState } from 'react'
import './App.css'
import initialData from './data/data.json'

function App() {
  const [rows, setRows] = useState(initialData)
  const [selectedRows, setSelectedRows] = useState([])

  const [filters, setFilters] = useState({
    proyecto: '',
    tarea: '',
    dia: '',
  })

  const [newRow, setNewRow] = useState({
    proyecto: '',
    tarea: '',
    dia: '',
  })

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchProyecto = row.proyecto
        .toLowerCase()
        .includes(filters.proyecto.toLowerCase())

      const matchTarea = String(row.tarea).includes(filters.tarea)

      const matchDia = row.dia.includes(filters.dia)

      return matchProyecto && matchTarea && matchDia
    })
  }, [rows, filters])

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleNewRowChange = (field, value) => {
    setNewRow((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleAddRow = () => {
    const proyecto = newRow.proyecto.trim().toUpperCase()
    const tarea = newRow.tarea.toString().trim()
    const dia = newRow.dia.trim()

    if (!proyecto || !tarea || !dia) {
      alert('Debes rellenar Proyecto, Tarea y Día.')
      return
    }

    if (proyecto !== 'EXEC' && proyecto !== 'SAP') {
      alert('Proyecto debe ser EXEC o SAP.')
      return
    }

    if (isNaN(Number(tarea))) {
      alert('Tarea debe ser numérica.')
      return
    }

    const nextId =
      rows.length > 0 ? Math.max(...rows.map((item) => item.id)) + 1 : 1

    const rowToAdd = {
      id: nextId,
      proyecto,
      tarea: Number(tarea),
      dia,
    }

    setRows((prev) => [...prev, rowToAdd])

    setNewRow({
      proyecto: '',
      tarea: '',
      dia: '',
    })
  }

  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id)
        ? prev.filter((rowId) => rowId !== id)
        : [...prev, id]
    )
  }

  const handleSelectAllVisible = (checked) => {
    if (checked) {
      setSelectedRows(filteredRows.map((row) => row.id))
    } else {
      setSelectedRows([])
    }
  }

  const handleDeleteSelected = () => {
    if (selectedRows.length === 0) {
      alert('Selecciona al menos una fila para borrar.')
      return
    }

    setRows((prev) => prev.filter((row) => !selectedRows.includes(row.id)))
    setSelectedRows([])
  }

  const allVisibleSelected =
    filteredRows.length > 0 &&
    filteredRows.every((row) => selectedRows.includes(row.id))

  return (
    <div className="app-container">
      <h1>Gestión de Proyectos</h1>

      <section className="panel">
        <h2>Añadir registro</h2>

        <div className="form-grid">
          <div className="field">
            <label>Proyecto</label>
            <select
              value={newRow.proyecto}
              onChange={(e) => handleNewRowChange('proyecto', e.target.value)}
            >
              <option value="">Selecciona</option>
              <option value="EXEC">EXEC</option>
              <option value="SAP">SAP</option>
            </select>
          </div>

          <div className="field">
            <label>Tarea</label>
            <input
              type="number"
              value={newRow.tarea}
              onChange={(e) => handleNewRowChange('tarea', e.target.value)}
              placeholder="Ej. 1004"
            />
          </div>

          <div className="field">
            <label>Día</label>
            <input
              type="date"
              value={newRow.dia}
              onChange={(e) => handleNewRowChange('dia', e.target.value)}
            />
          </div>
        </div>

        <div className="actions">
          <button className="btn primary" onClick={handleAddRow}>
            Añadir
          </button>

          <button className="btn danger" onClick={handleDeleteSelected}>
            Borrar seleccionados
          </button>
        </div>
      </section>

      <section className="panel">
        <h2>Filtros</h2>

        <div className="form-grid">
          <div className="field">
            <label>Filtrar Proyecto</label>
            <input
              type="text"
              value={filters.proyecto}
              onChange={(e) => handleFilterChange('proyecto', e.target.value)}
              placeholder="EXEC o SAP"
            />
          </div>

          <div className="field">
            <label>Filtrar Tarea</label>
            <input
              type="text"
              value={filters.tarea}
              onChange={(e) => handleFilterChange('tarea', e.target.value)}
              placeholder="Número de tarea"
            />
          </div>

          <div className="field">
            <label>Filtrar Día</label>
            <input
              type="text"
              value={filters.dia}
              onChange={(e) => handleFilterChange('dia', e.target.value)}
              placeholder="YYYY-MM-DD"
            />
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>Grid de datos</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={(e) => handleSelectAllVisible(e.target.checked)}
                  />
                </th>
                <th>Proyecto</th>
                <th>Tarea</th>
                <th>Día</th>
              </tr>
            </thead>

            <tbody>
              {filteredRows.length > 0 ? (
                filteredRows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={() => handleSelectRow(row.id)}
                      />
                    </td>
                    <td>{row.proyecto}</td>
                    <td>{row.tarea}</td>
                    <td>{row.dia}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="empty-row">
                    No hay datos para mostrar
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default App