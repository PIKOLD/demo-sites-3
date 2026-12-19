/* Parametric nail tips, software shaded for touch devices without a GPU context. */
window.Lacquer = (() => {
 const clamp = x=>Math.max(0,Math.min(1,x))
 const memo=new Map()
 const sq=a=>a*a
 function radius(t,form){
   const u=clamp(t)
   const heel=u<.77?1:Math.sqrt(1-sq((u-.77)/.23))
   if(form===2)return (.985-.036*u)*heel*(u>.095?1:.69+.31*Math.sqrt(1-sq(1-u/.095)))
   if(form===1)return heel*(u>.385?1:Math.sqrt(1-sq(1-u/.385)))
   return heel*(u>.68?1:Math.pow(Math.sin(Math.PI*.5*u/.68),.72))
 }
 function surface(w,h,form){
   const key=[w,h,form].join('-')
   if(memo.has(key))return memo.get(key)
   if(memo.size>14)memo.clear()
   const D=new Float32Array(w*h*6)
   const H=Math.min(h*.95,w*(form===0?1.81:form===1?1.62:1.42))
   const R=H/(form===0?3.92:form===1?3.38:2.99)
   const top=(h-H)/2
   let n=0
   for(let y=0;y<h;y++){
     const t=(y+.5-top)/H
     if(t<=0||t>=1)continue
     const r=radius(t,form)
     const dr=(radius(t+.0007,form)-radius(t-.0007,form))/.0014
     const camber=.58+.12*Math.sin(Math.PI*t)
     const cut=Math.min(t,1-t)
     for(let x=0;x<w;x++){
       const a=(x+.5-w*.5)/R
       if(Math.abs(a)>r)continue
       const u=a/r,z=Math.sqrt(Math.max(0,(1-u*u)))
       const nx=camber*u
       const ny=R/H*(-camber*dr+z*(t-.51)*1.25)-.052
       const il=1/Math.hypot(nx,ny,z)
       const aa=clamp( (r-Math.abs(a))*R+.35 )*clamp(cut*H)
       D[n++]=(w*y+x)*4
       D[n++]=nx*il
       D[n++]=ny*il
       D[n++]=z*il
       D[n++]=clamp((.095-t+Math.abs(a)**2*.136)*H*.5+.5)
       D[n++]=aa
     }
   }
   const m=D.subarray(0,n);memo.set(key,m);return m
 }
 const rgb=hex=>hex.match(/[0-9a-f]{2}/ig).map(z=>parseInt(z,16))
 function draw(canvas,hex,form=0,style=0,tilt=0){
  const w=canvas.width,h=canvas.height
  const c=canvas.getContext('2d'),im=c.createImageData(w,h)
  const vertices=surface(w,h,form),d=im.data
  const [r,g,b]=rgb(hex)
  const french=style===1,pearl=style===2
  for(let j=0;j<vertices.length;j+=6){
   const p=vertices[j],x=vertices[j+1],y=vertices[j+2],z=vertices[j+3]
   const edge=1-z
   const base=.46+.5*z-.24*x-.21*y+.05*z*z
   const X=x-tilt*.21
   const shadow=.055/(1+sq((X-.26)*8))
   const gloss=.265/(1+sq((X+.33)*6)+sq((y+.20)*4))
   const l1=sq((X+.296-.11*y)*19)+sq((y+.21)*6)
   const l2=sq((X+.202-.15*y)*51)+sq((y+.23)*7)
   const l3=sq((X-.56-.16*y)*24)+sq((y+.07)*3.35)
   const l4=sq((X+.02)*6.2)+sq((y+.60)*19)
   const spec= .89*clamp(1.5-l1*1.6)+.6*clamp(1.4-l2*1.6)+.49/(1+sq(l3))+.48/(1+sq(l4))
   let shine=(gloss+.034/(.55+sq((x-.49)*5))+.34*edge*edge+spec)
   const film=pearl?.62/(1+sq((X-.38*y+.05)*6.3)):0
   const tint=french?1-vertices[j+4]:0
   const factor=(base-shadow)*(1-.39*shine)-.35*film
   d[p]=factor*(r+tint*(239-r))+246*shine+film*248
   d[p+1]=factor*(g+tint*(179-g))+247*shine+film*216
   d[p+2]=factor*(b+tint*(166-b))+253*shine+film*251
   d[p+3]=vertices[j+5]*255
  }
  c.putImageData(im,0,0)
 }
 return {draw}
})()
