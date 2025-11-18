const fs = require('fs');

// Cambia 'archivo.html' por tu archivo original
let content = fs.readFileSync(
  'Reparación-de-Calentadores-de-Agua-Guia-Completa.html',
  'utf8',
);

// Reemplaza todos los :contentReference[oaicite:X]{index:X}
content = content.replace(/:contentReference\[oaicite:\d+\]\{index=\d+\}/g, '');

// Guarda el resultado en un nuevo archivo
fs.writeFileSync(
  'Reparación-de-Calentadores-de-Agua-Guia-Completa.html',
  content,
);

console.log(
  'Archivo limpio creado: Reparación-de-Calentadores-de-Agua-Guia-Completa.html',
);
