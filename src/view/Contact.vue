<template>
    <div class="contact_page card">
        <div class="contact_header">
            <h2 class="form_title">联系我</h2>
            <p class="form_desc">有任何问题或建议，欢迎随时联系我！</p>
        </div>

        <form class="contact_form" @submit.prevent="handleSubmit">
            <div class="form_grid">
                <div class="form_group" style="animation-delay: 0.1s">
                    <label class="form_label">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                        昵称
                    </label>
                    <input v-model="form.name" type="text" class="form_input" placeholder="请输入昵称" />
                </div>

                <div class="form_group" style="animation-delay: 0.15s">
                    <label class="form_label">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                        邮箱
                    </label>
                    <input v-model="form.email" type="email" class="form_input" placeholder="请输入您的邮箱" />
                </div>
            </div>

            <div class="form_group" style="animation-delay: 0.2s">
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

            <button type="submit" class="submit_btn" style="animation-delay: 0.25s" :disabled="isSubmitting">
                <svg v-if="isSubmitting" class="loading_icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2">
                    <circle cx="12" cy="12" r="10" />
                </svg>
                {{ isSubmitting ? '提交中...' : '提交' }}
            </button>
        </form>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Message } from '@/use/message'

const form = reactive({
    name: localStorage.getItem('contact:name') || '',
    email: localStorage.getItem('contact:email') || '',
    message: ''
})

const isSubmitting = ref(false)

async function handleSubmit() {
    if (!form.name || !form.email || !form.message) return Message('请填写完整信息')
    if (!/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(form.email)) return Message('请填写正确的邮箱')

    isSubmitting.value = true

    try {
        const response = await fetch('https://worker.hugstars.top/msg/weixin', {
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

        localStorage.setItem('contact:name', form.name)
        localStorage.setItem('contact:email', form.email)
        form.message = ''

        Message('提交成功')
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
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 100%;
    max-width: 760px;
    margin: 0 auto;
    padding: 24px;
}

.contact_header,
.form_group,
.submit_btn {
    opacity: 1;
    animation: formItemIn 0.45s cubic-bezier(0.4, 0, 0.2, 1) backwards;
}

.contact_header {
    animation-delay: 0.05s;
}

.form_title {
    margin: 0 0 6px;
    font-size: 20px;
    font-weight: 600;
    line-height: 1.3;
    color: var(--text_main);
}

.form_desc {
    margin: 0;
    font-size: 13px;
    line-height: 1.6;
    color: var(--text_light);
}

.contact_form {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

@keyframes formItemIn {
    from {
        opacity: 0;
        transform: translateY(12px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.form_grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
}

.form_group {
    margin: 0;
    min-width: 0;
}

.form_label {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text_main);
}

.form_label svg {
    width: 16px;
    height: 16px;
    color: var(--primary);
    transition: transform 0.2s ease;
}

.form_group:focus-within .form_label svg {
    transform: scale(1.15);
}

.form_input,
.form_textarea {
    width: 100%;
    padding: 11px 14px;
    border: 1px solid var(--border_input);
    border-radius: var(--radius_btn);
    background: var(--bg_input);
    font-family: inherit;
    font-size: 14px;
    color: var(--text_main);
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.form_input:focus,
.form_textarea:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px var(--focus_ring);
}

.form_input::placeholder,
.form_textarea::placeholder {
    color: var(--text_light);
}

.form_textarea {
    min-height: 120px;
    resize: none;
}

.submit_btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 12px 16px;
    border: none;
    border-radius: var(--radius_btn);
    background: var(--primary);
    color: #ffffff;
    font-family: inherit;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.2;
    cursor: pointer;
    transition: background-color 0.25s ease;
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

@media screen and (max-width: 768px) {
    .form_grid {
        grid-template-columns: 1fr;
        gap: 16px;
    }

    .contact_page {
        padding: 18px;
    }
}
</style>