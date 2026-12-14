<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p La transformación digital ha generado nuevas oportunidades para que los negocios comuniquen su propuesta de valor, interactúen con sus públicos y desarrollen actividades comerciales. Este contexto requiere crear y gestionar contenidos digitales pertinentes, adaptados a cada medio y organizados mediante criterios de arquitectura de la información que faciliten su consulta y navegación.
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          .box___style_1(data-aos="fade-right").mb-3
            p.mb-0 Las actividades digitales también exigen conocer las disposiciones relacionadas con la propiedad intelectual, los derechos de autor, la protección de datos personales y la comunicación comercial. En el comercio electrónico, estas condiciones son fundamentales para proporcionar información clara sobre productos y servicios, así como para garantizar el manejo responsable de la información.
          p.mb-0 Por otra parte, la analítica digital permite recopilar e interpretar datos de diferentes canales. Las métricas y los indicadores clave de rendimiento (KPI) facilitan la evaluación de resultados, el seguimiento de objetivos y la identificación de desviaciones. Su análisis contribuye a fundamentar decisiones, establecer acciones de optimización y promover la mejora continua de las estrategias digitales.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img1.png', alt='' style="max-width: 500px").m-auto
      
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
