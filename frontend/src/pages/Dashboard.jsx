
import React from 'react'
import NavBar from '../components/NavBar'

export default function Dashboard(){
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  return (
    <div>
      <NavBar />
      <div style={{padding:16}}>
        <h2>Bienvenido, {user?.nombre || 'Usuario'}</h2>
        <p>Usa el menú para gestionar proyectos y equipos.</p>
      </div>
    </div>
  )
}
