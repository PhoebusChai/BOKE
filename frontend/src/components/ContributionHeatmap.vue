<script setup>
import { computed } from 'vue'
import { posts } from '../data/posts'
import {
  buildActivityMapFromPosts,
  buildHeatmapWeeks,
  buildMonthLabels,
  getTotalContributions,
} from '../utils/contributionHeatmap'

const props = defineProps({
  weekCount: {
    type: Number,
    default: 40,
  },
  title: {
    type: String,
    default: '发布热力图',
  },
})

const activityMap = computed(() => buildActivityMapFromPosts(posts))

const weeks = computed(() =>
  buildHeatmapWeeks(props.weekCount, activityMap.value),
)

const monthLabels = computed(() => buildMonthLabels(weeks.value))

const totalCount = computed(() => getTotalContributions(weeks.value))

const weekdayLabels = ['日', '一', '二', '三', '四', '五', '六']

function dayTitle(day) {
  if (day.future) return `${day.date} · 未到`
  if (day.count === 0) return `${day.date} · 无发布`
  return `${day.date} · 发布 ${day.count} 次`
}
</script>

<template>
  <section class="contribution-heatmap" aria-label="发布热力图">
    <header class="contribution-heatmap-header">
      <h3 class="contribution-heatmap-title">{{ title }}</h3>
      <p class="contribution-heatmap-summary">
        近 {{ weekCount }} 周共发布 <strong>{{ totalCount }}</strong> 次
      </p>
    </header>

    <div class="contribution-heatmap-chart">
      <div class="contribution-heatmap-months" aria-hidden="true">
        <span class="contribution-heatmap-gutter" />
        <div class="contribution-month-labels">
          <span
            v-for="(label, weekIndex) in monthLabels"
            :key="weekIndex"
            class="contribution-month-label"
          >
            <span v-if="label" class="contribution-month-text">{{ label }}</span>
          </span>
        </div>
      </div>

      <div class="contribution-heatmap-body">
        <div class="contribution-heatmap-weekdays" aria-hidden="true">
          <span v-for="label in weekdayLabels" :key="label">{{ label }}</span>
        </div>

        <div class="contribution-heatmap-grid" role="grid">
          <div
            v-for="(week, weekIndex) in weeks"
            :key="weekIndex"
            class="contribution-week"
            role="row"
          >
            <span
              v-for="(day, dayIndex) in week"
              :key="`${weekIndex}-${dayIndex}`"
              :class="day.empty ? 'contribution-day contribution-day--empty' : 'contribution-day'"
              :data-level="day.empty ? undefined : day.level"
              role="gridcell"
              :title="day.empty ? undefined : dayTitle(day)"
              :aria-label="day.empty ? undefined : dayTitle(day)"
              :aria-hidden="day.empty ? 'true' : undefined"
            />
          </div>
        </div>
      </div>
    </div>

    <footer class="contribution-heatmap-legend" aria-hidden="true">
      <span>少</span>
      <span class="contribution-day contribution-day--legend" data-level="0" />
      <span class="contribution-day contribution-day--legend" data-level="1" />
      <span class="contribution-day contribution-day--legend" data-level="2" />
      <span class="contribution-day contribution-day--legend" data-level="3" />
      <span class="contribution-day contribution-day--legend" data-level="4" />
      <span>多</span>
    </footer>
  </section>
</template>
