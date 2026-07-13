/**
 * @param {String|HTML} text 
 * @param {String} type 信息框类型（类名） success warning help danger
 */
export default function Message(text, type, clear, time = 2000) {
    let parentDiv = document.querySelector('.fixed_message_box')
    if (!parentDiv) {
        parentDiv = document.createElement('div')
        parentDiv.className = 'fixed_message_box'
        document.body.appendChild(parentDiv)
    }

    const div = document.createElement('div')
    div.innerHTML = text
    div.className = 'fixed_message'
    type && div.classList.add(type)
    parentDiv.appendChild(div)

    if (clear) return

    setTimeout(() => {
        div.classList.add('fixed_message_up')
        setTimeout(() => div.remove(), 200)
    }, time)
}

Message.success = function () {
    Message.apply(null, [...arguments, 'success'])
}
Message.warning = function () {
    Message.apply(null, [...arguments, 'warning'])
}
Message.help = function () {
    Message.apply(null, [...arguments, 'help'])
}
Message.danger = function () {
    Message.apply(null, [...arguments, 'danger'])
}
