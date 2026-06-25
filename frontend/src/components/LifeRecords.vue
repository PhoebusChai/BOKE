<script setup>
import { computed, ref } from 'vue'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-vue-next'
import LifeRecordGallery from './LifeRecordGallery.vue'
import { lifeRecords } from '../data/lifeRecords'
import { getListPreviewImages } from '../utils/lifeRecordImages'
import {
  formatLifeRecordDay,
  formatLifeRecordFullDate,
  groupLifeRecordsByMonth,
} from '../utils/lifeRecordGroups'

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
  groupByMonth: {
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

function enrichRecord(record) {
  return {
    ...record,
    previewImages: getListPreviewImages(record.images),
  }
}

const displayRecords = computed(() => {
  const list =
    props.limit > 0 ? props.records.slice(0, props.limit) : props.records

  return list.map(enrichRecord)
})

const groupedRecords = computed(() =>
  groupLifeRecordsByMonth(
    props.limit > 0 ? props.records.slice(0, props.limit) : props.records,
  ).map((group) => ({
    ...group,
    records: group.records.map(enrichRecord),
  })),
)

function formatDisplayDate(dateStr) {
  if (props.groupByMonth) return formatLifeRecordDay(dateStr)
  return formatLifeRecordFullDate(dateStr)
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

    <template v-if="groupByMonth">
      <section
        v-for="group in groupedRecords"
        :key="group.key"
        class="life-records-month"
      >
        <header class="life-records-month-header">
          <div>
            <p class="eyebrow">Month</p>
            <h3 class="life-records-month-title">{{ group.label }}</h3>
          </div>
          <span class="life-records-month-count">{{ group.records.length }} 条</span>
        </header>

        <ol class="life-records-list">
          <li
            v-for="record in group.records"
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
      </section>
    </template>

    <ol v-else class="life-records-list">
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
