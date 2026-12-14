<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 3
        h1 Marco normativo de los entornos digitales	
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p El desarrollo de actividades en entornos digitales requiere considerar disposiciones legales relacionadas con el uso de información, contenidos, comunicaciones y datos personales. Estas normas establecen derechos, obligaciones y responsabilidades para quienes producen, administran, publican o utilizan recursos digitales. Su cumplimiento debe incorporarse desde la planificación para prevenir riesgos y proteger los derechos de las personas.
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Fundamentos legales en internet
      p.mb-5 Las actividades en plataformas digitales están sujetas a disposiciones legales sobre comunicaciones, transacciones y tratamiento de información. Su cumplimiento exige reconocer las responsabilidades y respetar los derechos de las personas, considerando los siguientes aspectos:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t3/img2.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img3.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Identificación de responsabilidades
                    p.mb-0.text-center Determinar quién produce, administra o publica la información utilizada en los diferentes medios digitales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Uso legítimo de recursos
                    p.mb-0.text-center Verificar que los materiales empleados puedan utilizarse de acuerdo con las autorizaciones y condiciones correspondientes.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Transparencia
                    p.mb-0.text-center Proporcionar información clara cuando las actividades digitales involucren comunicaciones comerciales u operaciones con usuarios.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Protección de información
                    p.mb-0.text-center Establecer medidas apropiadas para garantizar el manejo responsable y la protección de los datos personales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Respeto de derechos
                    p.mb-0.text-center Evitar prácticas que vulneren los derechos de autor, la propiedad industrial, la privacidad u otros derechos reconocidos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Conservación de evidencias
                    p.mb-0.text-center Mantener registros de autorizaciones, modificaciones o actuaciones que permitan respaldar las actividades realizadas cuando sea necesario.
      p.mb-5 La aplicación de estos principios depende de las características de cada actividad y requiere procedimientos de revisión:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img9.png", alt="" style="width: 200px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Condiciones según la actividad digital").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La publicación de imágenes, el envío de comunicaciones comerciales, la recopilación de datos mediante formularios y las operaciones de comercio electrónico pueden implicar obligaciones diferentes. Por ello, es necesario identificar la información utilizada, los derechos involucrados, su finalidad y las condiciones de publicación o distribución.
            .row(titulo="Procedimientos de cumplimiento normativo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La revisión de contenidos y actividades debe realizarse antes de su publicación. Para ello, pueden establecerse listas de verificación, responsables de aprobación y registros de cambios que permitan comprobar el cumplimiento de las condiciones aplicables.
      Separador
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.2 Propiedad intelectual y derechos de autor
      p.mb-5 La propiedad intelectual protege los derechos sobre creaciones como textos, fotografías, ilustraciones, videos, audios, diseños y programas informáticos. En los entornos digitales, es fundamental conocer las condiciones legales de uso y respetar los derechos de sus titulares. Para ello, se deben diferenciar los siguientes conceptos:
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Autor
                  p.mb-0 Persona que realiza una creación intelectual y a quien corresponden los derechos reconocidos por la legislación aplicable.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img10.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Obra
                  p.mb-0 Creación intelectual protegida por las normas de derecho de autor, de acuerdo con las condiciones legales correspondientes.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img11.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Licencia
                  p.mb-0 Autorización que establece las condiciones bajo las cuales puede utilizarse, reproducirse o distribuirse una creación intelectual.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img12.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Propiedad industrial
                  p.mb-0 Comprende figuras como marcas, nombres comerciales, diseños industriales y otros elementos protegidos conforme a la legislación aplicable.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img13.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Dominio público
                  p.mb-0 Situación jurídica que permite utilizar una obra sin las restricciones patrimoniales del derecho de autor, respetando las condiciones legales correspondientes.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img14.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 El uso responsable de recursos digitales requiere verificar su procedencia y las condiciones que permiten incorporarlos en diferentes contenidos:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img15.png", alt="" style="width: 200px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Verificación de las condiciones de uso").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La disponibilidad de un recurso en internet no significa que pueda utilizarse libremente. Antes de incorporarlo, deben verificarse las autorizaciones, licencias o condiciones legales aplicables (Congreso de Colombia, 1982). También es necesario evitar su reproducción, modificación o distribución cuando no estén permitidas y realizar la atribución correspondiente cuando se requiera.
            .row(titulo="Registro y control de recursos").ajuste-cajaAcordion.ajuste-vineta
              p La gestión de contenidos puede incluir una matriz para documentar la procedencia y las condiciones de uso de los materiales mediante la siguiente secuencia:
              .row.justify-content-center.mb-3
                .col-xl-10
                  .call-to-action__text.color___5
                    h5.mb-0 Recurso → Autor o fuente → Condición de uso → Evidencia de autorización → Uso previsto
              p.mb-3 Este registro facilita comprobar posteriormente las condiciones bajo las cuales se incorporó cada recurso.
      p.mb-0 El uso de marcas, logotipos, nombres comerciales y otros elementos distintivos de terceros también requiere verificar las condiciones correspondientes, especialmente cuando se utilizan con fines comerciales.
      Separador
      #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.3 Protección de datos y comunicación comercial	
      p.mb-5 La protección de datos personales requiere gestionar responsablemente la información recopilada mediante formularios, registros, campañas y procesos de compra (Congreso de Colombia, 2012). Su tratamiento debe responder a una finalidad definida y cumplir las condiciones legales aplicables, considerando los siguientes aspectos:
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t3/img16.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1.color___4.fit___box_3(data-aos="fade-left")
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Identificar qué datos son necesarios. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Definir la finalidad para la cual serán utilizados. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Informar las condiciones aplicables al tratamiento. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Aplicar medidas de seguridad apropiadas. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Restringir el acceso a la información según las necesidades. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Evitar utilizar los datos para finalidades diferentes sin la correspondiente base legal. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Mantener procedimientos para atender las solicitudes de los titulares cuando corresponda. 
      p.mb-5 La comunicación comercial también requiere condiciones que garanticen la transparencia y el cumplimiento normativo:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img17.png", alt="" style="width: 200px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Transparencia en la comunicación comercial").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los mensajes comerciales deben evitar prácticas engañosas y presentar información clara sobre su naturaleza. En campañas de correo electrónico, formularios promocionales, publicidad digital y comercio electrónico, deben revisarse la identificación del emisor, el propósito de la comunicación, el tratamiento de los datos y las condiciones ofrecidas.
            .row(titulo="Revisión de las condiciones normativas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El cumplimiento normativo debe considerarse desde la preparación de las actividades digitales. Para ello, es necesario identificar la información utilizada, los derechos involucrados y las condiciones aplicables, así como establecer las medidas de cumplimiento correspondientes antes de desarrollar o publicar la actividad.
      p.mb-5 La revisión normativa básica puede organizarse mediante la siguiente secuencia:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Actividad digital
                    p.mb-0 Identificar la actividad que se desarrollará mediante los canales o plataformas digitales.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img18.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img19.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Información utilizada
                    p.mb-0 Reconocer los datos y recursos necesarios para realizar la actividad.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Derechos involucrados
                    p.mb-0 Determinar los derechos relacionados con la información y su utilización.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img20.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img21.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Condiciones aplicables
                    p.mb-0 Identificar las disposiciones y condiciones que deben cumplirse según la actividad.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Medidas de cumplimiento
                    p.mb-0 Establecer las acciones necesarias para desarrollar la actividad de manera responsable y conforme a las condiciones identificadas.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img22.png', alt='' style="width: 300px").m-auto
      p.mb-0 La aplicación de estos criterios permite integrar la protección de datos y la comunicación comercial en la gestión responsable de los entornos digitales.
      
</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
