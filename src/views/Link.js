
const Link = () => {
    document.querySelectorAll('a[href^="#"]').forEach((el)=>{
        el.addEventListener("click",function(e){
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targerElement = document.querySelector(targetId);

            if(targerElement){
                targerElement.scrollIntoView({behavior:"smooth"});
            }
        });

    });
}

export default Link

