let prompt = document.querySelector('#prompt')
let chatContainer = document.querySelector('.chat-container')
let imageBtn = document.querySelector('#image')
let submitBtn = document.querySelector('#submit')
let image = document.querySelector('#image img')
let imageInput = document.querySelector('#image input')


const api_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='API_KEY'"

let user = {
    message: null,
    file:{
        mime_type: null,
        data: null
    }

}

async function generateResponse(aiChatBox) {
    let text = aiChatBox.querySelector('.ai-chat-area')
    
    let requestOption = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({

            "contents": [
                {
                    "parts": [
                        {
                            "text": user.message
                        },
                        (user.file.data ? [{ "inline_data": user.file }] : [])
                    ]
                }
            ]

        })

    }

    try {
        let response = await fetch(api_url, requestOption)
        let data = await response.json()
        // console.log(data);
        let apiResponse = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim()
        console.log(apiResponse);

        text.innerHTML = apiResponse
        
        
    } catch (error) {
        console.log(error);
        
    }
    finally{
        chatContainer.scrollTo({top:chatContainer.scrollHeight,behavior: 'smooth'})
        image.src = `./image/img.svg`
        image.classList.remove("choose")
        user.file = {}

    }

    
}


function createChatBox(html, classes) {
    let div = document.createElement('div')
    div.innerHTML = html
    div.classList.add(classes)
    return div
}

function handleChatResponse(message) {
    user.message = message
    let html = `<img src="./icons/talking.png" alt="#"  id="userImage" width="8%">
            <div class="user-chat-area">
                ${user.message}
                ${user.file.data?`<img src = "data:${user.file.mime_type};base64,${user.file.data}" class = "chooseimg" />` : ""}
            </div>`
    prompt.value = ""
    let userChatBox = createChatBox(html, "user-chat-box")
    chatContainer.appendChild(userChatBox)

    chatContainer.scrollTo({top:chatContainer.scrollHeight,behavior: 'smooth'})


    setTimeout(() => {
        let html = `<img src="./icons/bot.png" alt="#"  id="aiImage" width="8%">
            <div class="ai-chat-area">
                <img src="./icons/Ellipsis@1x-1.0s-200px-200px.webp" alt="#" class="load" width="70px">
            </div>`
        let aiChatBox = createChatBox(html, "ai-chat-box")
        chatContainer.appendChild(aiChatBox)
        generateResponse(aiChatBox)
    }, 600)
}

prompt.addEventListener('keydown', (e) => {
    if (e.key === "Enter" && prompt.value) {
        handleChatResponse(prompt.value)

    }

})

submitBtn.addEventListener('click',()=>{
    if(prompt.value){
        handleChatResponse(prompt.value)
    }
})

imageInput.addEventListener('change',()=>{
    const file = imageInput.files[0]
    if(!file) return
    let reader = new FileReader()
    reader.onload = (e)=>{
        // console.log(e);
        let base64string = e.target.result.split(",")[1]
        user.file ={
        mime_type: file.type,
        data: base64string
    }
        
    image.src = `data:${user.file.mime_type};base64,${user.file.data}`
    image.classList.add("choose")
    }
    reader.readAsDataURL(file)
})

imageBtn.addEventListener('click',()=>{
    imageBtn.querySelector('input').click()
})


