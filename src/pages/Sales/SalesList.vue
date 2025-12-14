<template>
  <Layout>
    <!-- 头部 -->
    <div class="sales-header">
      <h2>销售单列表</h2>
      <button class="btn-add" @click="openAdd">新增销售单</button>
    </div>

    <!-- 表格 -->
    <table class="sales-table">
      <thead>
      <tr>
        <th>ID</th>
        <th>客户</th>
        <th>日期</th>
        <th>操作</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="s in list" :key="s.soid">
        <td>{{ s.soid }}</td>
        <td>{{ s.customer }}</td>
        <td>{{ s.soDate }}</td>
        <td>
          <button class="btn-view" @click="openDetail(s)">详情</button>
          <button class="btn-edit" @click="openEdit(s)">编辑</button>
        </td>
      </tr>
      <tr v-if="list.length === 0">
        <td colspan="4" class="empty">暂无销售单数据</td>
      </tr>
      </tbody>
    </table>

    <!-- 详情弹窗 -->
    <div v-if="showDetail" class="modal-overlay">
      <div class="modal">
        <h3>销售单详情</h3>

        <div class="modal-field">
          <label>ID：</label>
          <input :value="current.soid" disabled />
        </div>
        <div class="modal-field">
          <label>客户：</label>
          <input :value="current.customer" disabled />
        </div>
        <div class="modal-field">
          <label>日期：</label>
          <input :value="current.soDate" disabled />
        </div>

        <div class="modal-buttons">
          <button class="btn-cancel" @click="close">关闭</button>
        </div>
      </div>
    </div>

    <!-- 编辑 / 新增弹窗 -->
    <div v-if="showEdit" class="modal-overlay">
      <div class="modal">
        <h3>{{ isAdd ? '新增销售单' : '编辑销售单' }}</h3>

        <div class="modal-field">
          <label>客户：</label>
          <input v-model="form.customer" />
        </div>
        <div class="modal-field">
          <label>日期：</label>
          <input type="date" v-model="form.soDate" />
        </div>

        <div class="modal-buttons">
          <button class="btn-add" @click="submit">保存</button>
          <button class="btn-cancel" @click="close">取消</button>
        </div>
      </div>
    </div>

  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import salesApi from '@/api/sales'

const list = ref([])

const showDetail = ref(false)
const showEdit = ref(false)
const isAdd = ref(false)

const current = ref({})
const form = ref({
  customer: '',
  soDate: ''
})

onMounted(load)

async function load() {
  try {
    const res = await salesApi.getSalesOrderList()
    list.value = res.data || []
  } catch (e) {
    list.value = []
  }
}

/* ========= 弹窗控制 ========= */
function openDetail(row) {
  current.value = row
  showDetail.value = true
}

function openEdit(row) {
  isAdd.value = false
  form.value = { ...row }
  showEdit.value = true
}

function openAdd() {
  isAdd.value = true
  form.value = {
    customer: '',
    soDate: ''
  }
  showEdit.value = true
}

function close() {
  showDetail.value = false
  showEdit.value = false
}

/* ========= 提交 ========= */
async function submit() {
  if (isAdd.value) {
    await salesApi.createSalesOrder(form.value)
  } else {
    await salesApi.updateSalesOrder(form.value)
  }
  close()
  load()
}
</script>

<style scoped>
/* ===== 头部 ===== */
.sales-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.sales-header h2 {
  font-size: 1.6rem;
  font-weight: 600;
  color: #333;
}

/* ===== 按钮 ===== */
.btn-add {
  padding: 6px 16px;
  background-color: #2f54eb;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
}

.btn-add:hover {
  background-color: #1d39c4;
}

.btn-view,
.btn-edit {
  padding: 4px 12px;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  margin-right: 6px;
}

.btn-view {
  background-color: #13c2c2;
  color: #fff;
}

.btn-edit {
  background-color: #faad14;
  color: #fff;
}

.btn-cancel {
  padding: 6px 16px;
  background-color: #f5f5f5;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  cursor: pointer;
}

/* ===== 表格 ===== */
.sales-table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.sales-table th,
.sales-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.sales-table th {
  background-color: #fafafa;
}

.sales-table tbody tr:hover {
  background-color: #f5f7fa;
}

.empty {
  text-align: center;
  color: #999;
  padding: 20px 0;
}

/* ===== 弹窗 ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: #fff;
  width: 420px;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,.25);
}

.modal h3 {
  margin-bottom: 16px;
}

.modal-field {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.modal-field label {
  width: 80px;
  text-align: right;
  margin-right: 8px;
}

.modal-field input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}

.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
