// Datos de contacto: reemplazar por los reales del estudio.
export const sitio = {
  nombre: 'ADV Estudio Integral',
  lema: 'Soluciones contables, impositivas y laborales',
  descripcion:
    'Estudio contable integral: certificación de ingresos, balances, liquidación de sueldos, monotributo, responsables inscriptos, sociedades y consultoría para empresas.',
  telefono: '+54 9 11 0000-0000',
  whatsapp: '5491100000000',
  email: 'contacto@advestudiointegral.com.ar',
  direccion: 'Buenos Aires, Argentina',
  horario: 'Lunes a viernes de 9 a 18 h',
};

export const whatsappUrl = (mensaje = 'Hola, quisiera hacer una consulta.') =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
