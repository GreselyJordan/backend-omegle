const { PeerServer } = require('peer');

// Creamos el servidor en el puerto 9000
const peerServer = PeerServer({
  port: 9000,
  path: '/myapp',
  allow_discovery: true // Permite que se encuentren (útil para futuros features)
});

console.log('--- SERVIDOR SIGNALING CORRIENDO ---');
console.log('Puerto: 9000');
console.log('Ruta (path): /myapp');
console.log('------------------------------------');

// Eventos para ver qué pasa en la consola
peerServer.on('connection', (client) => {
  console.log(`Usuario conectado: ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
  console.log(`Usuario desconectado: ${client.getId()}`);
});