
    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        const href=a.getAttribute('href');
        if(href.length>1){
          e.preventDefault();
          document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
        }
      })
    })

    // Contact form (demo only): opens mail client
    function submitForm(e){
      e.preventDefault();
      const f = e.target;
      const inputs = f.querySelectorAll('input,textarea');
      const vals = Array.from(inputs).map(i=>encodeURIComponent(i.value || ''));
      const subject = vals[2] || 'Liên hệ từ Portfolio';
      const body = 'Tên: '+vals[0]+'%0AEmail: '+vals[1]+'%0A%0A'+(vals[3] || '');
      location.href = 'mailto:viet.quang@example.com?subject='+subject+'&body='+body;
      return false;
    }

    // Animate skill bars on appear
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.querySelectorAll('.bar > i').forEach(i=>{
            i.style.width = i.getAttribute('style').match(/width:(\d+%)/)[1];
          })
          observer.unobserve(e.target);
        }
      })
    },{threshold:0.2});
    document.querySelectorAll('#skills .card').forEach(c=>observer.observe(c));

    // Subtle particle background (canvas)
    (function(){
      const canvas = document.createElement('canvas');
      canvas.style.position='fixed';canvas.style.inset='0';canvas.style.zIndex='-1';canvas.style.opacity='0.38';
      document.body.appendChild(canvas);
      const ctx = canvas.getContext('2d');
      let w=canvas.width=innerWidth, h=canvas.height=innerHeight, particles=[];
      function rand(min,max){return Math.random()*(max-min)+min}
      function init(){particles=[];for(let i=0;i<60;i++){particles.push({x:rand(0,w),y:rand(0,h),r:rand(0.6,2.6),vx:rand(-0.25,0.25),vy:rand(-0.15,0.15)})}}
      function resize(){w=canvas.width=innerWidth;h=canvas.height=innerHeight;init()}
      addEventListener('resize',resize);
      function draw(){ctx.clearRect(0,0,w,h);for(const p of particles){ctx.beginPath();ctx.fillStyle='rgba(120,150,180,0.06)';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();p.x+=p.vx;p.y+=p.vy;if(p.x>w) p.x=0; if(p.x<0) p.x=w; if(p.y>h) p.y=0; if(p.y<0) p.y=h}requestAnimationFrame(draw)}
      init();draw();
    })();

  