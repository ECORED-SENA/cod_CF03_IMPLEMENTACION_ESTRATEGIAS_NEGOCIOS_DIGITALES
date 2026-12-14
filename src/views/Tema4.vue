<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 4
        h1 Comercio electrónico y uso responsable de la información	
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p El comercio electrónico comprende las actividades comerciales realizadas mediante medios digitales para ofrecer, promocionar, adquirir o vender productos y servicios. Su desarrollo integra plataformas tecnológicas, sistemas de pago y canales de atención que requieren información clara y organizada. Asimismo, exige prácticas responsables para proteger los datos y recursos utilizados durante las operaciones comerciales.
      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.1 Fundamentos y condiciones del comercio electrónico
      p.mb-5 El comercio electrónico permite realizar operaciones digitales, desde la oferta hasta la entrega de productos o la prestación de servicios. Requiere información clara sobre características, precios, disponibilidad y condiciones comerciales, así como mecanismos para gestionar pedidos, pagos y datos de clientes (Congreso de Colombia, 1999, 2011). Este proceso comprende las siguientes etapas:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Oferta
                    p.mb-0 Se presentan los productos o servicios disponibles, incluyendo sus características y condiciones comerciales, para proporcionar información que facilite las decisiones del cliente.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img2.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img3.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Consulta
                    p.mb-0 El cliente accede a la información disponible para conocer las características, los precios, la disponibilidad y las condiciones de los productos o servicios.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Selección
                    p.mb-0 El cliente elige el producto o servicio de acuerdo con sus necesidades y las alternativas ofrecidas mediante la plataforma digital.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img4.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img5.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Compra
                    p.mb-0 Se registra la solicitud de adquisición del producto o servicio seleccionado, conforme a las condiciones comerciales establecidas.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Pago
                    p.mb-0 Se realiza la operación económica mediante los mecanismos de pago disponibles, de acuerdo con las condiciones informadas durante el proceso de compra.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img6.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img7.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Confirmación
                    p.mb-0 Se comunica la información correspondiente a la operación realizada, permitiendo al cliente conocer el estado de su solicitud o compra.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Entrega o prestación
                    p.mb-0 Se realiza la entrega del producto o la prestación del servicio, conforme a las condiciones establecidas durante la operación comercial.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img8.png', alt='' style="width: 300px").m-auto
      p.mb-5 Para desarrollar estas operaciones, es necesario considerar las siguientes condiciones de información y gestión:
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Información de productos y servicios
                  p.mb-0 La información comercial debe incluir la descripción del producto o servicio, sus características, el precio, los costos asociados y la disponibilidad. Estos elementos permiten comprender la oferta y deben corresponder con las condiciones reales de la operación.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img9.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Condiciones de la operación
                  p.mb-0 Es necesario informar las condiciones de pago y entrega, los datos de contacto y demás condiciones aplicables. La información debe ser clara y consistente en los diferentes medios digitales para evitar confusiones durante el proceso comercial.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img10.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Gestión de operaciones digitales
                  p.mb-0 Las plataformas de comercio electrónico requieren mecanismos para administrar productos, pedidos, clientes, pagos y otros datos relacionados con las operaciones. Su organización facilita la consulta de información y contribuye a reducir errores durante el proceso.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img11.png', alt='' style="max-width: 500px").m-auto
      p.mb-0 Las operaciones comerciales varían según el producto, servicio, plataforma y medio de pago, pero deben mantener coherencia entre la información ofrecida y las condiciones reales.
      Separador
      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.2 Comunicación y operaciones comerciales digitales
      p.mb-5 La comunicación comercial digital permite informar, promocionar y facilitar interacciones sobre productos y servicios mediante diferentes canales digitales. Los mensajes deben ser claros, coherentes con las condiciones reales de la oferta y orientar las acciones de los usuarios, considerando los siguientes elementos:
      .bg___color_3
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Oferta
                    p.mb-0 Identifica el producto o servicio que se comunica, considerando sus características y beneficios, de acuerdo con las condiciones comerciales establecidas por la organización.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img12.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img13.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Información
                    p.mb-0 Presenta de manera comprensible los datos necesarios para conocer la oferta, evitando afirmaciones que puedan generar interpretaciones incorrectas sobre el producto o servicio.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Condiciones
                    p.mb-0 Establece los requisitos y las condiciones bajo las cuales se encuentra disponible la oferta, manteniendo correspondencia entre los diferentes medios y puntos de contacto.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img14.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img15.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Acción esperada
                    p.mb-0 Define la acción que puede realizar el usuario, como consultar información, solicitar un servicio, registrarse, comprar o comunicarse con la organización.
      p.mb-5 La gestión de las comunicaciones comerciales también requiere considerar los siguientes aspectos:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t4/img16.png", alt="" style="width: 200px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Llamados a la acción").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los llamados a la acción (CTA, por sus siglas en inglés) orientan al usuario hacia una actividad específica, como consultar información, registrarse o comprar. Su formulación debe corresponder con las acciones que realmente pueden realizarse y mantener coherencia con la información comercial presentada.
            .row(titulo="Consistencia de la información").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La información publicada en diferentes plataformas debe coincidir con las condiciones reales de la operación, especialmente en cuanto a características, disponibilidad y condiciones comerciales. Esta consistencia facilita la comprensión de la oferta y evita contradicciones entre los distintos puntos de contacto.
      p.mb-5 La gestión de las comunicaciones comerciales puede organizarse mediante la siguiente secuencia:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Definir información
                    p.mb-0 Establecer los datos esenciales sobre la oferta, las condiciones comerciales y la acción que se espera del usuario.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img17.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img18.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Preparar mensaje
                    p.mb-0 Organizar la información en un contenido claro y adecuado para el canal digital seleccionado.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Revisar condiciones
                    p.mb-0 Verificar que el mensaje corresponda con las características, la disponibilidad y las condiciones reales de la oferta.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img19.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img20.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Publicar
                    p.mb-0 Disponer el mensaje en el medio digital correspondiente, una vez realizadas las verificaciones necesarias.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Gestionar interacción
                    p.mb-0 Atender las solicitudes y respuestas generadas, considerando las características del canal y las condiciones de la operación.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img21.png', alt='' style="width: 300px").m-auto
      p.mb-0 Las operaciones digitales generan registros de pedidos, comprobantes, solicitudes, datos de contacto y comunicaciones que deben gestionarse según su finalidad y las condiciones aplicables.
      Separador
      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.3 Buenas prácticas en el manejo de información	
      p.mb-5 Las buenas prácticas ayudan a reducir errores y mejorar los resultados de las tareas (Montoro, 2020). En el manejo de información, abarcan su recopilación, organización, almacenamiento, consulta y eliminación, cuando corresponda. Para prevenir pérdidas, modificaciones y accesos no autorizados, se aplican los siguientes principios:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t4/img22.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img23.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Finalidad
                    p.mb-0.text-center Utilizar la información únicamente para el propósito establecido durante su recopilación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img24.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Exactitud
                    p.mb-0.text-center Procurar que los datos utilizados sean correctos y estén actualizados cuando sea necesario.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img25.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Confidencialidad
                    p.mb-0.text-center Limitar el acceso a la información según las funciones y responsabilidades establecidas.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img26.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Integridad
                    p.mb-0.text-center Evitar modificaciones no autorizadas que puedan alterar o afectar el contenido de la información.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img27.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Disponibilidad
                    p.mb-0.text-center Garantizar que la información necesaria pueda consultarse oportunamente durante las operaciones.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img28.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Trazabilidad
                    p.mb-0.text-center Conservar registros que permitan identificar las acciones realizadas sobre la información cuando sea necesario.
      p.mb-5 Durante las operaciones digitales se manejan diferentes tipos de información, cada uno con necesidades específicas de gestión:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 2.
                span Tipos de información y gestión requerida
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Tipo de información
                      th.ajuste-border-tabla.texto-left Ejemplo
                      th.texto-left Gestión requerida
                  tbody
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Comercial
                      td.ajuste-border-tabla.texto-left Precios y condiciones de oferta.
                      td.texto-left Mantener actualizada.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Operativa
                      td.ajuste-border-tabla.texto-left Pedidos y estados de entrega.
                      td.texto-left Organizar y controlar.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Contacto
                      td.ajuste-border-tabla.texto-left Información suministrada para comunicación.
                      td.texto-left Utilizar según su finalidad.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Transaccional
                      td.ajuste-border-tabla.texto-left Registros asociados a operaciones.
                      td.texto-left Proteger y conservar según corresponda.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Contenido
                      td.ajuste-border-tabla.texto-left Textos, imágenes y recursos digitales.
                      td.texto-left Controlar su procedencia y condiciones de uso.
          .row.justify-content-center.align-items-center.mb-5
            .col-xl.mb-4.mb-lg-0
              .box___style_1(data-aos="fade-right").mb-3
                p.mb-0 La protección y administración de la información también requiere controles que contribuyan a prevenir errores y garantizar la continuidad de las operaciones.
              p.mb-0 Ingrese al siguiente pódcast para profundizar en las buenas prácticas de recopilación, organización, protección y control de la información, así como en los principios que orientan su gestión en los negocios digitales:
            .col-xl-auto.col-md-9(data-aos="fade-left")
              figure
                img(src='@/assets/curso/temas/t4/img29.png', alt='' style="max-width: 500px").m-auto   
      .row.align-items-center.m-0.mb-5
        .col-xl
          .row.align-items-center.justify-content-center.box___podcast(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t4/img30.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="&quot;Gestión responsable de la información en los negocios digitales&quot;"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t4/img31.png" style="max-width: 510px").m-auto  
      .box___color-text-imgright(data-aos="zoom-in").mb-0
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p La gestión responsable incluye el control de accesos, registros duplicados y versiones, así como mecanismos de respaldo, actualización, conservación y eliminación de información. Estas prácticas siguen el siguiente ciclo:
            .call-to-action__text.color___5
              h5.mb-0 Recopilar → organizar → utilizar → proteger → actualizar → conservar o eliminar
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t4/img32.png', alt='' style="width: 500px").m-auto       

</template>

<script>
import audio1 from '@/assets/curso/temas/t4/audios/Podcast_Gestion_responsable_informacion_negocios_digitales.mp3'
export default {
  name: 'Tema4',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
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
