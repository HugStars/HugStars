<template>
    <div class="contact_page">
        <p class="form_desc">有任何问题或建议，欢迎随时联系我！</p>

        <div class="form_group">
            <label class="form_label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
                昵称
            </label>
            <input v-model="form.name" type="text" class="form_input" placeholder="请输入昵称" />
        </div>

        <div class="form_group">
            <label class="form_label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                </svg>
                邮箱
            </label>
            <input v-model="form.email" type="email" class="form_input" placeholder="请输入您的邮箱" />
        </div>

        <div class="form_group">
            <label class="form_label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                </svg>
                留言内容
            </label>
            <textarea v-model="form.message" class="form_textarea" rows="5" placeholder="请输入留言"></textarea>
        </div>

        <button type="submit" class="submit_btn" :disabled="isSubmitting" @click="handleSubmit">
            <svg v-if="isSubmitting" class="loading_icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2">
                <circle cx="12" cy="12" r="10" />
            </svg>
            {{ isSubmitting ? '提交中...' : '提交' }}
        </button>

        <div v-if="submitSuccess" class="success_message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>感谢您的留言！我会尽快回复您。</span>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Message } from '@/use/message'

const form = reactive({
    name: '',
    email: '',
    message: ''
})

const isSubmitting = ref(false)
const submitSuccess = ref(false)

async function handleSubmit() {
    if (!form.name || !form.email || !form.message) return Message('请填写完整信息')

    isSubmitting.value = true

    try {
        // const response = await fetch('https://worker.hugstars.top/msg/weixin', {
        const response = await fetch('http://localhost:8787/msg/weixin', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: "web_hugstars.top",
                data: SharpEncode(form)
            })
        })

        const res = await response.json()

        if (res.code !== 0) return Message(res.message || '提交失败，请稍后重试')
        submitSuccess.value = true
        form.name = ''
        form.email = ''
        form.message = ''

        setTimeout(() => {
            submitSuccess.value = false
        }, 3000)
    } catch (error) {
        console.log(error)
        Message('网络错误，请稍后重试')
    } finally {
        isSubmitting.value = false
    }
}

function SharpEncode(data) {
    const chars = [...JSON.stringify(data)]
    return chars.map(c =>
        String.fromCodePoint(c.codePointAt(0) + 3)
    ).join('')
}
</script>

<style scoped>
.contact_page {
    max-width: 100%;
    background: var(--bg_card);
    border-radius: var(--radius_card);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    padding: 24px;
}

.form_desc {
    font-size: 13px;
    color: var(--text_light);
    margin: 0 0 20px;
}

.form_group {
    margin-bottom: 20px;
}

.form_label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text_main);
    margin-bottom: 6px;
}

.form_label svg {
    width: 16px;
    height: 16px;
    color: var(--primary);
}

.form_input,
.form_textarea {
    width: 100%;
    padding: 12px 16px;
    border: 1px solid var(--border);
    border-radius: var(--radius_btn);
    font-size: 14px;
    color: var(--text_main);
    background: #ffffff;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
    font-family: inherit;
    resize: none;
}

.form_input:focus,
.form_textarea:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(9, 212, 182, 0.1);
}

.form_input::placeholder,
.form_textarea::placeholder {
    color: var(--text_light);
}

.form_textarea {
    min-height: 100px;
}

.submit_btn {
    width: 100%;
    padding: 14px;
    background: var(--primary);
    color: #ffffff;
    border: none;
    border-radius: var(--radius_btn);
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.25s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-family: inherit;
}

.submit_btn:hover:not(:disabled) {
    background: var(--primary_hover);
}

.submit_btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.loading_icon {
    width: 18px;
    height: 18px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

.success_message {
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px;
    background: rgba(9, 212, 182, 0.1);
    color: var(--primary);
    border-radius: var(--radius_btn);
    font-size: 14px;
    animation: fadeIn 0.3s ease;
}

.success_message svg {
    width: 18px;
    height: 18px;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>