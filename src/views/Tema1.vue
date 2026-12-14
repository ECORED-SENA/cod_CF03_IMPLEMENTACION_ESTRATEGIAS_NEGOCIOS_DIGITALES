<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 1
        h1 Creación y gestión de contenidos digitales	
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p La creación y gestión de contenidos digitales comprende las actividades de planificación, producción, organización, publicación, actualización y control de información destinada a medios y plataformas digitales. Estos procesos permiten comunicar propuestas de valor, facilitar interacciones y mantener recursos pertinentes, coherentes y funcionales, considerando las características de la audiencia y las condiciones técnicas de cada entorno.
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Concepto, características y tipos de contenido digital	
      p.mb-5 El contenido digital es información creada, transformada o presentada mediante tecnologías digitales para su almacenamiento, distribución y consulta (Patel, 2024). Puede adoptar formatos textuales, visuales, sonoros o interactivos, según el propósito comunicativo, la audiencia y el medio utilizado. Sus características determinan las posibilidades de uso, interacción, adaptación y gestión:
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Digitalización
                  p.mb-0 La información se presenta en formatos que permiten su almacenamiento, procesamiento y distribución mediante sistemas y dispositivos digitales.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img2.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Multimedialidad
                  p.mb-0 Permite integrar texto, imágenes, audio, video, gráficos y otros recursos para comunicar información mediante diferentes formatos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Interactividad
                  p.mb-0 Algunos contenidos permiten realizar acciones como seleccionar opciones, completar formularios, reproducir elementos o navegar entre distintas secciones.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img4.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Accesibilidad
                  p.mb-0 Se relaciona con la posibilidad de que personas con diferentes capacidades y condiciones de interacción puedan acceder a los contenidos digitales y utilizarlos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img5.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Actualización
                  p.mb-0 Los contenidos pueden modificarse para incorporar información nueva, corregir errores, adaptarse a cambios o mantener su vigencia.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img6.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Reutilización
                  p.mb-0 Determinados recursos pueden adaptarse a diferentes formatos, plataformas o medios, sin necesidad de producir nuevamente todo su contenido.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img7.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Trazabilidad
                  p.mb-0 Los sistemas digitales pueden facilitar el seguimiento de versiones, modificaciones, publicaciones y otros eventos relacionados con la gestión del contenido.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img8.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 Los principales tipos de contenido digital se diferencian por sus características comunicativas y las aplicaciones que permiten desarrollar:
      .bg___slider.mb-0
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Texto
                  p.mb-0 Presenta información mediante lenguaje escrito y permite desarrollar contenidos descriptivos, explicativos o informativos. Se utiliza en artículos, descripciones de productos, publicaciones y documentos digitales.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img9.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Imagen
                  p.mb-0 Comunica información mediante elementos visuales, como fotografías, ilustraciones y piezas gráficas. Puede utilizarse para representar productos, complementar explicaciones o transmitir mensajes mediante composiciones visuales.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img10.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Infografía
                  p.mb-0 Combina información, datos y elementos visuales para organizar y sintetizar contenidos. Facilita la explicación de conceptos y la presentación estructurada de datos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img11.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Video
                  p.mb-0 Integra imagen, sonido y movimiento para desarrollar explicaciones, demostraciones y comunicaciones audiovisuales. Permite presentar información mediante una secuencia de elementos visuales y sonoros.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img12.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Audio
                  p.mb-0 Utiliza información sonora para comunicar contenidos mediante narraciones, mensajes o pódcast. Puede emplearse de manera independiente o como complemento de otros recursos digitales.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img13.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Contenido interactivo
                  p.mb-0 Permite la participación del usuario mediante acciones que generan respuestas dentro del recurso. Se utiliza en formularios, recursos educativos y experiencias digitales interactivas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img14.png', alt='' style="max-width: 500px").m-auto
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Planificación y producción de contenidos
      p.mb-5 La planificación y producción de contenidos digitales permite organizar las actividades necesarias para transformar información en recursos destinados a su publicación. Este proceso facilita la definición de propósitos, audiencias, formatos, recursos y responsabilidades, así como la revisión de los contenidos y la verificación de su calidad, mediante los siguientes elementos:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img15.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Tema
                    p.mb-0.text-center Asunto principal que se desarrollará en el contenido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Propósito
                    p.mb-0.text-center Finalidad que orienta la creación del contenido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img18.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Audiencia
                    p.mb-0.text-center Grupo de personas al que se dirige la información.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img19.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Formato
                    p.mb-0.text-center Tipo de recurso mediante el cual se presentará el contenido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img20.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Canal o medio
                    p.mb-0.text-center Espacio digital destinado a la publicación del contenido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img21.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Recursos
                    p.mb-0.text-center Herramientas, materiales e información necesarios para producir el contenido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img22.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Responsable
                    p.mb-0.text-center Persona o equipo encargado de desarrollar las actividades.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img23.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Fecha
                    p.mb-0.text-center Momento previsto para la producción, revisión o publicación.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 Estos elementos pueden organizarse mediante calendarios editoriales, matrices de contenidos, listas de producción o herramientas digitales que faciliten planificar las actividades y controlar su estado.
          p.mb-0 Una vez definidos los elementos de planificación, la producción transforma la información en recursos digitales mediante las siguientes etapas:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img24.png', alt='' style="max-width: 500px").m-auto
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Planificación
                    p.mb-0 Se establecen el tema, el propósito, la audiencia, el formato, los recursos, las responsabilidades y las fechas previstas para orientar el desarrollo del contenido.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img25.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img26.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Preparación de recursos
                    p.mb-0 Se recopilan y organizan los materiales, las herramientas y los archivos necesarios para elaborar el contenido, de acuerdo con las características del formato seleccionado.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Producción
                    p.mb-0 Se elabora el recurso mediante actividades como redacción, diseño gráfico, grabación, edición, composición audiovisual o incorporación de elementos multimedia, según corresponda.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img27.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img28.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Revisión
                    p.mb-0 Se verifican la exactitud de la información, la ortografía, la redacción, la calidad técnica, la legibilidad, el funcionamiento de enlaces, la correspondencia entre formato y medio, la consistencia visual y estructural, y el cumplimiento de las condiciones de publicación.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Ajuste
                    p.mb-0 Se realizan las correcciones identificadas durante la revisión para garantizar que el contenido cumpla las condiciones establecidas antes de su publicación.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img29.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img30.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Publicación
                    p.mb-0 Se prepara y dispone el contenido en el medio digital correspondiente, una vez verificadas las condiciones establecidas para su presentación y utilización.
      p.mb-5 La organización de archivos también facilita la producción y el control de las versiones utilizadas durante el proceso:
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img31.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo aplicado
          br
          br
          p Un conjunto de contenidos audiovisuales puede organizarse mediante carpetas destinadas a recursos originales, archivos de trabajo, versiones revisadas y archivos finales. La utilización de nombres descriptivos y criterios uniformes facilita la localización de materiales, la identificación de versiones y su administración posterior.
      p.mb-0 La calidad del contenido digital depende de su claridad, coherencia, precisión, legibilidad, pertinencia y calidad técnica. Su formato debe adecuarse al propósito comunicativo y al medio, evitando información desactualizada o dificultades de consulta.
      Separador
      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.3 Gestión, actualización y control de contenidos
      p.mb-5 La gestión de contenidos digitales permite mantener los recursos organizados, actualizados y disponibles durante su ciclo de vida, incluso después de su publicación. Incluye el control de versiones, la actualización y la conservación de su calidad, consistencia y funcionalidad. Para ello, se consideran los siguientes estados y acciones:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img32.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img33.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text En preparación
                    p.mb-0.text-center Contenido en elaboración, pendiente de revisión.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img34.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text En revisión
                    p.mb-0.text-center Contenido pendiente de validación o ajustes.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img35.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Aprobado
                    p.mb-0.text-center Contenido que cumple los requisitos y está listo para publicarse.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img36.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Publicado
                    p.mb-0.text-center Contenido disponible para consulta en el medio digital.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img37.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Actualización requerida
                    p.mb-0.text-center Contenido que necesita ajustes para mantener su vigencia o corregir errores.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img38.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Retirado
                    p.mb-0.text-center Contenido que ya no está disponible en el medio digital.
      p.mb-5 La gestión también requiere establecer mecanismos de seguimiento que permitan conservar la vigencia y el control de los recursos digitales:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img39.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Control de versiones").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Permite identificar las modificaciones realizadas y diferenciar los archivos actuales de los anteriores. Por ejemplo, la secuencia Contenido_v1 → Contenido_v2 → Contenido_v3 representa versiones sucesivas de un mismo recurso y facilita identificar la versión más reciente, conservar las anteriores y evitar el uso de archivos incorrectos.
            .row(titulo="Criterios de actualización").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La actualización puede responder a cambios en la información, los servicios, las condiciones legales, los formatos, los requisitos técnicos o el medio de publicación. También puede originarse por errores detectados, pérdida de vigencia o necesidades de mejorar la claridad y presentación del contenido.
            .row(titulo="Criterios de gestión eficiente").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Una gestión adecuada considera la organización de archivos, el control de versiones, la actualización periódica, la calidad del contenido y su funcionamiento técnico. Asimismo, requiere consistencia entre recursos, trazabilidad de las modificaciones y disponibilidad de la información cuando corresponda, evitando contenidos obsoletos y versiones sin control.
      p.mb-0 La gestión de contenidos sigue un ciclo de creación, revisión, publicación, actualización, control y retiro, que permite mantener los recursos organizados, pertinentes y funcionales.

</template>

<script>
export default {
  name: 'Tema1',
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
