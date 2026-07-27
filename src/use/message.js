export function Message(msg, type) {
    console.log(type)
    let box = document.createElement('div')
    box.className = `message_box ${type || ''}`

    box.innerText = msg
    document.body.appendChild(box)
    setTimeout(() => box.classList.add('show'))
    setTimeout(() => {
        box.classList.remove('show')
        setTimeout(() => box.remove(), 200)
    }, 3000)
}

