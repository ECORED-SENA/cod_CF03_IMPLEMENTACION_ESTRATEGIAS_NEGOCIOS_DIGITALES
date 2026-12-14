<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 2
        h1 Arquitectura y organización de la información digital	
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t2/img1.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 La arquitectura y organización de la información digital comprende los principios y procedimientos utilizados para estructurar contenidos en sitios web, aplicaciones y plataformas digitales. Su finalidad es facilitar la localización, comprensión y consulta de la información mediante categorías, jerarquías y mecanismos de navegación coherentes, considerando las características del medio y las necesidades de los usuarios.
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Principios de arquitectura de información
      p.mb-5 La arquitectura de información organiza, estructura, etiqueta y relaciona los contenidos digitales para facilitar su distribución y localización (Tankala, 2023). Su aplicación considera las características del medio y se fundamenta en los siguientes principios:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t2/img2.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img3.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Claridad
                    p.mb-0.text-center Facilita localizar los contenidos y comprender su organización.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Consistencia
                    p.mb-0.text-center Mantiene criterios uniformes en categorías, etiquetas, menús y navegación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Jerarquía
                    p.mb-0.text-center Organiza los contenidos según su importancia y relación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Simplicidad
                    p.mb-0.text-center Evita estructuras complejas que dificulten la consulta.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Accesibilidad
                    p.mb-0.text-center Facilita la consulta y el uso de la información en diferentes dispositivos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Escalabilidad
                    p.mb-0.text-center Permite incorporar contenidos sin afectar la estructura existente.
      p.mb-5 La arquitectura de información puede adoptar diferentes modelos de organización, según la naturaleza y cantidad de contenidos:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Estructura jerárquica")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img9.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Estructura jerárquica
              p.mb-0 Organiza la información desde categorías generales hacia contenidos específicos, estableciendo niveles de importancia y relación. Resulta pertinente para sitios web que contienen numerosas categorías y requieren una clasificación ordenada.
        .py-3.py-md-4(titulo="Estructura secuencial")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img10.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Estructura secuencial
              p.mb-0 Establece un recorrido determinado entre diferentes contenidos, siguiendo un orden previamente definido. Es adecuada para organizar procesos compuestos por etapas que deben desarrollarse de manera progresiva.
        .py-3.py-md-4(titulo="Estructura matricial")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Estructura matricial
              p.mb-0 Permite acceder a un mismo contenido mediante diferentes criterios o categorías. Facilita establecer diversas relaciones entre los recursos disponibles, según las características y necesidades de organización de la información.
      p.mb-0 La selección del modelo debe mantener coherencia entre el contenido, la estructura y la navegación. Esta relación facilita localizar información, interpretar categorías y realizar acciones dentro del entorno digital.
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Estructura, clasificación y jerarquía de contenidos
      p.mb-5 La estructura de contenidos organiza la información mediante categorías y niveles jerárquicos que facilitan su localización y consulta. Esta organización permite avanzar desde contenidos generales hasta otros más específicos:
      .box___color-text-imgleft.color___6(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t2/img12.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            h5 Ejemplo aplicado
            p Una plataforma comercial puede estructurar su información mediante la siguiente secuencia:
            .call-to-action__text.mb-3
              h5.mb-0 Productos → Tecnología → Computadores → Computadores portátiles
            p.mb-0 Esta organización permite acceder progresivamente a información más específica. Sin embargo, una estructura demasiado profunda aumenta los pasos de navegación, mientras que una excesivamente amplia dificulta la identificación de categorías.
      p.mb-5 La clasificación de contenidos puede realizarse mediante diferentes criterios, de acuerdo con la información disponible:
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___3.fit___box_1(data-aos="fade-right")
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Temático:] agrupa información según el tema. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Tipológico:] organiza según el tipo de contenido. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Funcional:] clasifica según la función que cumple. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Por audiencia:] organiza información según el grupo al que está dirigida. 
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Por proceso:] estructura contenidos según las etapas de una actividad. 
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img13.png', alt='' style="max-width: 500px").m-auto
      p.mb-0 La clasificación debe utilizar categorías claras y coherentes que eviten ambigüedades y faciliten la consulta de información.
      Separador
      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.3 Navegación, accesibilidad y organización según el medio
      p.mb-5 La navegación permite desplazarse entre los contenidos y las secciones de un entorno digital mediante menús, enlaces, botones, buscadores, categorías, filtros y otros elementos interactivos. Para facilitar la orientación del usuario, debe permitir identificar:
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t2/img14.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1.color___4.fit___box_2(data-aos="fade-left")
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Dónde se encuentra el usuario dentro de la estructura.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Qué opciones están disponibles.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Cómo acceder a otros contenidos relacionados.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Cómo regresar a una sección anterior.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Cómo localizar directamente información específica.
      p Los #[b menús de navegación] organizan las categorías principales del entorno digital, mientras que los #[b enlaces internos] conectan contenidos relacionados. Por su parte, los #[b buscadores y filtros] facilitan la localización de información cuando existe una cantidad elevada de contenidos.
      p.mb-5 Las rutas de navegación permiten identificar la ubicación de un contenido dentro de una estructura jerárquica:
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            h5 Ejemplo aplicado
            p Una tienda virtual puede presentar la siguiente ruta:
            .call-to-action__text.color___5.mb-3
              h5.mb-0 Inicio → Productos → Tecnología → Computadores
            p.mb-0 Esta secuencia permite reconocer la ubicación actual y regresar a categorías anteriores.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t2/img15.png', alt='' style="width: 500px").m-auto
      p.mb-5 La organización de la información varía según las características y funcionalidades del medio digital:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 1.
                span Organización de la información según el medio digital
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Medio
                      th.texto-left Organización predominante
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Sitio web
                      td.texto-left Menús, categorías, páginas y enlaces internos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tienda virtual
                      td.texto-left Categorías, productos, filtros y fichas de producto.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Red social
                      td.texto-left Publicaciones, perfiles, formatos multimedia y secciones.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Correo electrónico
                      td.texto-left Asunto, contenido, enlaces y llamados a la acción.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Aplicación móvil
                      td.texto-left Pantallas, menús, funciones y recorridos de interacción.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Plataforma digital
                      td.texto-left Módulos, categorías, herramientas y contenidos.
      p.mb-0 Una misma información puede requerir distintas estructuras según el medio. Por ello, la relación entre información, estructura y navegación debe garantizar contenidos comprensibles, localizables y funcionales.

</template>

<script>
export default {
  name: 'Tema2',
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
