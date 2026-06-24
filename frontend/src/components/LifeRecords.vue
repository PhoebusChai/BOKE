<script setup>
import { computed, ref } from 'vue'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-vue-next'
import LifeRecordGallery from './LifeRecordGallery.vue'
import { lifeRecords } from '../data/lifeRecords'
import { getListPreviewImages } from '../utils/lifeRecordImages'

const props = defineProps({
  records: {
    type: Array,
    default: () => lifeRecords,
  },
  title: {
    type: String,
    default: '生活记录',
  },
  limit: {
    type: Number,
    default: 0,
  },
  hideHeader: {
    type: Boolean,
    default: false,
  },
  showMoreLink: {
    type: Boolean,
    default: false,
  },
  moreTo: {
    type: String,
    default: '/life',
  },
  moreLabel: {
    type: String,
    default: '查看更多',
  },
})

const galleryOpen = ref(false)
const galleryImages = ref([])
const galleryStartIndex = ref(0)

const displayRecords = computed(() => {
  const list =
    props.limit > 0 ? props.records.slice(0, props.limit) : props.records

  return list.map((record) => ({
    ...record,
    previewImages: getListPreviewImages(record.images),
  }))
})

function formatDisplayDate(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${year}年${month}月${day}日`
}

function openGallery(images, index = 0) {
  if (!images?.length) return
  galleryImages.value = images
  galleryStartIndex.value = index
  galleryOpen.value = true
}

function closeGallery() {
  galleryOpen.value = false
}
</script>

<template>
  <section class="life-records" aria-label="生活记录">
    <header v-if="!hideHeader" class="life-records-header">
      <div>
        <p class="eyebrow">Life Records</p>
        <h2>{{ title }}</h2>
      </div>
      <RouterLink
        v-if="showMoreLink"
        class="home-latest-more"
        :to="moreTo"
      >
        {{ moreLabel }}
        <ArrowRight :size="16" />
      </RouterLink>
    </header>

    <ol class="life-records-list">
      <li
        v-for="record in displayRecords"
        :key="record.id"
        class="life-record-item"
      >
        <article class="life-record-body">
          <p v-if="record.content" class="life-record-content">
            {{ record.content }}
          </p>

          <div
            v-if="record.previewImages.length"
            class="life-record-images"
          >
            <button
              v-for="item in record.previewImages"
              :key="item.index"
              type="button"
              class="life-record-image-btn"
              @click="openGallery(record.images, item.index)"
            >
              <img
                class="life-record-image"
                :src="item.src"
                :alt="`生活记录图片 ${item.index + 1}`"
                loading="lazy"
              />
              <span
                v-if="item.overlay"
                class="life-record-image-more"
                aria-hidden="true"
              >
                +{{ item.overlay }}
              </span>
            </button>
          </div>

          <footer class="life-record-footer">
            <span class="life-record-meta-item life-record-date">
              <CalendarDays :size="15" :stroke-width="2" />
              <time :datetime="record.date">{{ formatDisplayDate(record.date) }}</time>
            </span>
            <span v-if="record.location" class="life-record-meta-item life-record-location">
              <MapPin :size="15" :stroke-width="2" />
              {{ record.location }}
            </span>
          </footer>
        </article>
      </li>
    </ol>

    <LifeRecordGallery
      :open="galleryOpen"
      :images="galleryImages"
      :start-index="galleryStartIndex"
      @close="closeGallery"
    />
  </section>
</template>
