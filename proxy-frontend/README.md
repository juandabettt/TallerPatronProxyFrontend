Eres un desarrollador frontend senior especializado en React. Tu tarea es implementar el frontend completo de una plataforma de consumo de IA con proxy de rate limiting y cuotas, listo para desplegarse en Vercel.
CONTEXTO DEL PROYECTO:

Proyecto Vite + React ya existente
Archivos existentes: src/App.jsx, src/main.jsx, vite.config.js
NO crear nuevo proyecto, trabajar sobre el existente
Dependencias ya instaladas: axios, recharts

URL BASE DE LA API:
javascriptconst API_URL = import.meta.env.VITE_API_URL
Si VITE_API_URL no está definida, mostrar en pantalla el mensaje: "Error: VITE_API_URL no configurada. Revisa las variables de entorno."
ENDPOINTS DISPONIBLES DEL BACKEND:
POST {API_URL}/api/ai/generate        → body: { prompt: string }
                                      → response 200: { generatedText, tokensUsed }
                                      → response 429: rate limit, header Retry-After: 60
                                      → response 402: cuota agotada

GET  {API_URL}/api/quota/status       → { plan, tokensUsed, tokensRemaining, resetDate }
GET  {API_URL}/api/quota/history      → [ { date, tokensUsed, requestCount } ] últimos 7 días
POST {API_URL}/api/quota/upgrade      → sube plan de FREE a PRO
REQUERIMIENTOS DE LA INTERFAZ:
1. Chat-like interface:

Input de texto para escribir el prompt
Botón de enviar
Lista de mensajes mostrando prompt enviado y respuesta generada
Mientras espera respuesta mostrar indicador de carga

2. Estimador de tokens:

Antes de enviar mostrar debajo del input: "~X tokens estimados"
Fórmula: Math.ceil(prompt.length / 4)
Se actualiza en tiempo real mientras el usuario escribe

3. Barra de progreso de cuota:

Muestra tokens usados vs tokens disponibles
Formato: "X / Y tokens usados"
Se actualiza después de cada request exitoso
Colores: verde si < 70%, amarillo si 70-90%, rojo si > 90%

4. Contador de requests por minuto:

Muestra requests restantes en el minuto actual
Cuenta regresiva en segundos hasta el reset del rate limit
Se calcula localmente en el frontend
Al recargar la página el countdown se reinicia desde 60

5. Manejo de rate limit (429):

Deshabilitar el botón de enviar
Mostrar countdown en segundos hasta poder volver a enviar
El countdown usa 60 segundos fijos
Al llegar a 0 rehabilitar el botón automáticamente

6. Modal de upgrade cuando se agota la cuota (402):

Mostrar modal con título "Cuota Agotada"
Simulación de pago con campos: número de tarjeta, fecha, CVV — solo visual, sin validación real
Botón "Actualizar a PRO" que llama a POST /api/quota/upgrade
Al confirmar: cerrar modal, llamar GET /api/quota/status para refrescar estado, mostrar badge PRO
Fondo oscuro detrás del modal bloqueando la interfaz

7. Badge de plan actual:

Mostrar en la parte superior de la UI
FREE → fondo gris, texto "FREE"
PRO → fondo azul, texto "PRO"
ENTERPRISE → fondo morado, texto "ENTERPRISE"

8. Historial de uso - Gráfica de barras:

Usar BarChart de recharts
Eje X: fecha (últimos 7 días)
Eje Y: tokens usados
Tooltip mostrando tokens y requests del día
Si no hay datos mostrar mensaje "Sin historial disponible"

ESTRUCTURA DE ARCHIVOS A CREAR:
src/
  components/
    ChatInterface.jsx
    QuotaBar.jsx
    RateLimitCounter.jsx
    UsageHistory.jsx
    UpgradeModal.jsx
    PlanBadge.jsx
  services/
    api.js
  App.jsx        (reemplazar el existente)
  App.css        (reemplazar el existente)
vercel.json      (en la raíz del proyecto)
.env.example     (en la raíz del proyecto)
ARCHIVO src/services/api.js:
Centralizar todas las llamadas axios. Configurar baseURL desde import.meta.env.VITE_API_URL. Exportar funciones:

generateText(prompt) — maneja errores y relanza con el status code original
getQuotaStatus()
getQuotaHistory()
upgradePlan()

ARCHIVO vercel.json:
Debe contener la configuración de rewrites para SPA:
json{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
ARCHIVO .env.example:
VITE_API_URL=https://tu-backend.up.railway.app
ARCHIVO vite.config.js:
Reemplazar con esta configuración exacta:
javascriptimport { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist'
  }
})
RESTRICCIONES:

Solo usar dependencias ya instaladas: axios y recharts
No instalar librerías adicionales
CSS puro en App.css sin frameworks de estilos
El modal NO debe usar la etiqueta <form>, usar <div> con handlers de eventos onClick y onChange
Responsive: debe verse bien en pantallas de mínimo 768px
Al cargar la app hacer GET /api/quota/status para inicializar el estado
Al cargar la app hacer GET /api/quota/history para cargar la gráfica

MANEJO DE ERRORES:

Sin VITE_API_URL: mostrar error en pantalla antes de renderizar la app
Error de red o 500: mostrar mensaje "Error de conexión, intenta de nuevo"
429: activar countdown de 60 segundos, deshabilitar botón
402: abrir modal de upgrade automáticamente

ENTREGA:
Genera cada archivo con su ruta completa desde la raíz del proyecto. Por ejemplo:
src/components/ChatInterface.jsx
