let paragrafri = document.querySelector('p')
let btnColor = document.querySelector('btnColor')
let btnBold = document.querySelector('btnBold')
let btnHide = document.querySelector('btnHide')


btnColor.addEventilistener('click', ()=>{
    paragrafri.array.forEach(paragrafo => {
    let r = Math.floor(Math.random()* 256)
    let g = Math.floor(Math.random()* 256)
    let g = Math.floor(Math.random()* 256) 
    paragrafo.style.color = fontweight = `bold`       
    });
})

btnHide.addEventilistener('click' , ()=>{
    paragrafri.forEach(paragrafo =>{
        if(paragrafo.style.display == `block`){
            paragrafo.style.dispay = `nome`
    }else{
      paragrafo.style.dispay = `block`
      }

    })
})