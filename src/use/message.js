export function Message(msg) {
    let box = document.createElement('div')
    box.className = 'message_box'

    box.innerText = msg
    document.body.appendChild(box)
    setTimeout(() => box.classList.add('show'))
    setTimeout(() => {
        box.classList.remove('show')
        setTimeout(() => box.remove(), 200)
    }, 3000)
}

