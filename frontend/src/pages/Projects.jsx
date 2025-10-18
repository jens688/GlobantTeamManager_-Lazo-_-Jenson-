
import React, { useEffect, useState } from 'react'
import NavBar from '../components/NavBar'
import api from '../api/axios'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const schema = Yup.object({
  nombre: Yup.string().required('Obligatorio'),
  descripcion: Yup.string(),
  estado: Yup.string().oneOf(['activo','en pausa','cerrado']).required('Obligatorio'),
  fecha_inicio: Yup.string().nullable(),
  fecha_fin: Yup.string().nullable()
})

export default function Projects(){
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)

  const load = async () => {
    const { data } = await api.get('/api/projects')
    setItems(data)
  }
  useEffect(() => { load() }, [])

  const initial = { nombre:'', descripcion:'', estado:'activo', fecha_inicio:'', fecha_fin:'' }

  return (
    <div>
      <NavBar />
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, padding:16}}>
        <div>
          <h3>{editing ? 'Editar proyecto' : 'Nuevo proyecto'}</h3>
          <Formik
            enableReinitialize
            initialValues={editing || initial}
            validationSchema={schema}
            onSubmit={async (values, { resetForm }) => {
              if (editing?.id) {
                await api.put(`/api/projects/${editing.id}`, values)
              } else {
                await api.post('/api/projects', values)
              }
              resetForm()
              setEditing(null)
              load()
            }}
          >
            {() => (
              <Form style={{display:'grid', gap:8}}>
                <label>Nombre</label>
                <Field name="nombre" />
                <ErrorMessage name="nombre" component="div" style={{color:'crimson'}} />
                <label>Descripción</label>
                <Field name="descripcion" as="textarea" rows="4" />
                <label>Estado</label>
                <Field name="estado" as="select">
                  <option value="activo">activo</option>
                  <option value="en pausa">en pausa</option>
                  <option value="cerrado">cerrado</option>
                </Field>
                <label>Fecha inicio</label>
                <Field name="fecha_inicio" type="date" />
                <label>Fecha fin</label>
                <Field name="fecha_fin" type="date" />
                <div style={{display:'flex', gap:8, marginTop:8}}>
                  <button type="submit">{editing ? 'Guardar' : 'Crear'}</button>
                  {editing && <button onClick={()=>setEditing(null)} type="button">Cancelar</button>}
                </div>
              </Form>
            )}
          </Formik>
        </div>

        <div>
          <h3>Proyectos</h3>
          <table border="1" cellPadding="6" style={{width:'100%'}}>
            <thead>
              <tr>
                <th>ID</th><th>Nombre</th><th>Estado</th><th>Inicio</th><th>Fin</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.estado}</td>
                  <td>{p.fecha_inicio || '-'}</td>
                  <td>{p.fecha_fin || '-'}</td>
                  <td>
                    <button onClick={()=>setEditing(p)}>Editar</button>
                    <button onClick={async()=>{ if(confirm('¿Eliminar?')){ await api.delete(`/api/projects/${p.id}`); load(); }}}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
