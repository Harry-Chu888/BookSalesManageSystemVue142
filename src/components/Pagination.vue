<template>
  <div class="pagination">
    <button
        :disabled="page <= 1"
        @click="changePage(page - 1)"
    >
      上一页
    </button>

    <span class="info">
      第 {{ page }} 页
    </span>

    <button
        :disabled="page >= totalPages"
        @click="changePage(page + 1)"
    >
      下一页
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: {
    type: Number,
    required: true
  },
  size: {
    type: Number,
    default: 10
  },
  total: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['update:page'])

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(props.total / props.size))
})

function changePage(newPage) {
  emit('update:page', newPage)
}
</script>

<style scoped>
.pagination {
  margin-top: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

button {
  padding: 6px 12px;
  border: 1px solid #dcdfe6;
  background-color: #fff;
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  color: #c0c4cc;
}

.info {
  font-size: 14px;
}
</style>
