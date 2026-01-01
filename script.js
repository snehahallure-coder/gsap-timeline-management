const t1 = gsap.timeline()

const icon = document.querySelector('.header i')
const closeIcon = document.querySelector('.menu .menu-header i')

t1.pause()

t1.from('.menu',{
    opacity:0,
    x:400
}).from('.menu .menu-header h2',{
    opacity:0,
    x:-120
}).from('.menu .menu-header i',{
    opacity:0,
    x:100
}).from('.menu .nav-links a',{
    opacity:0,
    x:50

}).from('.menu .nav-links button',{
    opacity:0,
    y:50
})
icon.addEventListener('click',()=>{
    t1.play()
})
closeIcon.addEventListener('click',()=>{
    t1.reverse()
})