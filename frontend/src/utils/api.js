// Pequeño wrapper para fetch que añade `Authorization` si hay token en localStorage
const getToken = () => localStorage.getItem('token')

const buildHeaders = (headers = {}, isFormData = false) => {
  const token = getToken()
  const base = {
    ...headers,
  }

  if (!isFormData) {
    base['Content-Type'] = 'application/json'
  }

  if (token) {
    base['Authorization'] = `Bearer ${token}`
  }

  return base
}

const request = async (url, options = {}) => {
  const isFormData = options.body instanceof FormData
  const res = await fetch(url, {
    ...options,
    headers: buildHeaders(options.headers || {}, isFormData),
  })

  const text = await res.text()
  let data = null
  try {
    data = text ? JSON.parse(text) : null
  } catch (e) {
    data = text
  }

  if (!res.ok) {
    const message =
      (data && (data.message || data.error)) || res.statusText || 'Error en la petición'
    const err = new Error(message)
    err.status = res.status
    err.payload = data
    throw err
  }

  return data
}

const get = (url) => request(url, { method: 'GET' })
const post = (url, body) =>
  request(url, { method: 'POST', body: body instanceof FormData ? body : JSON.stringify(body) })
const put = (url, body) =>
  request(url, { method: 'PUT', body: body instanceof FormData ? body : JSON.stringify(body) })
const patch = (url, body) =>
  request(url, { method: 'PATCH', body: body instanceof FormData ? body : JSON.stringify(body) })
const del = (url) => request(url, { method: 'DELETE' })

export default { get, post, put, patch, del }
