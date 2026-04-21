# Arquitectura Funcional del Sistema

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
- `Aceptación o rechazo`
- `Expediente digital`
- `Formulario KYC Persona Natural`
- `Formulario KYC Persona Jurídica`
- `CRS/FATCA Persona Natural`
- `CRS/FATCA Persona Jurídica`
- `Carga documental`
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

5. `Inicio de expediente`
   Objetivo: consolidar resumen de la solicitud y adjuntar el estado de cuenta SRI.

6. `Selección de tipo de cliente`
   Objetivo: activar la ruta regulatoria de persona natural o jurídica.

7. `KYC Persona Natural`
   Objetivo: recolectar datos personales, actividad económica, cuenta bancaria, PEP, beneficiario final y datos relacionados.

8. `KYC Persona Jurídica`
   Objetivo: recolectar razón social, RUC, actividad económica, representante legal, accionistas, beneficiario final, contactos y referencias.

9. `CRS/FATCA Persona Natural`
   Objetivo: autocertificación de residencia fiscal y declaración FATCA.

10. `CRS/FATCA Persona Jurídica`
    Objetivo: residencia fiscal, tipo de sociedad, controlantes y condiciones FATCA/CRS.

11. `Carga de documentos`
    Objetivo: permitir al cliente cargar respaldos obligatorios según tipo de cliente.

12. `Confirmación de envío`
    Objetivo: informar que el expediente pasó a revisión interna.

13. `Seguimiento del caso`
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
4. El cliente acepta o rechaza.
5. Si acepta, se abre expediente digital.
6. El cliente adjunta estado de cuenta del SRI.
7. El cliente selecciona si es persona natural o jurídica.
8. Completa KYC correspondiente.
9. Completa CRS/FATCA correspondiente.
10. Adjunta documentos obligatorios.
11. El caso se registra con estado `documentos pendientes de revisión`.
12. Cumplimiento revisa el expediente.
13. Si falta información, el caso pasa a `observado`.
14. Si aprueba cumplimiento, pasa a `aprobado cumplimiento`.
15. Operaciones valida condiciones finales y negociación.
16. Se generan documentos contractuales finales.
17. Se ejecuta la venta y se registra el pago.
18. El expediente se marca como `cerrado`.

## Estados del proceso recomendados

- `lead`
- `cotizado`
- `oferta_aceptada`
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
