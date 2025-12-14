<template>
  <Layout>
    <div class="stock-header">
      <h2>库存列表</h2>
      <button class="btn-add" @click="openAdd">新增库存</button>
    </div>

    <!-- 新增库存弹窗 -->
    <div v-if="showAddModal" class="modal-overlay" @click.self="closeAll">
      <div class="modal">
        <h3>新增库存</h3>

        <div class="modal-field">
          <label>图书ID：</label>
          <input v-model="form.bookId" type="number" />
        </div>

        <div class="modal-field">
          <label>仓库ID：</label>
          <input v-model="form.warehouseId" type="number" />
        </div>

        <div class="modal-field">
          <label>库存数量：</label>
          <input v-model="form.quantity" type="number" />
        </div>

        <div class="modal-buttons">
          <button class="btn-add" @click="submitAdd">提交</button>
          <button class="btn-cancel" @click="closeAll">取消</button>
        </div>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <div v-if="showViewModal" class="modal-overlay" @click.self="closeAll">
      <div class="modal">
        <h3>库存详情</h3>

        <p><strong>图书ID：</strong>{{ currentStock.bookId }}</p>
        <p><strong>仓库ID：</strong>{{ currentStock.warehouseId }}</p>
        <p><strong>库存数量：</strong>{{ currentStock.quantity }}</p>

        <div class="modal-buttons">
          <button class="btn-cancel" @click="closeAll">关闭</button>
        </div>
      </div>
    </div>

    <!-- 编辑弹窗 -->
    <div v-if="showEditModal" class="modal-overlay" @click.self="closeAll">
      <div class="modal">
        <h3>编辑库存</h3>

        <div class="modal-field">
          <label>图书ID：</label>
          <input v-model="currentStock.bookId" disabled />
        </div>

        <div class="modal-field">
          <label>仓库ID：</label>
          <input v-model="currentStock.warehouseId" disabled />
        </div>

        <div class="modal-field">
          <label>库存数量：</label>
          <input v-model="currentStock.quantity" type="number" />
        </div>

        <div class="modal-buttons">
          <button class="btn-add" @click="submitEdit">保存</button>
          <button class="btn-cancel" @click="closeAll">取消</button>
        </div>
      </div>
    </div>

    <!-- 表格 -->
    <table class="stock-table">
      <thead>
      <tr>
        <th>图书ID</th>
        <th>仓库ID</th>
        <th>库存数量</th>
        <th>操作</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="s in list" :key="s.bookId + '-' + s.warehouseId">
        <td>{{ s.bookId }}</td>
        <td>{{ s.warehouseId }}</td>
        <td>{{ s.quantity }}</td>
        <td>
          <button class="btn-view" @click="openView(s)">详情</button>
          <button class="btn-edit" @click="openEdit(s)">编辑</button>
        </td>
      </tr>
      <tr v-if="list.length === 0">
        <td colspan="4" class="empty">暂无库存数据</td>
      </tr>
      </tbody>
    </table>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import stockApi from '@/api/stock'

const list = ref([])

const showAddModal = ref(false)
const showViewModal = ref(false)
const showEditModal = ref(false)

const form = ref({
  bookId: '',
  warehouseId: '',
  quantity: ''
})

const currentStock = ref({})

async function loadList() {
  const res = await stockApi.getStockList()
  list.value = res.data || []
}

onMounted(loadList)

function openAdd() {
  showAddModal.value = true
}

function openView(stock) {
  currentStock.value = { ...stock }
  showViewModal.value = true
}

function openEdit(stock) {
  currentStock.value = { ...stock }
  showEditModal.value = true
}

function closeAll() {
  showAddModal.value = false
  showViewModal.value = false
  showEditModal.value = false
}

async function submitAdd() {
  await stockApi.createStock(form.value)
  closeAll()
  await loadList()
  form.value = { bookId: '', warehouseId: '', quantity: '' }
}

async function submitEdit() {
  await stockApi.updateStock(currentStock.value)
  closeAll()
  await loadList()
}
</script>

<style scoped>
/* =====================
   页面头部
===================== */
.stock-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.stock-header h2 {
  font-size: 1.6rem;
  font-weight: 600;
  color: #333;
}

/* =====================
   按钮样式（统一 BookList）
===================== */
.btn-add {
  padding: 6px 16px;
  background-color: #2f54eb;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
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
  transition: all 0.2s;
}

.btn-view {
  background-color: #13c2c2;
  color: #fff;
}

.btn-view:hover {
  background-color: #08979c;
}

.btn-edit {
  background-color: #faad14;
  color: #fff;
}

.btn-edit:hover {
  background-color: #d48806;
}

.btn-cancel {
  padding: 6px 16px;
  border-radius: 4px;
  background-color: #f5f5f5;
  border: 1px solid #d9d9d9;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background-color: #e6e6e6;
}

/* =====================
   表格样式
===================== */
.stock-table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.stock-table th,
.stock-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}

.stock-table th {
  background-color: #fafafa;
  font-weight: 600;
  color: #555;
}

.stock-table tbody tr:hover {
  background-color: #f5f7fa;
}

.empty {
  text-align: center;
  color: #999;
  padding: 20px 0;
  font-style: italic;
}

/* =====================
   弹窗遮罩
===================== */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

/* =====================
   弹窗主体
===================== */
.modal {
  background-color: #fff;
  padding: 24px;
  border-radius: 8px;
  width: 420px;
  max-width: 90%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal h3 {
  margin: 0 0 8px;
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
}

/* =====================
   弹窗表单项
===================== */
.modal-field {
  display: flex;
  align-items: center;
  gap: 8px;
}

.modal-field label {
  width: 80px;
  text-align: right;
  color: #555;
  font-size: 0.9rem;
}

.modal-field input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 0.95rem;
}

/* =====================
   弹窗底部按钮区
===================== */
.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}
</style>

