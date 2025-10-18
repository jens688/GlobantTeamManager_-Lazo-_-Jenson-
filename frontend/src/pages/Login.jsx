
import React from 'react'
import api from '../api/axios'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const schema = Yup.object({
  correo: Yup.string().email().required(),
  password: Yup.string().min(6).required()
})

export default function Login(){
  return (
    <div style={{maxWidth:420, margin:'80px auto'}}>
      <h2>Iniciar sesión</h2>
      <Formik
        initialValues={{ correo:'admin@globant.pe', password:'Admin123*' }}
        validationSchema={schema}
        onSubmit={async (values, { setSubmitting, setStatus }) => {
          try {
            const { data } = await api.post('/api/login', values)
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
            window.location.href = '/'
          } catch (e) {
            setStatus(e.response?.data?.error || 'Error al iniciar sesión')
          } finally {
            setSubmitting(false)
          }
        }}
      >
        {({ isSubmitting, status }) => (
          <Form style={{display:'grid', gap:10}}>
            <label>Correo</label>
            <Field name="correo" type="email" />
            <ErrorMessage name="correo" component="div" style={{color:'crimson'}} />
            <label>Contraseña</label>
            <Field name="password" type="password" />
            <ErrorMessage name="password" component="div" style={{color:'crimson'}} />
            {status && <div style={{color:'crimson'}}>{status}</div>}
            <button disabled={isSubmitting} type="submit">Entrar</button>
          </Form>
        )}
      </Formik>
    </div>
  )
}
