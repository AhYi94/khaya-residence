<template>
  <section class="layout py-5 bg-light">
    <div class="container">
      <div class="text-center">
        <h2 class="section-title">Layout</h2>
      </div>
      <div class="mt-5 g-5 align-items-center">
        <div class="col-12">
          <swiper
            :modules="[Navigation, Pagination]"
            :loop="true"
            :pagination="{ clickable: true }"
            :navigation="true"
            class="mySwiper"
          >
            <!-- Loop over the layoutImages array -->
            <swiper-slide v-for="(imageSrc, idx) in layoutImages" :key="idx">
              <!-- Add the click event and a class for styling -->
              <img
                :src="imageSrc"
                class="img-fluid swiper-img"
                @click="() => show(idx)"
              />
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </div>

    <!-- Add the lightbox component here -->
    <vue-easy-lightbox
      :visible="visible"
      :imgs="layoutImages"
      :index="index"
      @hide="hide"
    ></vue-easy-lightbox>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'; // Import ref and computed

// Import Swiper Vue components
import { Swiper, SwiperSlide } from 'swiper/vue';
// Import Swiper modules
import { Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// --- START OF LIGHTBOX STATE ---
const visible = ref(false);
const index = ref(0); // Index of the currently displayed image

// Create an array of image sources. This is better for managing data.
const layoutImages = computed(() =>
  Array.from({ length: 11 }, (_, i) => `/images/layout/${i + 1}.jpg`)
);

const show = (i) => {
  index.value = i;
  visible.value = true;
};

const hide = () => {
  visible.value = false;
};
// --- END OF LIGHTBOX STATE ---
</script>

<style>
/* Scoped styles for Swiper customization */
.swiper-button-next,
.swiper-button-prev {
    color: #6a5a4a !important;
}

.swiper-pagination-bullet-active {
    background: #6a5a4a !important;
}

/* --- HOVER ANIMATION STYLES --- */
.swiper-img {
    cursor: pointer;
    transition: opacity 0.3s ease-in-out;
}

.swiper-img:hover {
    opacity: 0.85;
}
</style>