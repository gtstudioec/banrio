# Arquitectura Funcional del Sistema

## Estado actual del prototipo

En esta segunda iteracion el proyecto ya se encuentra dividido en dos prototipos visibles:

1. `index.html`
   Hub de entrada para la suite.
2. `cliente.html`
   Aplicativo del cliente con journey completo.
3. `backoffice.html`
   Aplicativo interno de BANRIO.

El prototipo sigue siendo `HTML5 + CSS + JavaScript`, sin `PHP` ni `MySQL`, pero ya incorpora:

- Guardado parcial local del expediente.
- Creacion de cuenta demo e inicio de sesion.
- Paso expreso de aceptacion del Contrato Comercial de Servicios Electronicos.
- Formularios KYC completos para persona natural y juridica.
- Formularios CRS/FATCA completos para persona natural y juridica.
- Validacion de cedula ecuatoriana en campos relevantes.
- Checklist documental con carga multiple de archivos por item.
- Preparacion del correo de cotizacion al cliente.
- Preparacion del correo a cumplimiento BANRIO.
- Backoffice con bandeja de casos, pricing y auditoria.

## Visión general

El sistema debe plantearse como dos aplicativos conectados:

1. `Aplicativo Cliente (Front)`: captación, simulación, aceptación de oferta, expediente digital, formularios regulatorios y seguimiento del caso.
2. `Aplicativo BANRIO (Backoffice)`: revisión de cumplimiento, validación operativa, pricing, negociación, pago, control documental y auditoría.

En esta etapa el prototipo desarrollado cubre el aplicativo del cliente y deja definida la estructura funcional del sistema completo.

## Objetivo del sistema

Digitalizar el proceso de venta de notas de crédito SRI para personas naturales y jurídicas, reduciendo gestión manual, mejorando tiempos de respuesta, incrementando la trazabilidad y ordenando la interacción entre cliente, cumplimiento y operaciones.

## Principios funcionales

- El front no reemplaza al SRI ni a la bolsa de valores.
- El sistema debe servir como canal de originación, control y expediente digital de BANRIO.
- El pricing debe configurarse internamente por BANRIO.
- El flujo debe separar claramente datos comerciales, datos regulatorios y documentos contractuales.
- La operación debe quedar completamente trazable por estado, responsable y fecha.

## Arquitectura por aplicativos

### 1. Aplicativo Cliente (Front)

#### Módulos

- `Landing / Home`
- `Simulador de oferta`
- `Envio de cotizacion por correo`
- `Registro e inicio de sesion`
- `Aceptacion de contrato comercial de servicios electronicos`
- `Aceptación o rechazo`
- `Expediente digital`
- `Formulario KYC Persona Natural`
- `Formulario KYC Persona Jurídica`
- `CRS/FATCA Persona Natural`
- `CRS/FATCA Persona Jurídica`
- `Carga documental`
- `Guardado parcial de expediente`
- `Destino del dinero`
- `Confirmación y seguimiento`
- `Política de privacidad y consentimiento`

#### Pantallas del front

1. `Home / Landing`
   Objetivo: presentar el servicio, beneficios, requisitos, preguntas frecuentes y llamada a la acción.

2. `Simulador / Calculadora`
   Objetivo: capturar nombre, correo, teléfono, tipo de nota y monto para devolver una oferta estimada.

3. `Resultado de oferta`
   Objetivo: mostrar valor nominal, porcentaje estimado y valor aproximado a recibir.

4. `Decisión del cliente`
   Objetivo: permitir aceptar o no la oferta preliminar.

5. `Registro / Login`
   Objetivo: obligar la creacion o identificacion del cliente antes de iniciar la negociacion.

6. `Aceptacion del contrato de servicios electronicos`
   Objetivo: aceptar el contrato comercial requerido para usar canales telematicos y medios electronicos.

7. `Inicio de expediente`
   Objetivo: consolidar resumen de la solicitud y adjuntar el estado de cuenta SRI.

8. `Selección de tipo de cliente`
   Objetivo: activar la ruta regulatoria de persona natural o jurídica.

9. `KYC Persona Natural`
   Objetivo: recolectar datos personales, actividad económica, cuenta bancaria, PEP, beneficiario final y datos relacionados.

10. `KYC Persona Jurídica`
   Objetivo: recolectar razón social, RUC, actividad económica, representante legal, accionistas, beneficiario final, contactos y referencias.

11. `CRS/FATCA Persona Natural`
   Objetivo: autocertificación de residencia fiscal y declaración FATCA.

12. `CRS/FATCA Persona Jurídica`
    Objetivo: residencia fiscal, tipo de sociedad, controlantes y condiciones FATCA/CRS.

13. `Carga de documentos`
    Objetivo: permitir al cliente cargar respaldos obligatorios según tipo de cliente.

14. `Destino del dinero`
    Objetivo: registrar la finalidad declarada por el cliente para usar la liquidez.

15. `Confirmación de envío`
    Objetivo: informar que el expediente pasó a revisión interna.

16. `Seguimiento del caso`
    Objetivo: consultar el estado del trámite y los requerimientos pendientes.

### 2. Aplicativo BANRIO (Backoffice)

#### Módulos

- `Login y control de acceso`
- `Dashboard principal`
- `Bandeja de nuevos casos`
- `Bandeja de cumplimiento`
- `Bandeja de operaciones`
- `Gestión documental`
- `Motor de pricing`
- `Gestión de estados`
- `Registro de negociación`
- `Registro de pago y liquidación`
- `Auditoría y trazabilidad`
- `Catálogos y parámetros`
- `Reportes`
- `Cola de comunicaciones`

#### Pantallas del backoffice

1. `Login`
   Objetivo: autenticación de usuarios internos por rol.

2. `Dashboard general`
   Objetivo: mostrar casos por estado, alertas, vencimientos y volumen operado.

3. `Bandeja de casos`
   Objetivo: listar solicitudes con filtros por fecha, tipo de nota, tipo de cliente y estado.

4. `Ficha del expediente`
   Objetivo: ver información integral del caso, historial, formularios y documentos.

5. `Bandeja de cumplimiento`
   Objetivo: aprobar, observar o rechazar expedientes.

6. `Bandeja de operaciones`
   Objetivo: revisar título, precio final, negociación y pago.

7. `Motor de pricing`
   Objetivo: administrar tablas por tipo de nota, rangos de monto, vigencia y condiciones comerciales.

8. `Gestor de documentos`
   Objetivo: administrar plantillas, formularios, contratos y evidencias.

9. `Gestión de estados`
   Objetivo: mover el caso entre etapas controladas.

10. `Liquidación y pago`
    Objetivo: registrar transferencia, liquidación y comprobantes.

11. `Bitácora / Auditoría`
    Objetivo: registrar quién hizo qué, cuándo y sobre qué expediente.

12. `Configuración`
    Objetivo: usuarios, roles, catálogos, checklist documental, textos legales y notificaciones.

13. `Comunicaciones`
    Objetivo: registrar correos de cotizacion y envio a cumplimiento.

## Roles propuestos

### Externos

- `Cliente Persona Natural`
- `Cliente Persona Jurídica`

### Internos

- `Administrador`
- `Oficial de Cumplimiento`
- `Operador de Valores`
- `Operaciones`
- `Comercial / Ejecutivo`
- `Auditor / Consulta`

## Flujo funcional completo

1. El cliente entra al front.
2. Realiza simulación con monto y tipo de nota.
3. El sistema calcula oferta estimada.
4. Se prepara el correo de cotización al cliente.
5. El cliente acepta o rechaza.
6. Si acepta, debe crear su cuenta o iniciar sesión.
7. Luego acepta el contrato comercial de servicios electrónicos.
8. Se abre expediente digital.
9. El cliente adjunta estado de cuenta del SRI.
10. El cliente selecciona si es persona natural o jurídica.
11. Completa KYC correspondiente.
12. Completa CRS/FATCA correspondiente.
13. Adjunta documentos obligatorios.
14. Declara el destino del dinero.
15. El expediente queda guardable parcialmente.
16. El cliente envía el caso a cumplimiento.
17. Se prepara el correo al responsable de cumplimiento.
18. Cumplimiento revisa el expediente.
19. Si falta información, el caso pasa a `observado`.
20. Si aprueba cumplimiento, pasa a `aprobado cumplimiento`.
21. Operaciones valida condiciones finales y negociación.
22. Se generan documentos contractuales finales.
23. Se ejecuta la venta y se registra el pago.
24. El expediente se marca como `cerrado`.

## Estados del proceso recomendados

- `lead`
- `cotizado`
- `oferta_aceptada`
- `cuenta_creada`
- `cuenta_activa`
- `expediente_iniciado`
- `documentos_pendientes_revision`
- `observado`
- `en_revision_cumplimiento`
- `aprobado_cumplimiento`
- `en_operaciones`
- `orden_generada`
- `firmado_cliente`
- `negociado`
- `pagado`
- `cerrado`
- `rechazado`
- `cancelado`

## Módulos transversales

- `Seguridad y permisos`
- `Consentimientos y privacidad`
- `Notificaciones`
- `Bitácora`
- `Parámetros del negocio`
- `Plantillas y contratos`
- `Checklist documental`
- `Reportería`

## Reglas funcionales críticas

- La simulación es referencial, no definitiva.
- El cliente no debe ver lógica interna de pricing.
- El expediente cambia según `persona natural` o `persona jurídica`.
- Los documentos requeridos cambian según tipo de cliente.
- CRS/FATCA debe separarse por tipo de cliente.
- Cumplimiento debe aprobar antes de operaciones.
- Toda observación debe quedar trazada.
- El sistema debe permitir cargar documentos en varias tandas.
- El estado de cuenta SRI debe ser un requisito inicial del expediente.

## MVP recomendado

### Alcance inicial

- Landing
- Simulador
- Aceptación de oferta
- Expediente digital
- KYC PN/PJ
- CRS/FATCA PN/PJ
- Carga documental
- Confirmación
- Dashboard básico en fase siguiente

### Diferido para siguiente etapa

- PHP + MySQL
- Login
- Gestión real de expedientes
- Firma electrónica
- Generación dinámica de PDF
- Notificaciones automáticas
- OCR / lectura de documentos
- Integraciones con correo, WhatsApp o servicios internos

## Estructura técnica sugerida para la siguiente fase

### Front

- `HTML5`
- `CSS3`
- `JavaScript`

### Back

- `PHP`
- `MySQL`

### Integraciones futuras

- Correo transaccional
- Firma electrónica
- Repositorio documental
- Servicios internos BANRIO
- Automatización de pricing y validaciones
