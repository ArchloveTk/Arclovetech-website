const observer = new IntersectionObserver((entries) => {
   entries.forEach((entry) => {
    console.log(entry)
    if(entry.isIntersecting){
        entry.target.classList.add('how');
    }
    else{
        entry.target.classList.remove('how');
    }
   });

    });


    const hideElements =document.querySelectorAll('.hide');
    hideElements.forEach((el) => observer.observe(el));


    