// pages/index.vue
<script setup>
import { ref } from "vue";
import VueEasyLightbox from "vue-easy-lightbox"; // Added for lightbox

// --- START OF PAGE-SPECIFIC SEO ---
useSeoMeta({
  title: "Khaya Residences Bangsar | Luxury Urban Living", // This will override the default title
  description:
    "Discover Khaya Residences, a sanctuary of luxury living nestled between Kuala Lumpur and Bangsar. Explore our crafted living spaces and lifestyle-oriented amenities.",
  ogTitle: "Khaya Residences Bangsar | Luxury Urban Living",
  ogDescription:
    "Discover a sanctuary of luxury living nestled between Kuala Lumpur and Bangsar. Explore our crafted living spaces and amenities.",
  ogImage: "https://www.khayaresidencekl.com/images/main_banner.png", // Use absolute URL
  twitterCard: "summary_large_image",
});
// --- END OF PAGE-SPECIFIC SEO ---

// --- IMAGE DATA FOR LIGHTBOXES ---
const galleryImages = ref([
  { src: "/images/x-suites.png", alt: "The Signature X-Suites" },
  { src: "/images/horizon-gym.png", alt: "Horizon Gym" },
  { src: "/images/oasis-lawn.png", alt: "Oasis Lawn" },
  { src: "/images/aqua-eleve.png", alt: "Aqua Eleve" },
  { src: "/images/haven-pavilion.png", alt: "Haven Pavilion" },
  { src: "/images/twilight-garden.png", alt: "Twilight Garden" },
]);
const mapImage = ref(["/images/map.jpg"]);
const facilitiesImages = ref(["/images/the-hub.png", "/images/sky-deck.png"]);

// --- REFACTORED LIGHTBOX STATE & LOGIC ---
const lightbox = ref({
  visible: false,
  index: 0,
  images: [],
});

const showLightbox = (images, index = 0) => {
  lightbox.value.images = images.map((img) => (typeof img === "string" ? img : img.src));
  lightbox.value.index = index;
  lightbox.value.visible = true;
};

const hideLightbox = () => {
  lightbox.value.visible = false;
};
// --- END OF LIGHTBOX LOGIC ---

// --- FORM STATE ---
const formData = ref({
  name: "",
  phone: "",
  email: "",
});
const isSubmitting = ref(false); // To prevent multiple clicks
const errors = ref({
  name: "",
  phone: "",
  email: "",
});
const submissionStatus = ref({ message: "", type: "" }); // type: 'success' or 'error'

// --- VALIDATION LOGIC ---
const validationRules = {
  name: (value) => (!value.trim() ? "Name is required." : ""),
  email: (value) => {
    if (!value.trim()) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Please enter a valid email address.";
    return "";
  },
  phone: (value) => {
    if (!value.trim()) return "Phone number is required.";
    const sanitizedPhone = value.replace(/[\s-]/g, "");
    if (!/^(?:\+?6?01[0-9]{7,9}|\+?65[89][0-9]{7})$/.test(sanitizedPhone)) {
      return "Please enter a valid Malaysia or Singapore phone number.";
    }
    return "";
  },
};

const validate = (field) => {
  const fieldsToValidate = field ? [field] : Object.keys(formData.value);
  fieldsToValidate.forEach((key) => {
    errors.value[key] = validationRules[key](formData.value[key]);
  });
  return !Object.values(errors.value).some((error) => error);
};

// --- SUBMISSION LOGIC ---
const submitForm = async () => {
  // Validate all fields before submitting
  if (!validate()) {
    return;
  }

  isSubmitting.value = true;
  submissionStatus.value = { message: "", type: "" }; // Clear previous status

  try {
    const { data, error } = await useFetch(
      "https://www.khayaresidencekl.com/api/sendmail.php",
      {
        method: "POST",
        body: formData.value,
        headers: { "Content-Type": "application/json" },
      }
    );

    if (error.value) {
      console.error("Submission error:", error.value);
      submissionStatus.value = {
        message: "Sorry, an error occurred. Please try again.",
        type: "error",
      };
    } else {
      console.log("Success:", data.value);
      submissionStatus.value = {
        message: "Thank you for your registration!",
        type: "success",
      };
      // Clear the form and errors
      formData.value = { name: "", phone: "", email: "" };
      errors.value = { name: "", phone: "", email: "" };
    }
  } catch (e) {
    console.error("A critical error occurred:", e);
    submissionStatus.value = {
      message: "A critical error occurred. Please try again later.",
      type: "error",
    };
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div>
    <!-- Paste everything from your <body> tag here -->

    <!-- Header & Hero Section -->
    <header class="hero">
      <div class="hero-overlay">
        <div class="text-right h-100 hero-content">
          <div class="h3 d-flex justify-content-center p-3 pb-5 mb-5 text-white fw-bold">
            +60 14-967 7213 RYON
          </div>
          <h1 class="logo py-5 mt-5">
            <img
              class="w-100"
              src="/images/khaya_residence_logo.png"
              alt="Khaya Residence Logo"
            />
          </h1>
          <!-- <p class="logo-sub mb-4">Residences Bangsar</p> -->
          <div class="d-flex justify-content-center flex-column btn-wrap">
            <a
              href="https://khayaresidencekl.wasap.my"
              class="btn btn-khaya-green btn-lg px-4 mx-2"
              >Get E-Brochure</a
            >
            <a href="#register" class="btn btn-khaya-brown btn-lg px-4 mx-2">Register</a>
          </div>
        </div>
      </div>
    </header>

    <!-- Sanctuary Section -->
    <section class="sanctuary py-5">
      <div class="container text-center">
        <h2 class="section-title">Khaya's Shade</h2>
        <h3 class="section-subtitle">YOUR SANCTUARY</h3>
        <p class="lead col-md-12 mx-auto text-muted">
          Nestled in between Kuala Lumpur and Bangsar, Khaya Residences draws inspiration
          from the majestic Khaya tree - a symbol of strength, elegance, and timeless
          serenity. Here, luxury meets nature, creating a perfect harmony of urban
          sophistication and peaceful living in an affluent address - Bangsar.
        </p>
        <hr class="divider" />
      </div>
    </section>

    <!-- Experience Section -->
    <section class="experience py-5 bg-light">
      <div class="container text-center">
        <h2 class="section-title">THE EXPERIENCE</h2>
        <div class="video-wrapper py-5">
          <video
            controls
            preload="metadata"
            class="w-100"
            poster="/images/main_banner.png"
          >
            <source src="/videos/khaya_tour.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <h3 class="section-subtitle">LIVE • WORK • THRIVE</h3>
        <p class="col-md-10 mx-auto text-muted">
          A RARE SYNERGY BETWEEN RESIDENTIAL, CORPORATE AND BOUTIQUE RETAIL ELEMENT IN
          BANGSAR WITH EFFORTLESS ACCESSIBILITY VIA INTEGRATED TRANSIT NETWORK AND MAJOR
          EXPRESSWAYS
        </p>

        <div class="row mt-5 g-4">
          <div class="col-lg-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm">
              <img
                src="/images/lrt.jpg"
                class="card-img-top"
                alt="Klang Valley Transport"
              />
              <div class="card-body">
                <h5 class="card-title text-uppercase fw-bold">Heart of Klang Valley</h5>
                <p class="card-text text-muted">
                  A stone throw away from Abdullah Hukum LRT Station. Mere two stops from
                  KL Sentral, Malaysia's largest transportation hub.
                </p>
              </div>
            </div>
          </div>
          <div class="col-lg-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm">
              <img
                src="/images/supermarket.png"
                class="card-img-top"
                alt="Lifestyle Amenities"
              />
              <div class="card-body">
                <h5 class="card-title text-uppercase fw-bold">
                  Lifestyle-Oriented Amenities
                </h5>
                <p class="card-text text-muted">
                  Casual yet sophisticated dining options and an up-scale supermarket
                  conveniently located within the residence.
                </p>
              </div>
            </div>
          </div>
          <div class="col-lg-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm">
              <img
                src="/images/lifestyle.png"
                class="card-img-top"
                alt="Poolside with children"
              />
              <div class="card-body">
                <h5 class="card-title text-uppercase fw-bold">Nature's Embrace</h5>
                <p class="card-text text-muted">
                  Over 40 recreational facilities, lifestyle and family-themed facilities,
                  with provisional GreenRE certification.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div class="pt-5">
          <embed
            src="https://virtualtour.my/melati-ehsan-group/khaya-residences/vr360"
            class="virtual-tour-embed"
          />
        </div>
      </div>
    </section>

    <!-- Map & Location Section -->
    <section class="location py-5">
      <div class="container-fluid p-0">
        <div class="text-center mb-5">
          <!-- Add a class for styling and the click event -->
          <img
            src="/images/map.jpg"
            alt="Location Map"
            class="img-fluid w-100 map-img"
            @click="() => showLightbox(mapImage)"
          />
        </div>
      </div>

      <div class="container">
        <div class="row g-0 g-md-5">
          <div class="col-md-4 col-sm-6">
            <div class="amenity-category">
              <h3>School</h3>
              <ul>
                <li>Sri Desmesh International School</li>
                <li>Universiti Malaya</li>
                <li>Catholic High School</li>
                <li>Methodist College Kuala Lumpur</li>
              </ul>
            </div>
          </div>
          <div class="col-md-4 col-sm-6">
            <div class="amenity-category">
              <h3>Public Transport</h3>
              <ul>
                <li>LRT Abdullah Hukum</li>
                <li>LRT Kerinchi & Universiti</li>
                <li>MRT Pusat Bandar Damansara</li>
                <li>KTM Mid Valley</li>
              </ul>
            </div>
          </div>
          <div class="col-md-4 col-sm-6">
            <div class="amenity-category">
              <h3>Leisure</h3>
              <ul>
                <li>KL Eco City & The Gardens</li>
                <li>Mid Valley Megamall</li>
                <li>Bangsar Village</li>
                <li>Nu Sentral</li>
              </ul>
            </div>
          </div>
          <div class="col-md-4 col-sm-6">
            <div class="amenity-category">
              <h3>Connectivity</h3>
              <ul>
                <li>Federal Highway</li>
                <li>New Pantai Expressway (NPE)</li>
                <li>Sprint Expressway</li>
                <li>Salak Expressway</li>
              </ul>
            </div>
          </div>
          <div class="col-md-4 col-sm-6">
            <div class="amenity-category">
              <h3>Healthcare</h3>
              <ul>
                <li>Pantai Hospital Kuala Lumpur</li>
                <li>Universiti Malaya Medical Centre</li>
              </ul>
            </div>
          </div>
          <div class="col-md-4 col-sm-6">
            <div class="amenity-category">
              <h3>Golf and Country Club</h3>
              <ul>
                <li>Kuala Lumpur Golf & Country Club</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Crafted Living Section -->
    <section class="crafted-living py-5 bg-light">
      <div class="container text-center">
        <h2 class="section-title">Crafted Living</h2>
        <p class="lead col-md-8 mx-auto text-muted">
          Where every detail is intentional, and every moment feels elevated. From
          wellness sanctuaries to social lounges and lush landscaped garden, each facility
          is thoughtfully designed to reflect the rhythm of modern urban living.
        </p>
        <p class="fw-bold mt-3">THIS IS LIFE, BEAUTIFULLY CRAFTED.</p>
        <div class="row mt-5 g-4 align-items-center">
          <div class="col-lg-6">
            <!-- Added class 'facilities-img' and click event for index 0 -->
            <img
              src="/images/the-hub.png"
              alt="Facilities Plan Level 8"
              class="img-fluid rounded shadow-sm facilities-img"
              @click="() => showLightbox(facilitiesImages, 0)"
            />
          </div>
          <div class="col-lg-6">
            <!-- Added class 'facilities-img' and click event for index 1 -->
            <img
              src="/images/sky-deck.png"
              alt="Facilities Plan Sky Deck"
              class="img-fluid rounded shadow-sm facilities-img"
              @click="() => showLightbox(facilitiesImages, 1)"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="gallery py-5">
      <div class="container">
        <div class="row g-3">
          <div
            class="col-lg-4 col-md-6"
            v-for="(image, index) in galleryImages"
            :key="index"
          >
            <img
              :src="image.src"
              :alt="image.alt"
              class="img-fluid rounded shadow-sm gallery-img"
              @click="() => showLightbox(galleryImages, index)"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Layout Section -->
    <LayoutSlider />

    <!-- Registration Form Section -->
    <section id="register" class="register-now py-5 text-white">
      <div class="container text-center">
        <h2 class="section-title text-white">Register Now</h2>
        <p class="col-md-8 mx-auto">
          Fill in your details and our property advisor will get in touch with you soon.
        </p>
        <!-- Update the form to prevent default submission and use v-model -->
        <!-- UPDATE THIS FORM -->
        <form class="col-md-6 mx-auto mt-4" @submit.prevent="submitForm" novalidate>
          <!-- Name Input -->
          <div class="mb-3">
            <input
              v-model="formData.name"
              type="text"
              class="form-control form-control-lg"
              :class="{ 'is-invalid': errors.name }"
              placeholder="NAME:"
              @blur="validate('name')"
            />
            <div v-if="errors.name" class="invalid-feedback text-start">
              {{ errors.name }}
            </div>
          </div>

          <!-- Phone Input -->
          <div class="mb-3">
            <input
              v-model="formData.phone"
              type="tel"
              class="form-control form-control-lg"
              :class="{ 'is-invalid': errors.phone }"
              placeholder="PHONE:"
              @blur="validate('phone')"
            />
            <div v-if="errors.phone" class="invalid-feedback text-start">
              {{ errors.phone }}
            </div>
          </div>

          <!-- Email Input -->
          <div class="mb-3">
            <input
              v-model="formData.email"
              type="email"
              class="form-control form-control-lg"
              :class="{ 'is-invalid': errors.email }"
              placeholder="EMAIL:"
              @blur="validate('email')"
            />
            <div v-if="errors.email" class="invalid-feedback text-start">
              {{ errors.email }}
            </div>
          </div>

          <!-- Submission Status -->
          <div
            v-if="submissionStatus.message"
            class="submission-status my-3 p-2 rounded"
            :class="`alert-${submissionStatus.type}`"
          >
            {{ submissionStatus.message }}
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="btn btn-submit btn-lg w-100 fw-bold"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? "SUBMITTING..." : "SUBMIT" }}
          </button>
        </form>
      </div>
    </section>

    <!-- Single Lightbox for all images -->
    <vue-easy-lightbox
      :visible="lightbox.visible"
      :imgs="lightbox.images"
      :index="lightbox.index"
      @hide="hideLightbox"
    ></vue-easy-lightbox>

    <footer class="py-4 text-center">
      <div class="fixed-right-button">
        <a href="#register" class="register">Register Now</a>
        <a href="https://khayaresidencekl.wasap.my" target="_blank" class="whatsapp"
          >Whatsapp</a
        >
      </div>
      <p class="mb-0">&copy; 2025 Khaya Residences Bangsar. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
.invalid-feedback {
  color: #fff;
  font-weight: bold;
}

.submission-status {
  font-weight: 500;
}

.alert-success {
  background-color: #d1e7dd;
  color: #0f5132;
}
.alert-error {
  background-color: #f8d7da;
  color: #842029;
}

.gallery-img,
.map-img {
  /* 1. Add pointer cursor on hover */
  cursor: pointer;

  /* 2. Define the transition for a smooth animation */
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}

.gallery-img:hover {
  /* 3. Scale up the image slightly on hover */
  transform: scale(1.05);

  /* Optional: Enhance the shadow for a "lifting" effect */
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.2) !important;
}

.map-img:hover {
  /* This creates a subtle visual effect on hover */
  opacity: 0.9;
}

.facilities-img {
  /* This adds the pointer (hand icon) on hover */
  cursor: pointer;

  /* This adds a smooth transition for the hover animation */
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}

.facilities-img:hover {
  /* A subtle scale effect on hover */
  transform: scale(1.03);

  /* Optional: Enhance the shadow for a "lifting" effect */
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
}
</style>
