const http = require('http')
const os = require('os')
const { VERSION, COLOR, PAGO_ROTO } = process.env

http.createServer((req, res) => {
  const ruta = req.url.split('?')[0]
  if (ruta === '/health') return res.end('ok')
  if (ruta === '/pago') {
    const roto = PAGO_ROTO === 'true'
    res.writeHead(roto ? 500 : 200, { 'content-type': 'application/json' })
    return res.end(JSON.stringify({ estado: roto ? 'error' : 'aprobado', version: VERSION, pod: os.hostname() }))
  }
  if (ruta !== '/') return res.writeHead(404).end('no existe')
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
  res.end(`<body style="background:${COLOR};color:white;font-family:sans-serif;text-align:center;padding-top:15vh"><h1>pagosimulator ${VERSION}</h1><p>pod: ${os.hostname()}</p></body>`)
}).listen(3000, () => console.log('pagosim escuchando en el 3000'))
