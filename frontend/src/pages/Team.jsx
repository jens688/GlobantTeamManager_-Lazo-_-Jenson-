
import React, { useEffect, useState } from 'react'
import NavBar from '../components/NavBar'
import api from '../api/axios'

export default function Team(){
  const [users, setUsers] = useState([])
  const [assignments, setAssignments] = useState([])

  useEffect(()=>{
    (async()=>{
      const { data: u } = await api.get('/api/team/users')
      const { data: a } = await api.get('/api/team/assignments')
      setUsers(u); setAssignments(a)
    })()
  }, [])

  return (
    <div>
      <NavBar />
      <div style={{padding:16}}>
        <h3>Colaboradores</h3>
        <ul>
          {users.map(u => <li key={u.id}>{u.nombre} — {u.rol} — {u.correo}</li>)}
        </ul>

        <h3 style={{marginTop:24}}>Asignaciones</h3>
        <table border="1" cellPadding="6">
          <thead><tr><th>Colaborador</th><th>Proyecto</th><th>Rol</th><th>Horas/sem</th></tr></thead>
          <tbody>
            {assignments.map(a => (
              <tr key={a.id}>
                <td>{a.User?.nombre}</td>
                <td>{a.Project?.nombre}</td>
                <td>{a.rol}</td>
                <td>{a.horas_semana}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
