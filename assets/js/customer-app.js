const STORAGE = {
  accounts: "banrio.accounts.v2",
  session: "banrio.session.v2",
  pricing: "banrio.pricing.v2",
  tempState: "banrio.customer.temp.v2",
  quotes: "banrio.quote.log.v2",
  cases: "banrio.cases.v2",
  mailLog: "banrio.mail.log.v2",
  audit: "banrio.audit.log.v2"
};

const defaultPricing = {
  iva: [
    { label: "Hasta 5.000", min: 0, max: 5000, rate: 95.25 },
    { label: "5.001 a 20.000", min: 5000.01, max: 20000, rate: 96.35 },
    { label: "Mas de 20.000", min: 20000.01, max: 999999999, rate: 97.15 }
  ],
  isd: [
    { label: "Hasta 5.000", min: 0, max: 5000, rate: 93.5 },
    { label: "5.001 a 20.000", min: 5000.01, max: 20000, rate: 94.65 },
    { label: "Mas de 20.000", min: 20000.01, max: 999999999, rate: 95.4 }
  ],
  ncd: [
    { label: "Hasta 5.000", min: 0, max: 5000, rate: 94.75 },
    { label: "5.001 a 20.000", min: 5000.01, max: 20000, rate: 95.85 },
    { label: "Mas de 20.000", min: 20000.01, max: 999999999, rate: 96.8 }
  ]
};

const stepDefinitions = [
  { key: "quote", title: "Cotizacion", caption: "Simula tu venta" },
  { key: "account", title: "Cuenta", caption: "Registro o login" },
  { key: "contract", title: "Contrato", caption: "Servicios electronicos" },
  { key: "profile", title: "Expediente", caption: "Datos base" },
  { key: "kyc", title: "KYC", caption: "Conozca a su cliente" },
  { key: "crs", title: "CRS/FATCA", caption: "Residencia fiscal" },
  { key: "documents", title: "Documentos", caption: "Adjuntos y destino" },
  { key: "review", title: "Revision final", caption: "Envio a cumplimiento" }
];

const purposeOptions = [
  "Liquidez",
  "Capital de trabajo",
  "Enfermedad",
  "Estudios",
  "Pago de obligaciones",
  "Compra de activos",
  "Reinversion",
  "Gastos operativos",
  "Otro"
];

const noteLabels = {
  iva: "Nota de credito IVA",
  isd: "Nota de credito ISD",
  ncd: "Otra nota de credito desmaterializada"
};

const clientLabels = {
  pn: "Persona natural",
  pj: "Persona juridica"
};

const documentRules = {
  pn: [
    "Documento de identificacion",
    "Copia de papeleta de votacion actualizada del cliente",
    "Documento de identificacion del conyuge o conviviente",
    "Copia de papeleta de votacion actualizada del conyuge o conviviente",
    "Copia de recibo de servicio basico",
    "Copia de RUC en caso de tenerlo",
    "Certificado bancario",
    "Formulario SRI 101 o constancia de cumplimiento de obligaciones tributarias",
    "Formulario KYC persona natural firmado",
    "Formulario CRS/FATCA persona natural firmado",
    "Estado de cuenta SRI"
  ],
  pj: [
    "Copia Registro Unico de Contribuyentes",
    "Documento de identificacion de firmas autorizadas declaradas",
    "Papeleta de votacion de firmas autorizadas declaradas",
    "Nomina actualizada de accionistas o socios",
    "Copia de nombramiento o poder",
    "Documentos de identificacion de representantes o apoderados",
    "Papeleta de votacion actualizada de representantes o apoderados",
    "Copia de recibo de servicio basico",
    "Certificado de cumplimiento de obligacion y existencia legal",
    "Estados financieros del anio anterior",
    "Estatutos vigentes",
    "Copia de escritura de constitucion",
    "Declaracion de beneficiarios finales",
    "Formulario SRI 101 o constancia de cumplimiento de obligaciones tributarias",
    "Formulario KYC persona juridica firmado",
    "Formulario CRS/FATCA persona juridica firmado",
    "Estado de cuenta SRI"
  ]
};

const schemas = {
  pn: {
    kyc: [
      {
        title: "Datos personales",
        description: "Campos base del formulario Conozca a su Cliente para persona natural.",
        fields: [
          { id: "pn_nombres", label: "Nombres", type: "text", required: true },
          { id: "pn_apellidos", label: "Apellidos", type: "text", required: true },
          { id: "pn_tipo_identificacion", label: "Tipo de identificacion", type: "select", options: ["Cedula", "Pasaporte", "RUC"], required: true },
          { id: "pn_numero_identificacion", label: "Numero de identificacion", type: "text", required: true, validate: "ec-id" },
          { id: "pn_estado_civil", label: "Estado civil", type: "select", options: ["Soltero", "Casado", "Divorciado", "Viudo", "Union de hecho"], required: true },
          { id: "pn_sexo", label: "Sexo", type: "select", options: ["F", "M"], required: true },
          { id: "pn_fecha_nacimiento", label: "Fecha de nacimiento", type: "date", required: true },
          { id: "pn_pais_nacimiento", label: "Pais de nacimiento", type: "text", required: true },
          { id: "pn_direccion_domicilio", label: "Direccion domicilio", type: "textarea", required: true, full: true },
          { id: "pn_direccion_trabajo", label: "Direccion trabajo", type: "textarea", full: true },
          { id: "pn_nacionalidad", label: "Nacionalidad", type: "text", required: true },
          { id: "pn_ciudad_residencia", label: "Ciudad de residencia", type: "text", required: true },
          { id: "pn_correo_contacto", label: "Correo contacto", type: "email", required: true },
          { id: "pn_actividad_economica", label: "Actividad economica", type: "text", required: true },
          { id: "pn_celular", label: "Celular", type: "tel", required: true },
          { id: "pn_telefono_trabajo", label: "Telefono trabajo", type: "tel" },
          { id: "pn_correo_factura", label: "Correo factura electronica", type: "email" },
          { id: "pn_codigo_dactilar", label: "Codigo dactilar", type: "text" },
          { id: "pn_nivel_educativo", label: "Nivel educativo", type: "select", options: ["Basica", "Bachillerato", "Tecnico", "Universitario", "Posgrado", "Otro"] },
          { id: "pn_profesion", label: "Profesion / ocupacion", type: "text", required: true },
          { id: "pn_vivienda", label: "Vivienda", type: "select", options: ["Propia", "Hipotecada", "Alquilada", "Vive con familiares"], required: true }
        ]
      },
      {
        title: "Datos del conyuge o conviviente",
        description: "Seccion incluida en el formulario KYC de persona natural.",
        fields: [
          { id: "pn_conyuge_nombres", label: "Nombres del conyuge o conviviente", type: "text" },
          { id: "pn_conyuge_apellidos", label: "Apellidos del conyuge o conviviente", type: "text" },
          { id: "pn_conyuge_tipo_identificacion", label: "Tipo de identificacion", type: "select", options: ["Cedula", "Pasaporte", "RUC"] },
          { id: "pn_conyuge_identificacion", label: "Numero de identificacion", type: "text", validate: "ec-id" },
          { id: "pn_conyuge_nacionalidad", label: "Nacionalidad", type: "text" },
          { id: "pn_conyuge_ciudad", label: "Ciudad de residencia", type: "text" },
          { id: "pn_conyuge_actividad", label: "Actividad economica", type: "text" },
          { id: "pn_capitulaciones", label: "Capitulaciones", type: "select", options: ["No", "Si"] }
        ]
      },
      {
        title: "PEP y relacion con PEP",
        description: "Validaciones de Persona Politicamente Expuesta segun formulario.",
        fields: [
          { id: "pn_es_pep", label: "Desempena o ha desempenado funciones o cargos publicos", type: "select", options: ["No", "Si"], required: true },
          { id: "pn_funciones_destacadas", label: "Tiene funciones destacadas dentro o fuera del pais", type: "select", options: ["No", "Si"], required: true },
          { id: "pn_cargo_pep", label: "Cargo que desempena o desempeno", type: "text" },
          { id: "pn_institucion_pep", label: "Institucion", type: "text" },
          { id: "pn_fecha_culminacion_pep", label: "Fecha de culminacion del cargo", type: "date" },
          { id: "pn_familiar_pep", label: "Es familiar de un PEP hasta segundo grado", type: "select", options: ["No", "Si"], required: true },
          { id: "pn_parentesco_pep", label: "Parentesco", type: "text" },
          { id: "pn_nombre_pep", label: "Nombre completo del PEP relacionado", type: "text" }
        ]
      },
      {
        title: "Actividad economica, origen y finalidad",
        description: "Seccion de actividad y referencias economicas.",
        fields: [
          { id: "pn_perfil_laboral", label: "Perfil laboral", type: "select", options: ["Independiente", "Empleado", "Jubilado", "Quehacer domestico", "Rentista", "No trabaja"], required: true },
          { id: "pn_nombre_negocio", label: "Nombre del negocio", type: "text" },
          { id: "pn_tipo_negocio", label: "Tipo de negocio", type: "text" },
          { id: "pn_tiempo_actividad", label: "Tiempo en la actividad", type: "text" },
          { id: "pn_negocio_comercio", label: "Actividad comercio", type: "select", options: ["No", "Si"] },
          { id: "pn_negocio_servicios", label: "Actividad servicios", type: "select", options: ["No", "Si"] },
          { id: "pn_ejercicio_profesional", label: "Ejercicio profesional", type: "select", options: ["No", "Si"] },
          { id: "pn_negocio_ciclico", label: "Negocio ciclico", type: "select", options: ["No", "Si"] },
          { id: "pn_direccion_negocio", label: "Direccion del negocio", type: "textarea", full: true },
          { id: "pn_telefono_negocio", label: "Telefono del negocio", type: "tel" },
          { id: "pn_meses_negocio", label: "Numero de meses en actividad", type: "number" },
          { id: "pn_empresa_nombre", label: "Nombre de la empresa donde trabaja", type: "text" },
          { id: "pn_empresa_area", label: "Area / unidad / departamento", type: "text" },
          { id: "pn_empresa_cargo", label: "Cargo actual", type: "text" },
          { id: "pn_empresa_tiempo", label: "Tiempo en la empresa", type: "text" },
          { id: "pn_empresa_actividad", label: "La empresa se dedica a", type: "text" },
          { id: "pn_empresa_direccion", label: "Direccion de la empresa", type: "textarea", full: true },
          { id: "pn_empresa_email", label: "Email laboral", type: "email" },
          { id: "pn_empresa_telefono", label: "Telefono laboral", type: "tel" },
          { id: "pn_origen_fondos", label: "Los fondos invertidos provienen de", type: "textarea", full: true, required: true },
          { id: "pn_finalidad_inversion", label: "La finalidad de la inversion es para", type: "textarea", full: true, required: true }
        ]
      },
      {
        title: "Referencias, cuentas y perfil financiero",
        description: "Seccion financiera y de referencias del formulario.",
        fields: [
          { id: "pn_banco_institucion", label: "Institucion bancaria", type: "text" },
          { id: "pn_banco_cta_cte", label: "Cuenta corriente", type: "text" },
          { id: "pn_banco_cta_ah", label: "Cuenta de ahorros", type: "text" },
          { id: "pn_tarjeta_institucion", label: "Institucion tarjeta de credito", type: "text" },
          { id: "pn_tarjeta_numero", label: "Numero de tarjeta de credito", type: "text" },
          { id: "pn_ingresos", label: "Ingresos", type: "number", step: "0.01", required: true },
          { id: "pn_egresos", label: "Egresos", type: "number", step: "0.01", required: true },
          { id: "pn_activos", label: "Activos", type: "number", step: "0.01" },
          { id: "pn_pasivos", label: "Pasivos", type: "number", step: "0.01" },
          { id: "pn_incrementos", label: "Perfil transaccional estimado - incrementos", type: "number", step: "0.01" },
          { id: "pn_retiros", label: "Perfil transaccional estimado - retiros", type: "number", step: "0.01" }
        ]
      },
      {
        title: "Beneficiario final",
        description: "Datos del beneficiario final reportado por el cliente.",
        fields: [
          { id: "pn_beneficiario_nombre", label: "Nombre completo", type: "text", required: true },
          { id: "pn_beneficiario_tipo_id", label: "Tipo de identificacion", type: "select", options: ["Cedula", "Pasaporte", "RUC"], required: true },
          { id: "pn_beneficiario_numero", label: "Numero de identificacion", type: "text", validate: "ec-id" },
          { id: "pn_beneficiario_nacionalidad", label: "Nacionalidad", type: "text" },
          { id: "pn_beneficiario_sexo", label: "Sexo", type: "select", options: ["F", "M"] },
          { id: "pn_beneficiario_celular", label: "Celular", type: "tel" },
          { id: "pn_beneficiario_direccion", label: "Direccion", type: "textarea", full: true }
        ]
      }
    ],
    crs: [
      {
        title: "Autocertificacion de residencia fiscal",
        description: "Campos del formulario CRS/FATCA para persona natural.",
        fields: [
          { id: "crs_pn_apellidos", label: "Apellidos", type: "text", required: true },
          { id: "crs_pn_nombres", label: "Nombres", type: "text", required: true },
          { id: "crs_pn_fecha_nacimiento", label: "Fecha de nacimiento", type: "date", required: true },
          { id: "crs_pn_direccion", label: "Direccion permanente de residencia", type: "textarea", full: true, required: true },
          { id: "crs_pn_ciudad", label: "Ciudad", type: "text", required: true },
          { id: "crs_pn_provincia", label: "Provincia", type: "text" },
          { id: "crs_pn_postal", label: "Codigo postal", type: "text" },
          { id: "crs_pn_pais", label: "Pais", type: "text", required: true },
          { id: "crs_pn_us_person", label: "Es una persona estadounidense para fines fiscales", type: "select", options: ["No", "Si"], required: true },
          { id: "crs_pn_us_tin", label: "Numero de identificacion tributaria de EE.UU.", type: "text" },
          { id: "crs_pn_w9", label: "Adjunta formulario W-9", type: "select", options: ["No", "Si"] },
          { id: "crs_pn_other_residence", label: "Es residente de otro pais distinto de Estados Unidos para fines fiscales", type: "select", options: ["No", "Si"], required: true },
          { id: "crs_pn_country_1", label: "Pais de residencia fiscal 1", type: "text", required: true, defaultValue: "Ecuador" },
          { id: "crs_pn_tin_1", label: "TIN / NIF pais 1", type: "text" },
          { id: "crs_pn_country_2", label: "Pais de residencia fiscal 2", type: "text" },
          { id: "crs_pn_tin_2", label: "TIN / NIF pais 2", type: "text" },
          { id: "crs_pn_country_3", label: "Pais de residencia fiscal 3", type: "text" },
          { id: "crs_pn_tin_3", label: "TIN / NIF pais 3", type: "text" },
          { id: "crs_pn_country_4", label: "Pais de residencia fiscal 4", type: "text" },
          { id: "crs_pn_tin_4", label: "TIN / NIF pais 4", type: "text" }
        ]
      },
      {
        title: "Declaracion FATCA y certificacion",
        description: "Compromisos y declaracion final de persona natural.",
        fields: [
          { id: "crs_pn_fatca_declara", label: "Declaracion FATCA", type: "select", options: ["No es persona estadounidense", "Si es persona estadounidense"], required: true },
          { id: "crs_pn_firmante", label: "Nombre del firmante", type: "text", required: true },
          { id: "crs_pn_calidad", label: "Calidad en la que funge el firmante", type: "text" },
          { id: "crs_pn_fecha_firma", label: "Fecha de firma", type: "date" }
        ]
      }
    ]
  },
  pj: {
    kyc: [
      {
        title: "Datos de la empresa o institucion",
        description: "Campos principales del formulario KYC persona juridica.",
        fields: [
          { id: "pj_razon_social", label: "Razon social", type: "text", required: true },
          { id: "pj_tipo_identificacion", label: "Tipo de identificacion", type: "select", options: ["RUC", "Pasaporte", "Otro"], required: true },
          { id: "pj_numero_identificacion", label: "Numero de identificacion", type: "text", required: true },
          { id: "pj_actividad_economica", label: "Actividad economica", type: "text", required: true },
          { id: "pj_nacionalidad", label: "Nacionalidad", type: "text" },
          { id: "pj_tipo_empresa", label: "Empresa, compania o sociedad", type: "text" },
          { id: "pj_sector", label: "Sector economico", type: "select", options: ["Privada financiera", "Privada no financiera", "Publica", "Otra"], required: true },
          { id: "pj_direccion_empresa", label: "Direccion de la empresa", type: "textarea", full: true, required: true },
          { id: "pj_pais_residencia_fiscal", label: "Pais de residencia fiscal", type: "text", required: true },
          { id: "pj_fecha_constitucion", label: "Fecha de constitucion", type: "date" },
          { id: "pj_correo_personal", label: "Correo personal", type: "email" },
          { id: "pj_ciudad_residencia", label: "Ciudad de residencia", type: "text" },
          { id: "pj_correo_institucional", label: "Correo institucional", type: "email", required: true },
          { id: "pj_web", label: "Pagina web", type: "text" },
          { id: "pj_celular", label: "Celular", type: "tel" },
          { id: "pj_tel_trabajo", label: "Telefono de trabajo", type: "tel" }
        ]
      },
      {
        title: "Datos del representante legal",
        description: "Informacion del representante o apoderado.",
        fields: [
          { id: "pj_rl_nombres", label: "Nombres", type: "text", required: true },
          { id: "pj_rl_apellidos", label: "Apellidos", type: "text", required: true },
          { id: "pj_rl_tipo_id", label: "Tipo de identificacion", type: "select", options: ["Cedula", "Pasaporte", "RUC"], required: true },
          { id: "pj_rl_numero_id", label: "Numero de identificacion", type: "text", required: true, validate: "ec-id" },
          { id: "pj_rl_nacionalidad", label: "Nacionalidad", type: "text" },
          { id: "pj_rl_codigo_dactilar", label: "Codigo dactilar", type: "text" },
          { id: "pj_rl_ciudad", label: "Ciudad de residencia", type: "text" },
          { id: "pj_rl_profesion", label: "Profesion", type: "text" },
          { id: "pj_rl_tiempo_empresa", label: "Tiempo de permanencia en la empresa", type: "text" },
          { id: "pj_rl_fecha_vencimiento_nombramiento", label: "Fecha de vencimiento del nombramiento", type: "date" },
          { id: "pj_rl_cargo", label: "Cargo que desempena", type: "text", required: true },
          { id: "pj_rl_direccion", label: "Direccion", type: "textarea", full: true },
          { id: "pj_rl_celular", label: "Celular", type: "tel" }
        ]
      },
      {
        title: "PEP del representante legal",
        description: "Validaciones PEP contenidas en el formulario PJ.",
        fields: [
          { id: "pj_rl_pep", label: "Desempena o ha desempenado cargos publicos", type: "select", options: ["No", "Si"], required: true },
          { id: "pj_rl_funciones_destacadas", label: "Tiene funciones destacadas dentro o fuera del pais", type: "select", options: ["No", "Si"], required: true },
          { id: "pj_rl_cargo_pep", label: "Cargo que desempena o desempeno", type: "text" },
          { id: "pj_rl_institucion_pep", label: "Institucion", type: "text" },
          { id: "pj_rl_fecha_fin_pep", label: "Fecha de culminacion del cargo", type: "date" },
          { id: "pj_rl_familiar_pep", label: "Es familiar de un PEP", type: "select", options: ["No", "Si"], required: true },
          { id: "pj_rl_parentesco_pep", label: "Parentesco", type: "text" },
          { id: "pj_rl_nombre_pep", label: "Nombre completo del PEP", type: "text" }
        ]
      },
      {
        title: "Referencias, notificaciones y portafolio",
        description: "Datos complementarios para relaciones operativas con BANRIO.",
        fields: [
          { id: "pj_banco_institucion", label: "Institucion bancaria", type: "text" },
          { id: "pj_cta_corriente", label: "Cuenta corriente", type: "text" },
          { id: "pj_cta_ahorros", label: "Cuenta de ahorros", type: "text" },
          { id: "pj_tarjeta_institucion", label: "Institucion de tarjeta de credito", type: "text" },
          { id: "pj_tarjeta_numero", label: "Numero de tarjeta", type: "text" },
          { id: "pj_direccion_liquidaciones", label: "Direccion para entrega de estado de cuenta, notificaciones y liquidaciones", type: "textarea", full: true },
          { id: "pj_direccion_electronica", label: "Direccion electronica", type: "email" },
          { id: "pj_contacto_autorizado", label: "Nombre de contacto autorizado", type: "text" },
          { id: "pj_contacto_ausencia", label: "En ausencia del contacto autorizado se notificara a", type: "text" },
          { id: "pj_apertura_portafolio", label: "Autoriza apertura y manejo de un portafolio de valores", type: "select", options: ["Si", "No"], required: true }
        ]
      },
      {
        title: "Informacion financiera y estructuras de control",
        description: "Informacion financiera, firmas autorizadas, socios y beneficiarios finales.",
        fields: [
          { id: "pj_ingresos", label: "Ingresos", type: "number", step: "0.01", required: true },
          { id: "pj_egresos", label: "Egresos", type: "number", step: "0.01", required: true },
          { id: "pj_activos", label: "Activos", type: "number", step: "0.01" },
          { id: "pj_pasivos", label: "Pasivos", type: "number", step: "0.01" },
          { id: "pj_firmas_autorizadas", label: "Registro de firmas autorizadas", type: "textarea", full: true, placeholder: "Ejemplo: Ana Perez | 0912345678 | Gerente General | Firma individual" },
          { id: "pj_socios_accionistas", label: "Nomina de socios / accionistas desde 10% de participacion", type: "textarea", full: true, placeholder: "Ejemplo: Carlos Vega | 1799999999001 | 1.500 acciones | 30%" },
          { id: "pj_beneficiarios_finales", label: "Beneficiarios finales", type: "textarea", full: true, placeholder: "Ejemplo: Maria Torres | Cedula | 0922222222 | Ecuatoriana | F | 0999999999 | Guayaquil" }
        ]
      }
    ],
    crs: [
      {
        title: "Autocertificacion fiscal de sociedades",
        description: "Primera parte del formulario CRS/FATCA para persona juridica.",
        fields: [
          { id: "crs_pj_razon_social", label: "Razon social de la entidad", type: "text", required: true },
          { id: "crs_pj_pais_constitucion", label: "Pais de constitucion", type: "text", required: true },
          { id: "crs_pj_direccion_legal", label: "Direccion legal", type: "textarea", full: true, required: true },
          { id: "crs_pj_ciudad_legal", label: "Ciudad", type: "text", required: true },
          { id: "crs_pj_provincia_legal", label: "Provincia", type: "text" },
          { id: "crs_pj_postal_legal", label: "Codigo postal", type: "text" },
          { id: "crs_pj_pais_legal", label: "Pais", type: "text" },
          { id: "crs_pj_direccion_postal", label: "Direccion postal", type: "textarea", full: true },
          { id: "crs_pj_ciudad_postal", label: "Ciudad postal", type: "text" },
          { id: "crs_pj_provincia_postal", label: "Provincia postal", type: "text" },
          { id: "crs_pj_postal_postal", label: "Codigo postal postal", type: "text" },
          { id: "crs_pj_pais_postal", label: "Pais postal", type: "text" },
          { id: "crs_pj_sociedad_inversion_no_participante", label: "Es sociedad de inversion en jurisdiccion no participante manejada por otra institucion financiera", type: "select", options: ["No", "Si"] },
          { id: "crs_pj_sociedad_inversion_otro", label: "Es otro tipo de sociedad de inversion", type: "select", options: ["No", "Si"] },
          { id: "crs_pj_institucion_financiera", label: "Es institucion financiera de deposito, custodia o seguros", type: "select", options: ["No", "Si"] },
          { id: "crs_pj_cotiza_bolsa", label: "Es entidad cuyas acciones cotizan en bolsa", type: "select", options: ["No", "Si"] },
          { id: "crs_pj_mercado_bolsa", label: "Nombre del mercado donde cotiza", type: "text" },
          { id: "crs_pj_gubernamental", label: "Es entidad gubernamental, organismo internacional o sin fines de lucro", type: "select", options: ["No", "Si"] },
          { id: "crs_pj_nff_pasiva", label: "Es entidad no financiera pasiva", type: "select", options: ["No", "Si"] },
          { id: "crs_pj_controlantes", label: "Personas que ejercen control sobre la sociedad", type: "textarea", full: true, placeholder: "Indique una por linea: Nombre | Cargo o relacion" },
          { id: "crs_pj_us_person", label: "Es persona estadounidense para fines fiscales", type: "select", options: ["No", "Si"], required: true },
          { id: "crs_pj_us_tin", label: "Numero de identificacion tributaria de EE.UU.", type: "text" },
          { id: "crs_pj_w9", label: "Adjunta formulario W-9", type: "select", options: ["No", "Si"] },
          { id: "crs_pj_other_residence", label: "Es residente de otro pais distinto de Estados Unidos para fines fiscales", type: "select", options: ["No", "Si"], required: true },
          { id: "crs_pj_country_1", label: "Pais de residencia fiscal 1", type: "text", required: true, defaultValue: "Ecuador" },
          { id: "crs_pj_tin_1", label: "TIN / NIF pais 1", type: "text", defaultValue: "1191707970001" },
          { id: "crs_pj_country_2", label: "Pais de residencia fiscal 2", type: "text" },
          { id: "crs_pj_tin_2", label: "TIN / NIF pais 2", type: "text" },
          { id: "crs_pj_country_3", label: "Pais de residencia fiscal 3", type: "text" },
          { id: "crs_pj_tin_3", label: "TIN / NIF pais 3", type: "text" },
          { id: "crs_pj_country_4", label: "Pais de residencia fiscal 4", type: "text" },
          { id: "crs_pj_tin_4", label: "TIN / NIF pais 4", type: "text" }
        ]
      },
      {
        title: "Declaracion FATCA de persona juridica",
        description: "Opciones visibles del formulario real remitido por BANRIO.",
        fields: [
          { id: "crs_pj_fatca_categoria", label: "Categoria FATCA declarada", type: "select", options: [
            "1. Persona juridica estadounidense",
            "2. No estadounidense sin beneficiarios finales estadounidenses sustanciales",
            "2. No estadounidense con beneficiarios finales estadounidenses sustanciales",
            "3. Persona juridica no estadounidense exenta",
            "4. Persona que informa en forma directa al IRS",
            "5. Institucion financiera extranjera"
          ], required: true },
          { id: "crs_pj_fatca_exenta_subcategoria", label: "Subcategoria FATCA exenta", type: "select", options: [
            "Entidad sin fines de lucro",
            "Beneficiario final exento",
            "Entidad no financiera activa",
            "Entidad que cotiza en bolsa o afiliada",
            "Entidad intra-afiliada",
            "Entidad no financiera de grupo no financiero",
            "Entidad start-up o nueva linea de negocios",
            "Entidad en liquidacion o quiebra",
            "Entidad seccion 501(c)",
            "No aplica"
          ] },
          { id: "crs_pj_fatca_direct_report", label: "Categoria de reporte directo al IRS", type: "select", options: [
            "Intermediario calificado",
            "Fideicomiso extranjero con acuerdo de retencion",
            "Partenariado extranjero con acuerdo de retencion",
            "Entidad extranjera no financiera de reporte directo",
            "No aplica"
          ] },
          { id: "crs_pj_beneficiarios_usa", label: "Beneficiarios finales estadounidenses sustanciales", type: "textarea", full: true, placeholder: "Nombre | RUC/ID | Porcentaje de propiedad" },
          { id: "crs_pj_giin", label: "Numero GIIN o certificacion de excepcion", type: "text" },
          { id: "crs_pj_firmante", label: "Nombre del firmante", type: "text", required: true },
          { id: "crs_pj_calidad", label: "Calidad en la que funge el firmante", type: "text" },
          { id: "crs_pj_fecha_firma", label: "Fecha de firma", type: "date" }
        ]
      }
    ]
  }
};

const state = loadInitialState();
let currentStageIndex = 0;

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadInitialState() {
  const saved = loadJson(STORAGE.tempState, null);
  return saved || {
    quote: {
      fullName: "",
      email: "",
      phone: "",
      noteType: "iva",
      amount: 0,
      privacy: "si",
      rate: 0,
      receive: 0,
      accepted: false,
      declined: false
    },
    user: {
      id: "",
      fullName: "",
      email: "",
      phone: "",
      loggedIn: false,
      contractAccepted: false,
      preferredChannel: "web"
    },
    expediente: {
      clientType: "pn",
      mainIdNumber: "",
      openingNote: "",
      sriStatementFiles: []
    },
    forms: {
      pn: {},
      pj: {},
      crsPn: {},
      crsPj: {}
    },
    documents: {
      purposes: ["Liquidez"],
      otherPurpose: "",
      files: {}
    },
    submission: {
      status: "Sin iniciar",
      caseCode: "",
      complianceMailSubject: "",
      complianceMailBody: ""
    },
    activity: [
      "Prototipo cargado. Puedes comenzar con la cotizacion."
    ]
  };
}

function persistState() {
  saveJson(STORAGE.tempState, state);
}

function pushActivity(message) {
  state.activity.unshift(message);
  state.activity = state.activity.slice(0, 14);
  persistState();
  renderActivity();
  appendAudit(message, "cliente");
}

function appendAudit(message, source = "sistema") {
  const audit = loadJson(STORAGE.audit, []);
  audit.unshift({
    id: `AUD-${Date.now()}`,
    source,
    message,
    at: new Date().toISOString()
  });
  saveJson(STORAGE.audit, audit.slice(0, 100));
}

function getPricing() {
  return loadJson(STORAGE.pricing, defaultPricing);
}

function getAccounts() {
  return loadJson(STORAGE.accounts, []);
}

function saveAccounts(accounts) {
  saveJson(STORAGE.accounts, accounts);
}

function setSession(account) {
  saveJson(STORAGE.session, {
    id: account.id,
    email: account.email
  });
}

function clearSession() {
  localStorage.removeItem(STORAGE.session);
}

function currency(value) {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD"
  }).format(Number(value || 0));
}

function percent(value) {
  return `${Number(value || 0).toFixed(2)}%`;
}

function buildStepRail() {
  const container = document.querySelector("#step-list");
  container.innerHTML = stepDefinitions.map((step, index) => `
    <button class="step-button ${index === currentStageIndex ? "is-current" : ""}" type="button" data-step-index="${index}">
      <span class="step-meta">Paso ${index + 1}</span>
      <strong>${step.title}</strong><br>
      <span>${step.caption}</span>
    </button>
  `).join("");

  container.querySelectorAll(".step-button").forEach((button) => {
    button.addEventListener("click", () => goToStage(Number(button.dataset.stepIndex)));
  });
}

function setStage(index) {
  currentStageIndex = Math.max(0, Math.min(stepDefinitions.length - 1, index));

  document.querySelectorAll(".stage-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.stage === stepDefinitions[currentStageIndex].key);
  });

  buildStepRail();
}

function goToStage(index) {
  if (index > 0 && !state.quote.accepted) {
    pushActivity("Primero debes aceptar la cotizacion para abrir el flujo de cuenta y expediente.");
    return;
  }

  if (index > 1 && !state.user.loggedIn) {
    pushActivity("Necesitas crear tu cuenta o iniciar sesion antes de avanzar al contrato.");
    return;
  }

  if (index > 2 && !state.user.contractAccepted) {
    pushActivity("Debes aceptar el contrato de servicios electronicos antes de iniciar el expediente.");
    return;
  }

  setStage(index);
}

function updateGlobalChips() {
  document.querySelector("#request-status-chip").textContent = state.submission.status;
  document.querySelector("#session-chip").textContent = state.user.loggedIn ? "Si" : "No";
  document.querySelector("#client-type-chip").textContent = clientLabels[state.expediente.clientType] || "Pendiente";
  document.querySelector("#summary-client-name").textContent = state.user.fullName || state.quote.fullName || "Pendiente";
  document.querySelector("#summary-client-email").textContent = state.user.email || state.quote.email || "Pendiente";
  document.querySelector("#summary-client-type").textContent = clientLabels[state.expediente.clientType] || "Pendiente";
  document.querySelector("#summary-client-offer").textContent = currency(state.quote.receive);
}

function renderActivity() {
  const feed = document.querySelector("#activity-feed");
  feed.innerHTML = state.activity.map((item) => `<li>${item}</li>`).join("");
}

function renderAuthSummary() {
  document.querySelector("#auth-current-user").textContent = state.user.loggedIn ? state.user.fullName : "No autenticado";
  document.querySelector("#auth-current-email").textContent = state.user.loggedIn ? state.user.email : "-";
  document.querySelector("#auth-draft-status").textContent = localStorage.getItem(STORAGE.tempState) ? "Guardado local disponible" : "Sin guardar";
}

function getQuoteRate(noteType, amount) {
  const pricing = getPricing();
  const table = pricing[noteType] || [];
  const row = table.find((item) => amount >= Number(item.min) && amount <= Number(item.max));
  return row ? Number(row.rate) : 0;
}

function buildQuoteMailto() {
  const subject = `BANRIO | Cotizacion preliminar de venta de ${noteLabels[state.quote.noteType] || "nota de credito"}`;
  const body = [
    `Hola ${state.quote.fullName || "cliente"},`,
    "",
    "Tu cotizacion preliminar para la venta de nota de credito SRI ha sido generada.",
    `Tipo de nota: ${noteLabels[state.quote.noteType] || "-"}`,
    `Monto nominal: ${currency(state.quote.amount)}`,
    `Precio estimado: ${percent(state.quote.rate)}`,
    `Valor estimado a recibir: ${currency(state.quote.receive)}`,
    "",
    "Esta oferta es referencial y se confirma luego de la revision documental, de cumplimiento y operativa.",
    "",
    "BANRIO Casa de Valores S.A."
  ].join("\n");

  return {
    subject,
    body,
    href: `mailto:${state.quote.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  };
}

function renderQuoteEmailPreview() {
  const mail = buildQuoteMailto();
  document.querySelector("#quote-email-subject").textContent = mail.subject;
  document.querySelector("#quote-email-body").value = mail.body;
  document.querySelector("#quote-email-link").href = mail.href;
}

function logMail(to, subject, body, type) {
  const log = loadJson(STORAGE.mailLog, []);
  log.unshift({
    id: `MAIL-${Date.now()}`,
    to,
    subject,
    body,
    type,
    at: new Date().toISOString()
  });
  saveJson(STORAGE.mailLog, log.slice(0, 80));
}

function bindQuote() {
  document.querySelector("#quote-form").addEventListener("submit", (event) => {
    event.preventDefault();

    state.quote.fullName = document.querySelector("#quote-full-name").value.trim();
    state.quote.email = document.querySelector("#quote-email").value.trim();
    state.quote.phone = document.querySelector("#quote-phone").value.trim();
    state.quote.noteType = document.querySelector("#quote-note-type").value;
    state.quote.amount = Number(document.querySelector("#quote-amount").value || 0);
    state.quote.privacy = document.querySelector("#quote-privacy").value;
    state.quote.rate = getQuoteRate(state.quote.noteType, state.quote.amount);
    state.quote.receive = Number((state.quote.amount * state.quote.rate / 100).toFixed(2));
    state.quote.accepted = false;
    state.quote.declined = false;

    document.querySelector("#quote-result-amount").textContent = currency(state.quote.amount);
    document.querySelector("#quote-result-rate").textContent = percent(state.quote.rate);
    document.querySelector("#quote-result-receive").textContent = currency(state.quote.receive);
    document.querySelector("#accept-quote-button").disabled = false;
    document.querySelector("#decline-quote-button").disabled = false;

    renderQuoteEmailPreview();
    logMail(state.quote.email, buildQuoteMailto().subject, buildQuoteMailto().body, "cotizacion-cliente");

    const quotes = loadJson(STORAGE.quotes, []);
    quotes.unshift({
      id: `QUO-${Date.now()}`,
      fullName: state.quote.fullName,
      email: state.quote.email,
      phone: state.quote.phone,
      noteType: state.quote.noteType,
      amount: state.quote.amount,
      rate: state.quote.rate,
      receive: state.quote.receive,
      at: new Date().toISOString()
    });
    saveJson(STORAGE.quotes, quotes.slice(0, 80));

    pushActivity(`Se genero una cotizacion preliminar por ${currency(state.quote.receive)} y se preparo el correo al cliente ${state.quote.email}.`);
    persistState();
    updateGlobalChips();
  });

  document.querySelector("#accept-quote-button").addEventListener("click", () => {
    state.quote.accepted = true;
    state.quote.declined = false;
    state.submission.status = "Oferta aceptada";
    if (!state.user.email) {
      document.querySelector("#register-email").value = state.quote.email || "";
      document.querySelector("#register-name").value = state.quote.fullName || "";
      document.querySelector("#register-phone").value = state.quote.phone || "";
      document.querySelector("#login-email").value = state.quote.email || "";
    }
    pushActivity("La cotizacion fue aceptada. Continua con la creacion o ingreso de cuenta.");
    persistState();
    updateGlobalChips();
    goToStage(1);
  });

  document.querySelector("#decline-quote-button").addEventListener("click", () => {
    state.quote.accepted = false;
    state.quote.declined = true;
    state.submission.status = "Cotizado";
    pushActivity("La cotizacion fue descartada por el cliente. El lead queda registrado.");
    persistState();
    updateGlobalChips();
  });
}

function bindAuth() {
  document.querySelectorAll(".segment-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".segment-button").forEach((item) => item.classList.toggle("is-active", item === button));
      document.querySelectorAll(".auth-form").forEach((form) => form.classList.toggle("is-visible", form.dataset.authForm === button.dataset.authMode));
    });
  });

  document.querySelector("#register-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#register-name").value.trim();
    const email = document.querySelector("#register-email").value.trim().toLowerCase();
    const phone = document.querySelector("#register-phone").value.trim();
    const password = document.querySelector("#register-password").value;
    const privacy = document.querySelector("#register-privacy").checked;

    if (!privacy) {
      pushActivity("Para la demo necesitas aceptar el almacenamiento local del borrador.");
      return;
    }

    if (password.length < 6) {
      pushActivity("La contrasena demo debe tener al menos 6 caracteres.");
      return;
    }

    const accounts = getAccounts();
    const existing = accounts.find((item) => item.email === email);
    if (existing) {
      pushActivity("Ese correo ya tiene una cuenta demo. Puedes iniciar sesion.");
      return;
    }

    const account = {
      id: `CLI-${Date.now()}`,
      fullName: name,
      email,
      phone,
      password,
      contractAccepted: false,
      createdAt: new Date().toISOString()
    };

    accounts.push(account);
    saveAccounts(accounts);
    setSession(account);

    state.user = {
      id: account.id,
      fullName: account.fullName,
      email: account.email,
      phone: account.phone,
      loggedIn: true,
      contractAccepted: false,
      preferredChannel: "web"
    };

    state.submission.status = "Cuenta creada";
    persistState();
    updateGlobalChips();
    renderAuthSummary();
    pushActivity(`Cuenta demo creada para ${account.email}. Ya puedes aceptar el contrato de servicios electronicos.`);
  });

  document.querySelector("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#login-email").value.trim().toLowerCase();
    const password = document.querySelector("#login-password").value;
    const accounts = getAccounts();
    const account = accounts.find((item) => item.email === email && item.password === password);

    if (!account) {
      pushActivity("No se encontro una cuenta demo con ese correo y contrasena.");
      return;
    }

    setSession(account);
    state.user = {
      id: account.id,
      fullName: account.fullName,
      email: account.email,
      phone: account.phone,
      loggedIn: true,
      contractAccepted: Boolean(account.contractAccepted),
      preferredChannel: account.preferredChannel || "web"
    };

    state.submission.status = account.contractAccepted ? "Cuenta activa" : "Cuenta creada";
    persistState();
    updateGlobalChips();
    renderAuthSummary();
    pushActivity(`Sesion iniciada para ${account.email}.`);
  });

  document.querySelector("#logout-button").addEventListener("click", () => {
    clearSession();
    state.user.loggedIn = false;
    state.user.id = "";
    state.user.fullName = "";
    state.user.email = "";
    state.user.phone = "";
    state.user.contractAccepted = false;
    state.submission.status = state.quote.accepted ? "Oferta aceptada" : "Sin iniciar";
    persistState();
    updateGlobalChips();
    renderAuthSummary();
    pushActivity("Sesion cerrada en la demo.");
  });

  document.querySelector("#go-contract-button").addEventListener("click", () => {
    if (!state.user.loggedIn) {
      pushActivity("Primero debes iniciar sesion o crear una cuenta.");
      return;
    }
    goToStage(2);
  });
}

function bindContract() {
  document.querySelector("#contract-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const read = document.querySelector("#contract-read").checked;
    const consent = document.querySelector("#contract-consent").checked;
    const channel = document.querySelector("#contract-channel").value;
    const notes = document.querySelector("#contract-notes").value.trim();

    if (!state.user.loggedIn) {
      pushActivity("Debes tener una cuenta activa antes de aceptar el contrato.");
      return;
    }

    if (!read || !consent) {
      pushActivity("Debes leer y aceptar el contrato para activar la cuenta.");
      return;
    }

    state.user.contractAccepted = true;
    state.user.preferredChannel = channel;
    state.submission.status = "Cuenta activa";

    const accounts = getAccounts().map((account) => {
      if (account.email === state.user.email) {
        return {
          ...account,
          contractAccepted: true,
          preferredChannel: channel,
          contractNotes: notes
        };
      }
      return account;
    });
    saveAccounts(accounts);

    pushActivity(`Contrato de servicios electronicos aceptado. Canal preferido: ${channel}.`);
    persistState();
    updateGlobalChips();
    goToStage(3);
  });
}

function createFieldMarkup(field, values) {
  const value = values[field.id] ?? field.defaultValue ?? "";
  const required = field.required ? "required" : "";
  const full = field.full ? " full-span" : "";
  const placeholder = field.placeholder || "";
  const extraClass = field.validate ? ` validate-${field.validate}` : "";

  if (field.type === "select") {
    return `
      <div class="field-row${full}">
        <label for="${field.id}">${field.label}</label>
        <select id="${field.id}" name="${field.id}" ${required} class="${extraClass}">
          <option value="">Seleccione</option>
          ${field.options.map((option) => `<option value="${option}" ${option === value ? "selected" : ""}>${option}</option>`).join("")}
        </select>
        <span class="field-status" data-status-for="${field.id}"></span>
      </div>
    `;
  }

  if (field.type === "textarea") {
    return `
      <div class="field-row${full}">
        <label for="${field.id}">${field.label}</label>
        <textarea id="${field.id}" name="${field.id}" rows="4" placeholder="${placeholder}" ${required} class="${extraClass}">${value}</textarea>
        <span class="field-status" data-status-for="${field.id}"></span>
      </div>
    `;
  }

  return `
    <div class="field-row${full}">
      <label for="${field.id}">${field.label}</label>
      <input id="${field.id}" name="${field.id}" type="${field.type}" value="${value}" placeholder="${placeholder}" ${required} class="${extraClass}" ${field.step ? `step="${field.step}"` : ""}>
      <span class="field-status" data-status-for="${field.id}"></span>
    </div>
  `;
}

function renderSchema(containerId, sections, valueBucket) {
  const container = document.querySelector(containerId);
  container.innerHTML = sections.map((section, sectionIndex) => `
    <article class="dynamic-section">
      <div class="dynamic-section-header">
        <div>
          <p>Seccion ${sectionIndex + 1}</p>
          <h3>${section.title}</h3>
        </div>
        <span class="status-pill">${section.description}</span>
      </div>
      <div class="field-grid">
        ${section.fields.map((field) => createFieldMarkup(field, valueBucket)).join("")}
      </div>
    </article>
  `).join("");
}

function currentKycBucket() {
  return state.expediente.clientType === "pn" ? state.forms.pn : state.forms.pj;
}

function currentCrsBucket() {
  return state.expediente.clientType === "pn" ? state.forms.crsPn : state.forms.crsPj;
}

function renderDynamicForms() {
  renderSchema("#kyc-form-container", schemas[state.expediente.clientType].kyc, currentKycBucket());
  renderSchema("#crs-form-container", schemas[state.expediente.clientType].crs, currentCrsBucket());
  bindDynamicInputs("#kyc-form-container", currentKycBucket());
  bindDynamicInputs("#crs-form-container", currentCrsBucket());
  applyFieldValidations();
}

function bindDynamicInputs(containerSelector, bucket) {
  document.querySelector(containerSelector).querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      bucket[field.id] = field.value;
      persistState();
      updateReview();
    });
    field.addEventListener("change", () => {
      bucket[field.id] = field.value;
      persistState();
      updateReview();
    });
  });
}

function renderPurposeChoices() {
  const grid = document.querySelector("#purpose-choice-grid");
  grid.innerHTML = purposeOptions.map((option) => `
    <button class="choice-chip ${state.documents.purposes.includes(option) ? "is-selected" : ""}" type="button" data-purpose="${option}">
      ${option}
    </button>
  `).join("");

  grid.querySelectorAll(".choice-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const value = chip.dataset.purpose;
      if (state.documents.purposes.includes(value)) {
        state.documents.purposes = state.documents.purposes.filter((item) => item !== value);
      } else {
        state.documents.purposes.push(value);
      }
      if (!state.documents.purposes.length) {
        state.documents.purposes = ["Liquidez"];
      }
      persistState();
      renderPurposeChoices();
      updateReview();
    });
  });

  document.querySelector("#other-purpose").value = state.documents.otherPurpose || "";
  document.querySelector("#other-purpose").oninput = (event) => {
    state.documents.otherPurpose = event.target.value;
    persistState();
    updateReview();
  };
}

function renderDocumentChecklist() {
  const container = document.querySelector("#document-checklist-container");
  const docs = documentRules[state.expediente.clientType];
  container.innerHTML = docs.map((label, index) => {
    const docId = `${state.expediente.clientType}-doc-${index}`;
    const files = state.documents.files[docId] || [];
    return `
      <article class="document-item">
        <div class="document-item-head">
          <div>
            <p class="card-kicker">Documento ${index + 1}</p>
            <h3>${label}</h3>
          </div>
          <span class="document-chip">${files.length} archivo(s) registrados</span>
        </div>
        <label class="stack-form">
          <span>Cargar varios documentos</span>
          <input type="file" data-document-id="${docId}" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xls,.xlsx">
        </label>
        <ul class="document-files">
          ${files.length ? files.map((file) => `<li>${file}</li>`).join("") : "<li>Sin archivos registrados todavia.</li>"}
        </ul>
      </article>
    `;
  }).join("");

  container.querySelectorAll("input[type='file']").forEach((input) => {
    input.addEventListener("change", () => {
      const names = [...input.files].map((file) => file.name);
      state.documents.files[input.dataset.documentId] = names;
      persistState();
      renderDocumentChecklist();
      updateReview();
      pushActivity(`Se registraron ${names.length} archivo(s) en el checklist documental.`);
    });
  });
}

function updateReview() {
  const review = document.querySelector("#review-summary");
  const filesCount = Object.values(state.documents.files).reduce((sum, files) => sum + files.length, 0);
  const selectedClient = state.expediente.clientType;
  const requiredDocs = documentRules[selectedClient].length;
  const kycFields = Object.values(currentKycBucket()).filter(Boolean).length;
  const crsFields = Object.values(currentCrsBucket()).filter(Boolean).length;
  const idValidity = validateIdFlexible(state.expediente.mainIdNumber);

  review.innerHTML = `
    <div class="review-item">
      <span>Cliente</span>
      <strong>${state.user.fullName || state.quote.fullName || "Pendiente"}</strong>
      <div class="badge-line ${state.user.loggedIn ? "badge-success" : "badge-danger"}">${state.user.loggedIn ? "Cuenta activa en demo" : "Cuenta pendiente"}</div>
    </div>
    <div class="review-item">
      <span>Cotizacion</span>
      <strong>${currency(state.quote.receive)}</strong>
      <div class="badge-line ${state.quote.accepted ? "badge-success" : "badge-danger"}">${state.quote.accepted ? "Oferta aceptada" : "Oferta no aceptada"}</div>
    </div>
    <div class="review-item">
      <span>Contrato</span>
      <strong>${state.user.contractAccepted ? "Aceptado" : "Pendiente"}</strong>
      <div class="badge-line ${state.user.contractAccepted ? "badge-success" : "badge-danger"}">${state.user.preferredChannel || "Sin canal"}</div>
    </div>
    <div class="review-item">
      <span>Tipo de cliente</span>
      <strong>${clientLabels[selectedClient]}</strong>
      <div class="badge-line">${selectedClient.toUpperCase()}</div>
    </div>
    <div class="review-item">
      <span>KYC completado en campos capturados</span>
      <strong>${kycFields} campo(s) con informacion</strong>
      <div class="badge-line">${kycFields > 10 ? "Buen avance" : "Aun incompleto"}</div>
    </div>
    <div class="review-item">
      <span>CRS/FATCA capturado</span>
      <strong>${crsFields} campo(s) con informacion</strong>
      <div class="badge-line">${crsFields > 8 ? "Buen avance" : "Aun incompleto"}</div>
    </div>
    <div class="review-item">
      <span>Documentos registrados</span>
      <strong>${filesCount} archivo(s)</strong>
      <div class="badge-line">${requiredDocs} items documentales esperados</div>
    </div>
    <div class="review-item">
      <span>Destino del dinero</span>
      <strong>${state.documents.purposes.join(", ")}${state.documents.otherPurpose ? ` / ${state.documents.otherPurpose}` : ""}</strong>
      <div class="badge-line">Declarado por el cliente</div>
    </div>
    <div class="review-item">
      <span>Validacion del numero principal</span>
      <strong>${state.expediente.mainIdNumber || "Pendiente"}</strong>
      <div class="badge-line ${idValidity === true ? "badge-success" : idValidity === false ? "badge-danger" : ""}">
        ${idValidity === true ? "Cedula/RUC compatible" : idValidity === false ? "Revisar numero" : "Sin validacion suficiente"}
      </div>
    </div>
  `;
}

function formatDateTime(isoString) {
  try {
    return new Intl.DateTimeFormat("es-EC", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(isoString));
  } catch (error) {
    return isoString;
  }
}

function buildComplianceMail() {
  const subject = `BANRIO | Expediente listo para revision de cumplimiento - ${state.user.fullName || state.quote.fullName || "Cliente demo"}`;
  const body = [
    "Estimado equipo de Cumplimiento BANRIO,",
    "",
    "Se remite expediente demo para revision de apertura de cuenta y validacion previa a la negociacion de nota de credito.",
    "",
    `Cliente: ${state.user.fullName || state.quote.fullName || "-"}`,
    `Correo: ${state.user.email || state.quote.email || "-"}`,
    `Telefono: ${state.user.phone || state.quote.phone || "-"}`,
    `Tipo de cliente: ${clientLabels[state.expediente.clientType] || "-"}`,
    `Tipo de nota: ${noteLabels[state.quote.noteType] || "-"}`,
    `Monto nominal: ${currency(state.quote.amount)}`,
    `Oferta estimada: ${currency(state.quote.receive)}`,
    `Numero principal registrado: ${state.expediente.mainIdNumber || "-"}`,
    `Destino del dinero: ${state.documents.purposes.join(", ")}${state.documents.otherPurpose ? ` / ${state.documents.otherPurpose}` : ""}`,
    `Archivos registrados en checklist: ${Object.values(state.documents.files).reduce((sum, files) => sum + files.length, 0)}`,
    "",
    "El expediente fue preparado desde el prototipo front y queda listo para validacion interna.",
    "",
    "BANRIO Suite Demo"
  ].join("\n");

  return {
    subject,
    body,
    href: `mailto:cumplimiento@banrio.com.ec?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  };
}

function submitToCompliance() {
  if (!state.user.loggedIn || !state.user.contractAccepted || !state.quote.accepted) {
    pushActivity("Antes de enviar a cumplimiento debes completar cotizacion, cuenta y contrato.");
    return;
  }

  if (!state.documents.purposes.length) {
    pushActivity("Debes indicar al menos un destino del dinero antes de enviar.");
    return;
  }

  const caseCode = state.submission.caseCode || `NC-${String(Date.now()).slice(-8)}`;
  state.submission.caseCode = caseCode;
  state.submission.status = "En revision de cumplimiento";

  const mail = buildComplianceMail();
  state.submission.complianceMailSubject = mail.subject;
  state.submission.complianceMailBody = mail.body;
  document.querySelector("#compliance-email-subject").textContent = mail.subject;
  document.querySelector("#compliance-email-body").value = mail.body;
  document.querySelector("#compliance-email-link").href = mail.href;

  const cases = loadJson(STORAGE.cases, []);
  const record = {
    id: caseCode,
    client: state.user.fullName || state.quote.fullName,
    email: state.user.email || state.quote.email,
    phone: state.user.phone || state.quote.phone,
    clientType: state.expediente.clientType,
    noteType: state.quote.noteType,
    amount: state.quote.amount,
    offer: state.quote.receive,
    status: "En revision de cumplimiento",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    contractAccepted: state.user.contractAccepted,
    purpose: [...state.documents.purposes, state.documents.otherPurpose].filter(Boolean).join(", "),
    documentsCount: Object.values(state.documents.files).reduce((sum, files) => sum + files.length, 0),
    mainIdNumber: state.expediente.mainIdNumber,
    openingNote: state.expediente.openingNote,
    kycFields: Object.values(currentKycBucket()).filter(Boolean).length,
    crsFields: Object.values(currentCrsBucket()).filter(Boolean).length,
    complianceChecklist: {
      contrato: state.user.contractAccepted,
      kyc: Object.values(currentKycBucket()).filter(Boolean).length > 10,
      crs: Object.values(currentCrsBucket()).filter(Boolean).length > 8,
      documentos: Object.values(state.documents.files).reduce((sum, files) => sum + files.length, 0) > 0,
      destino: state.documents.purposes.length > 0,
      identificacion: validateIdFlexible(state.expediente.mainIdNumber) === true
    }
  };

  const existingIndex = cases.findIndex((item) => item.id === caseCode);
  if (existingIndex >= 0) {
    cases[existingIndex] = record;
  } else {
    cases.unshift(record);
  }
  saveJson(STORAGE.cases, cases.slice(0, 120));
  logMail("cumplimiento@banrio.com.ec", mail.subject, mail.body, "cumplimiento");

  pushActivity(`El expediente ${caseCode} fue enviado a cumplimiento.`);
  persistState();
  updateGlobalChips();
}

function bindReviewActions() {
  document.querySelector("#submit-to-compliance-button").addEventListener("click", submitToCompliance);
}

function bindProfile() {
  document.querySelector("#client-type-select").value = state.expediente.clientType;
  document.querySelector("#main-id-number").value = state.expediente.mainIdNumber || "";
  document.querySelector("#opening-note").value = state.expediente.openingNote || "";

  document.querySelector("#client-type-select").addEventListener("change", (event) => {
    state.expediente.clientType = event.target.value;
    persistState();
    updateGlobalChips();
    renderDynamicForms();
    renderDocumentChecklist();
    updateReview();
    pushActivity(`Ruta del expediente cambiada a ${clientLabels[state.expediente.clientType]}.`);
  });

  document.querySelector("#main-id-number").addEventListener("input", (event) => {
    state.expediente.mainIdNumber = event.target.value.trim();
    persistState();
    updateReview();
  });

  document.querySelector("#opening-note").addEventListener("input", (event) => {
    state.expediente.openingNote = event.target.value;
    persistState();
  });

  document.querySelector("#sri-statement-input").addEventListener("change", (event) => {
    state.expediente.sriStatementFiles = [...event.target.files].map((file) => file.name);
    state.documents.files["sri-statement-initial"] = state.expediente.sriStatementFiles;
    persistState();
    renderDocumentChecklist();
    updateReview();
    pushActivity("Se registraron soportes iniciales del estado de cuenta SRI.");
  });
}

function bindPersistenceButtons() {
  document.querySelector("#save-draft-button").addEventListener("click", () => {
    persistState();
    renderAuthSummary();
    pushActivity("Borrador guardado localmente en el navegador.");
  });

  document.querySelector("#resume-draft-button").addEventListener("click", () => {
    window.location.reload();
  });
}

function bindNavigationButtons() {
  document.querySelector("#prev-stage-button").addEventListener("click", () => {
    if (currentStageIndex > 0) {
      setStage(currentStageIndex - 1);
    }
  });

  document.querySelector("#next-stage-button").addEventListener("click", () => {
    if (currentStageIndex < stepDefinitions.length - 1) {
      goToStage(currentStageIndex + 1);
    }
  });
}

function validateCedula(cedula) {
  if (!/^\d{10}$/.test(cedula)) return false;
  const province = Number(cedula.slice(0, 2));
  const thirdDigit = Number(cedula[2]);
  if (province < 1 || province > 24 || thirdDigit > 5) return false;

  let sum = 0;
  for (let index = 0; index < 9; index += 1) {
    let value = Number(cedula[index]);
    if (index % 2 === 0) {
      value *= 2;
      if (value > 9) value -= 9;
    }
    sum += value;
  }
  const verifier = (10 - (sum % 10)) % 10;
  return verifier === Number(cedula[9]);
}

function validateIdFlexible(value) {
  const clean = String(value || "").trim();
  if (!clean) return null;
  if (/^\d{10}$/.test(clean)) return validateCedula(clean);
  if (/^\d{13}$/.test(clean) && clean.endsWith("001")) {
    const thirdDigit = Number(clean[2]);
    if (thirdDigit < 6) {
      return validateCedula(clean.slice(0, 10));
    }
    return null;
  }
  return null;
}

function applyFieldValidations() {
  document.querySelectorAll(".validate-ec-id").forEach((field) => {
    const render = () => {
      const status = document.querySelector(`[data-status-for="${field.id}"]`);
      const result = validateIdFlexible(field.value);
      if (!status) return;
      if (result === true) {
        status.textContent = "Cedula ecuatoriana valida.";
        status.className = "field-status valid";
      } else if (result === false) {
        status.textContent = "Numero invalido. Revisa la cedula o RUC natural.";
        status.className = "field-status invalid";
      } else {
        status.textContent = "";
        status.className = "field-status";
      }
    };
    field.addEventListener("input", render);
    field.addEventListener("blur", render);
    render();
  });

  document.querySelectorAll(".validate-ec-id").forEach((field) => {
    if (!field.classList.contains("validate-ec-id")) {
      field.classList.add("validate-ec-id");
    }
  });
}

function hydrateQuoteAndAuth() {
  document.querySelector("#quote-full-name").value = state.quote.fullName || "";
  document.querySelector("#quote-email").value = state.quote.email || "";
  document.querySelector("#quote-phone").value = state.quote.phone || "";
  document.querySelector("#quote-note-type").value = state.quote.noteType || "iva";
  document.querySelector("#quote-amount").value = state.quote.amount || "";
  document.querySelector("#quote-privacy").value = state.quote.privacy || "si";

  if (state.quote.amount > 0) {
    document.querySelector("#quote-result-amount").textContent = currency(state.quote.amount);
    document.querySelector("#quote-result-rate").textContent = percent(state.quote.rate);
    document.querySelector("#quote-result-receive").textContent = currency(state.quote.receive);
    document.querySelector("#accept-quote-button").disabled = false;
    document.querySelector("#decline-quote-button").disabled = false;
    renderQuoteEmailPreview();
  }

  const session = loadJson(STORAGE.session, null);
  if (session) {
    const account = getAccounts().find((item) => item.email === session.email);
    if (account) {
      state.user = {
        id: account.id,
        fullName: account.fullName,
        email: account.email,
        phone: account.phone,
        loggedIn: true,
        contractAccepted: Boolean(account.contractAccepted),
        preferredChannel: account.preferredChannel || "web"
      };
    }
  }

  if (state.user.email) {
    document.querySelector("#register-email").value = state.user.email;
    document.querySelector("#login-email").value = state.user.email;
  }
  if (state.user.fullName) {
    document.querySelector("#register-name").value = state.user.fullName;
  }
  if (state.user.phone) {
    document.querySelector("#register-phone").value = state.user.phone;
  }

  document.querySelector("#request-status-chip").textContent = state.submission.status;
  renderAuthSummary();
}

function bindPrimaryFields() {
  document.querySelector("#main-id-number").classList.add("validate-ec-id");
  applyFieldValidations();
}

function init() {
  buildStepRail();
  bindQuote();
  bindAuth();
  bindContract();
  bindProfile();
  bindPersistenceButtons();
  bindNavigationButtons();
  bindReviewActions();
  hydrateQuoteAndAuth();
  renderDynamicForms();
  renderPurposeChoices();
  renderDocumentChecklist();
  renderActivity();
  updateGlobalChips();
  updateReview();
  bindPrimaryFields();
  document.querySelector("#compliance-email-link").href = "#";
  document.querySelector("#quote-email-link").href = "#";

  if (state.quote.accepted && state.user.loggedIn && state.user.contractAccepted) {
    setStage(3);
  } else if (state.quote.accepted && state.user.loggedIn) {
    setStage(2);
  } else if (state.quote.accepted) {
    setStage(1);
  } else {
    setStage(0);
  }
}

init();
