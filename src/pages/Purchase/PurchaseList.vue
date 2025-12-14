<template>
  <Layout>
    <div class="purchase-header">
      <h2>进货单列表</h2>
      <button class="btn-add" @click="showAddModal = true">新增进货单</button>
    </div>

    <!-- 弹窗 -->
    <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
      <div class="modal">
        <h3>新增进货单</h3>
        <input v-model="form.supplier" placeholder="供应商" />
        <input type="date" v-model="form.poDate" />
        <div class="modal-buttons">
          <button class="btn-add" @click="submit">提交</button>
          <button class="btn-cancel" @click="showAddModal = false">取消</button>
        </div>
      </div>
    </div>

    <table class="purchase-table">
      <thead>
      <tr>
        <th>ID</th>
        <th>供应商</th>
        <th>日期</th>
        <th>操作</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="p in list" :key="p.poid">
        <td>{{ p.poid }}</td>
        <td>{{ p.supplier }}</td>
        <td>{{ p.poDate }}</td>
        <td>
          <button class="btn-view" @click="detail(p)">详情</button>
          <button class="btn-edit" @click="edit(p)">编辑</button>
        </td>
      </tr>
      <tr v-if="list.length === 0">
        <td colspan="4" class="empty">暂无进货单数据</td>
      </tr>
      </tbody>
    </table>

    <!-- 详情弹窗 -->
    <div v-if="showDetailModal" class="modal-overlay" @click.self="showDetailModal = false">
      <div class="modal">
        <h3>进货单详情</h3>
        <p><strong>ID:</strong> {{ currentPurchase.poid }}</p>
        <p><strong>供应商:</strong> {{ currentPurchase.supplier }}</p>
        <p><strong>日期:</strong> {{ currentPurchase.poDate }}</p>
        <div class="modal-buttons">
          <button class="btn-cancel" @click="showDetailModal = false">关闭</button>
        </div>
      </div>
    </div>

    <!-- 编辑弹窗 -->
    <div v-if="showEditModal" class="modal-overlay" @click.self="showEditModal = false">
      <div class="modal">
        <h3>编辑进货单</h3>
        <input v-model="currentPurchase.supplier" placeholder="供应商" />
        <input type="date" v-model="currentPurchase.poDate" />
        <div class="modal-buttons">
          <button class="btn-add" @click="submitEdit">保存</button>
          <button class="btn-cancel" @click="showEditModal = false">取消</button>
        </div>
      </div>
    </div>


  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import purchaseApi from '@/api/purchase'

const list = ref([])

onMounted(async () => {
  try {
    const res = await purchaseApi.getPurchaseOrderList()
    list.value = res.data || []
  } catch (err) {
    console.error('获取进货单列表失败', err)
    list.value = []
  }
})

const showDetailModal = ref(false)
const showEditModal = ref(false)
const currentPurchase = ref({}) // 存储当前点击的进货单数据

function detail(purchase) {
  currentPurchase.value = { ...purchase } // 深拷贝，防止编辑时影响列表
  showDetailModal.value = true
}

function edit(purchase) {
  currentPurchase.value = { ...purchase }
  showEditModal.value = true
}

async function submitEdit() {
  try {
    await purchaseApi.updatePurchaseOrder(currentPurchase.value)
    alert('更新成功')
    showEditModal.value = false
    // 刷新列表
    const res = await purchaseApi.getPurchaseOrderList()
    list.value = res.data || []
  } catch (err) {
    console.error('更新进货单失败', err)
    alert('更新失败')
  }
}

const showAddModal = ref(false)
const form = ref({
  supplier: '',
  poDate: ''
})

async function submit() {
  try {
    await purchaseApi.createPurchaseOrder(form.value)
    alert('创建成功')
    showAddModal.value = false
    // 刷新列表
    const res = await purchaseApi.getPurchaseOrderList()
    list.value = res.data || []
    // 清空表单
    form.value.supplier = ''
    form.value.poDate = ''
  } catch (err) {
    console.error('创建进货单失败', err)
    alert('创建失败')
  }
}

</script>

<style scoped>
.purchase-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.purchase-header h2 {
  font-size: 1.6rem;
  font-weight: 600;
  color: #333;
}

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

.purchase-table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.purchase-table th,
.purchase-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}

.purchase-table th {
  background-color: #fafafa;
  font-weight: 600;
  color: #555;
}

.purchase-table tbody tr:hover {
  background-color: #f5f7fa;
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

.empty {
  text-align: center;
  color: #999;
  padding: 20px 0;
  font-style: italic;
}

/* 弹窗遮罩 */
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

/* 弹窗容器 */
.modal {
  background-color: #fff;
  padding: 24px;
  border-radius: 8px;
  width: 400px;
  max-width: 90%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal input {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.95rem;
}

.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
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
</style>
