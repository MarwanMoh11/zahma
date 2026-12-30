import{Bn as E,D as s,Dt as C,P as e,Q as i,Tn as a,U as o,Vn as t,W as c,Z as l,a as u,at as d,ct as f,f as p,gn as m,i as h,j as g,l as _,o as S,q as y,un as b,ut as x,v,xn as n,xt as w,yn as T,yt as ee}from"./three-core-F50c0Emm.js";import{n as r}from"./three-B9zfUNLt.js";import{A as te,B as ne,C as re,S as ie,_ as ae,b as oe,d as se,f as ce,g as le,h as ue,l as de,m as et,p as D,r as tt,s as nt,u as rt,v as it,x as at,y as ot}from"./audio-BkDCLmUt.js";var st=new WeakMap;function O(e,t){if(!t)return;let n=`data`in e?e.data:e,r=st.get(n);r||(r={start:0,count:0},st.set(n,r)),r.count=t*(`stride`in n?n.stride:n.itemSize),n.updateRanges[0]=r,n.needsUpdate=!0}var ct=new e,lt=new d,ut=new n;function dt(e){e.updateMatrixWorld(),ct.setFromProjectionMatrix(lt.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse))}function en(e,t,n,r){return ut.center.set(e,t+ne(e,n),n),ut.radius=r,ct.intersectsSphere(ut)}var tn=function(e){return e[e.Ashlar=32]=`Ashlar`,e[e.Render=33]=`Render`,e[e.Vent=34]=`Vent`,e[e.Repair=35]=`Repair`,e[e.Meter=36]=`Meter`,e[e.Door=37]=`Door`,e[e.Lobby=38]=`Lobby`,e[e.Roller=39]=`Roller`,e[e.Paint=40]=`Paint`,e[e.Shaft=41]=`Shaft`,e[e.Count=42]=`Count`,e}({}),nn=`
  float foot=-1.;
  if(ly>=128.){
    if(vWP.y<4.)foot=floor(ly/32.)-4.;
    // A column of washroom vents above the utility bay on otherwise
    // blind party walls (service flag + bare plaster or brick).
    else if((ly==214.||ly==215.)&&vSeed>.23&&vF.y<0.&&vF.x>=0.&&vF.x<.5)foot=4.;
    ly=mod(ly,32.)+64.;
  }
`,rn=`
  if(foot>=0.){
    float bay=floor(vF.x*2.);
    float pick=fract((bay+vSeed*37.)*.618034);
    bool dressed=ly<2.||ly==6.||ly==7.;
    float tile=dressed?32.:33.;
    if(foot==3.)tile=35.;
    else if(foot==0.&&bay==0.)tile=dressed||vSeed>.65?38.:37.;
    else if(foot==2.){
      tile=pick<.34?34.:(pick<.62?35.:33.);
      if(bay==0.)tile=vSeed<.25?40.:36.;
      if(bay==-1.&&vSeed>.75)tile=39.;
    }else if(bay==-1.&&!dressed&&vSeed<.36)tile=39.;
    else if(pick<.19&&!dressed)tile=34.;
    vec2 wallUV=vec2(vF.x*2.,vWP.y*.25);
    if(foot==4.){tile=41.;wallUV.y=(vWP.y-4.)/3.1;}
    T=texture(uFac,vec3(wallUV,tile));
    // A second, much finer scale of grit. The mip chain removes it first
    // at oblique angles. Keep the translucent part of the glazing clean.
    if(distance(cameraPosition,vWP)<12.){
      vec3 dust=texture2D(uNoise,wallUV*vec2(2.5,3.2)).rgb;
      T.rgb*=1.+dot(dust.rg-.5,vec2(.3,.24))*(1.-T.a)*(1.-smoothstep(4.,12.,distance(cameraPosition,vWP)));
    }
    // Ground-floor glass is frosted or barred. Hash the physical bay,
    // never interpolated wall tint (different tints split panes into bands).
    if(T.a>.001){
      float id=hsh(vec2(bay+vSeed*123.,floor(wallUV.y)));
      bool hall=tile==37.||tile==38.;
      float on=hall?.34:1.-smoothstep(.27,.31,id);
      float glow=.095+.22*fract(wallUV.y);
      vec3 lamp=fract(id*63.)<.19?vec3(.51,.76,1.):vec3(1.,.62,.31);
      if(hall&&wallUV.y>.86){on=1.;glow=1.16;}
      totalEmissiveRadiance+=T.a*mix(vec3(.028,.036,.039),lamp*on*glow,uNight);
    }
    ly=26.;
  }else
`,an=`
  {
    vec2 grassUV=vWP.xz;
    vec4 sod=texture2D(uNoise,grassUV*.117);
    float dryPatch=smoothstep(.54,.714,sod.r*.62+sod.g*.26+sod.b*.12);
    c=mix(c,vec3(.22,.163,.058),dryPatch*.69);
    vec2 tuft=vec2(grassUV.x+.31*grassUV.y,grassUV.y-.31*grassUV.x)*15.;
    float pixel=max(fwidth(tuft.x),fwidth(tuft.y));
    if(pixel<.96){
      float seed=hsh(floor(tuft));
      vec2 q=fract(tuft)-.5;
      float line=abs(q.x+q.y*(seed-.5)*1.35);
      float blade=1.-smoothstep(.025,.156+.26*pixel,line+q.y*.096);
      float tip=blade*(1.-smoothstep(.29,.48,abs(q.y)));
      c*=1.+(1.-smoothstep(.1,.96,pixel))*(.68*(seed-.55)+tip*(sod.a-.27)+.11*(sod.b-.5));
    }
  }`,on=`
  // The last few centimetres along the kerb bake dry. Interrupted watering
  // and foot traffic break up the otherwise straight strip.
  float margin=min(vR.y,1.-vR.y);
  float edgeWear=1.-smoothstep(.012,.09+.19*turf.r,margin+.072*(fine-.5));
  c=mix(c,vec3(.25,.178,.092)*(.52+.93*turf.b),edgeWear*.81);
  ${an}`,sn=`
  if(kind==5.){
    vec2 plot=mat2(.91,-.415,.415,.91)*vWP.xz;
    vec2 extent=vec2(44.,86.);
    vec2 cell=floor(plot/extent);
    vec2 delta=abs(fract(plot/extent)-.5)*extent;
    float crop=hsh(cell);
    float ridge=mix(plot.x,plot.y,step(.68,crop))*1.24+.2*grain.r;
    float vis=1.-smoothstep(.09,.49,fwidth(ridge));
    float row=abs(fract(ridge)-.5);
    float cut=1.-smoothstep(.038,.16,row);
    float ditch=1.-smoothstep(.15,.85,min(22.-delta.x,43.-delta.y));
    c=mix(c,vec3(.059,.119,.027),crop*.65)*(.8+.4*grain.a);
    c=mix(c,vec3(.124,.075,.037)*(.51+.98*grain.b),max(cut*vis*.73,ditch*.95));
  }`,cn=`
  if(canopy>.5 && r<.86){
    vec2 cell=groundXZ*3.7;
    float aa=max(fwidth(cell.x),fwidth(cell.y));
    if(aa<.42){
      vec3 t=fract(floor(cell).xyx*vec3(.1031,.103,.0973));
      t+=dot(t,t.yzx+33.33);
      vec3 v=fract((t.xxy+t.yzz)*t.zyx);
      vec2 local=fract(cell)-.5+(v.xy-.5)*.47;
      vec2 dir=normalize(v.yz-vec2(.501));
      vec2 q=vec2(dot(dir,local),dot(vec2(dir.y,-dir.x),local));
      float d=abs(q.y)+.36*abs(q.x)+.86*q.x*q.x;
      float petal=1.-smoothstep(.046,.074+aa*.41,d);
      float opacity=step(.79,v.x)*petal*(1.-smoothstep(.08,.42,aa))*(1.-smoothstep(.46,.86,r));
      vec3 fallen=mix(vec3(.086,.068,.028),vec3(.39,.224,.06),v.z)*(1.-.86*uNight);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fallen,opacity);
      gl_FragColor.a=max(gl_FragColor.a,.85*opacity);
    }
  }`;function ln(e=`foreground`){let t=e===`canopy`,n=e===`foreground`;return`
  if (uSee>.5) {
    vec3 ray=vWP-cameraPosition, boom=uTaxi-cameraPosition;
    float len2=max(.01,dot(boom.xz,boom.xz));
    float t=dot(ray.xz,boom.xz)/len2;
    if(t>0. && t<${t?`1.53`:`1.`}){
      float lateral=length(ray.xz-boom.xz*t);
      float dy=ray.y-boom.y*min(t,1.);
      // In perspective the projected taxi narrows towards the camera.
      float radius=${n?`.18+1.06*t`:`.58+min(t,1.)*1.04`};
      float side=max(lateral,abs(dy)*(dy < 0. ? ${n?`1.22`:`.45`} : .74));
      float cut=(1.-smoothstep(radius*${n?`.82`:`.74`},radius+${n?`.2`:`.48`},side));
      ${t?`cut*=1.-smoothstep(1.,1.53,t);`:`cut*=1.-smoothstep(.83,1.,t);`}
      ${e===`deck`?`cut*=1.-smoothstep(-.25,.02,ray.y);`:``}
      float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      if(threshold<cut) discard;
    }
  }`}var un=`
  if(uSee>.5){
    vec3 panelRay=vWP-cameraPosition, boom=uTaxi-cameraPosition;
    float t=dot(panelRay.xz,boom.xz)/max(.01,dot(boom.xz,boom.xz));
    vec3 gap=panelRay-boom*t;
    if(t>0. && t<1. && abs(gap.y)<.65+.94*t &&
       dot(gap.xz,gap.xz)<(.91+.64*t)*(.91+.64*t))discard;
  }`,k,dn=`
// The pavement has the same metre coordinates as the asphalt. Use the
// distance out from the kerb for the edge course, and change the field
// tiles in short runs like separately laid shop entrances.
vec3 flagstones(vec3 c, vec4 r, float fine, vec3 weather){
 float code=floor(-r.z+.5);
 float district=mod(code,16.);
 float v=abs(r.y)-floor(code/16.)*.125;
 float row=floor(r.x/7.6);
 float seed=hsh(vec2(row+sign(r.y)*13.,floor(r.w)));
 bool east=district==6.||district==7.||district==9.;
 float w=east?.23:seed<.32?.32:.46;
 vec2 uv=vec2(r.x/w,v/(east?.132:w));
 uv.x+=.5*mod(floor(uv.y),2.)*step(.29,seed);
 vec2 joints=abs(fract(uv)-.5);
 float detail=1.-smoothstep(.08,.43,max(fwidth(uv.x),fwidth(uv.y)));
 float block=hsh(floor(uv));
 float seam=smoothstep(.42,.49,max(joints.x,joints.y));
 float red=east?step(.58,seed):step(.79,seed);
 float trim=band(v-.45,.145,.55*fwidth(v));
 c*=mix(vec3(.89,.93,.99),vec3(1.06,.70,.59),red);
 c*=mix(1.,.58+.32*seed,trim);
 c*=.84+.25*seed+(.31*(block-.5)-.32*seam)*detail;
 c*=.94+.26*(fine-.5)-.25*smoothstep(.52,.77,weather.r);
 return c;
}
vec3 ironwork(vec3 c,vec2 uv){
 float bars=abs(fract(uv.x*4.2)-.5);
 float post=abs(fract(uv.x/2.5+.5)-.5);
 float horizontal=abs(abs(uv.y-.5)-.4);
 if(bars>.07 && post>.021 && horizontal>.039)discard;
 return c*(horizontal<.039?1.39:.91);
}
// For ground roads the three high bits store the parking layout.
// On decks they retain their original merge-depth meaning.
vec2 bayLayout(bool bridge) {
 float id=bridge?0.:floor(abs(vTrim.z)+.5);
 float right=id==3.?5.25:id==4.?4.25:id==2.?2.125:id==1.?2.25:0.;
 return vec2(id==2.?right:0.,right);
}
float mergeMask(){
 return 1.-smoothstep(.72,1.52,vTrim.z);
}
vec3 lanePaint(vec3 c, vec4 r, float n, float laneW, float lane, float track, float edge, float sg, bool major, float aa, float ay, float opacity){
  float lat=(lane-.5*n)*laneW, mid=abs(lat);
  bool parking=mod(floor(abs(r.z)/262144.),2.)<.5&&abs(vTrim.z)>.5;
  float trim=parking?0.:vTrim.z;
  vec2 ends=vec2(r.x,r.w-r.x);
  vec2 cuts=abs(vTrim.xy);
  vec2 gap=ends-cuts;
  bool start=gap.x<gap.y;
  float room=min(gap.x,gap.y);
  bool light=start?mod(sg,2.)>.5:sg>=2.;
  bool two=r.z<0.;
  bool arriving=start?(two&&lat<0.):(!two||lat>0.);
  float fade=min(smoothstep(0.,.83,gap.x+step(cuts.x,.5)),smoothstep(0.,.83,gap.y+step(cuts.y,.5)));
  float paint=0.;
  if(light && r.w-cuts.x-cuts.y>13.25 && (start?cuts.x:cuts.y)<15.5){
    float zebra=band(fract(lat/1.04)-.5,.236,aa)*band(room-1.9,1.43,ay);
    float stop=arriving?band(room-4.15,.19,ay):0.;
    paint=max(zebra,stop)*step(.38,edge);
    fade=smoothstep(4.35,4.65,room);
    if(arriving && (start?vTrim.x:vTrim.y)>0. && r.w-cuts.x-cuts.y>24.25 && room>6. && room<11.5){
      float v=room-6.5;
      paint=max(paint,max(band(track,.098,aa)*band(v-2.6,1.8,ay),
        band(abs(track)-v*.42,.108,aa)*band(v-.72,.72,ay)));
    }
  }
  bool center=two&&mid<laneW*.48;
  float stripe=band((fract(lane+.5)-.5)*laneW,major?.083:.069,aa);
  // Centre a gap on compatible seams. The first and last dashes across a
  // run of short graph edges then have the same length as all the others.
  float stepLen=major?10.:7.5;
  float pitch=max(.1,r.w)/max(1.,floor(r.w/stepLen+.5));
  float dash=band(mod(r.x,pitch)-.5*pitch,min(pitch*.23,stepLen*.19),ay);
  if(center){
    stripe=band(mid-(n>=4.?.135:0.),.073,aa);
    if(n>=4.)dash=1.;
  }
  if(lane<.5||lane>n-.5){
    // A long merging lane has a short broken guide on the mainline.
    float guide=band(mod(r.x,4.5)-2.25,.76,ay);
    dash=mix(major?.93:.69,guide,smoothstep(.09,.45,-trim))*(1.-smoothstep(.09,.45,trim));
  }
  if(parking && (lane<0.||lane>n)){
    // Keep arrows and repeating stripes out of the parking lanes.
    paint=light&&room<3.5?paint:0.;
    stripe=band(mid-.5*n*laneW,.061,aa)*.48;
    if(abs(vTrim.z-3.)<.5&&lane>n&&room>8.)
      stripe=max(stripe,band(mod(r.x,2.85)-1.425,.041,ay)*.29);
  }
  vec3 ink=center&&paint<.1?vec3(.83,.58,.185):vec3(.80,.79,.708);
  return mix(c,ink,max(stripe*dash*fade,paint)*opacity);
}`,er=`
uniform sampler2D uRoad;
float wetRoad,roadPool;
vec3 bulb;
float band(float d,float width,float aa){
 return (1.-smoothstep(max(0.,width-aa),width+aa,abs(d)))*min(1.,width/max(.001,aa));
}
${dn}
vec3 asphalt(vec3 c,vec4 r,float kind,vec3 mottling,float fine) {
 wetRoad=1.;
 // Perspective interpolation can put a constant half-metre length on
 // alternating sides of a floor() boundary, shredding the dashes.
 if(kind==2.)r.w=floor(2.*r.w+.5)*.5;
 float code=floor(abs(r.z)+.5);
 float hw=max(.5,mod(code,256.)*.125);
 float n=max(1.,mod(floor(code/256.),16.));
 float flags=floor(code/4096.);
 float style=mod(flags,16.);
 float sg=mod(floor(flags/16.),4.);
 bool bridge=mod(floor(flags/64.),2.)>.5;
 bool major=mod(floor(flags/128.),2.)>.5;
 bool ring=mod(floor(flags/256.),2.)>.5;
 bool alley=kind==11., junction=kind==3.;
 bool newCity=style==5.||style==6.||style==8.;
 bool rough=(style==1.||style==7.)&&!major;
 float s=r.x,lat=r.y,ed=min(s,r.w-s),mid=abs(lat),edge=hw-mid;
 vec2 uv=junction?vWP.xz:r.xy+floor(r.w+.01)*vec2(9.73,5.75);
 float aa=max(.004,.62*fwidth(lat)),ay=max(.004,.62*fwidth(s));
 vec3 grain=texture2D(uRoad,vWP.xz/17.).rgb;
 float speck=grain.b-.5;
 vec2 scuff=texture2D(uNoise,vWP.xz*.073).rg;
 // Change patch offset once per long run in a bare border of the
 // mask. Keep the short axis aligned with the alignment of the road.
 vec2 patchUV=uv/vec2(32.,22.);
 patchUV.y+=fract(floor(patchUV.x)*.381966);
 float repair=texture2D(uRoad,patchUV+.004*(scuff.xx-.5)).g;
 float exposed=smoothstep(.27,.69,mottling.g+.34*(scuff.g-.5));
 float age=bridge?.48:rough?1.25:newCity?.48:major?.68:.95;
 float blend=clamp((mottling.r-.5)*.68+(scuff.r-.5)*.37+speck*.46+(fine-.5)*.51, -.49,.53);
 c*=1.+blend*(.54+age*.46);
 c*=max(.16,1.+age*((repair-.533)*(.38+.94*exposed)-grain.r*(.18+.73*exposed)));
 if(alley&&style==7.){
   vec2 p=uv/vec2(.33,.195);
   p.x+=.5*mod(floor(p.y),2.);
   vec2 seam=abs(fract(p)-.5);
   float cut=smoothstep(.37,.49,max(seam.x,seam.y)+speck*.09);
   float stone=hsh(floor(p));
   c*=mix(1.,.84+stone*.52-cut*.38,(1.-smoothstep(.026,.13,aa)));
 }
 if(junction)return c;
 vec2 bays=bayLayout(bridge);
 float laneW=max(2.*hw-.55-bays.x-bays.y,.8)/n;
 float lane=(lat+.5*(bays.y-bays.x))/laneW+.5*n;
 float track=(fract(lane)-.5)*laneW;
 float worn=abs(abs(track)-min(.78,laneW*.27));
 c*=1.-(.19+.28*(scuff.r-.5))*(1.-smoothstep(.06,.49,worn))*(1.-smoothstep(.22,.6,aa));
 float margin=bridge?1.-smoothstep(.1,.5,abs(vTrim.z)):1.;
 c*=1.-.24*margin*(1.-smoothstep(0.,.34,edge));
 float dust=1.-smoothstep(.0,.18+scuff.r*scuff.r*(newCity||style==9.?2.9:1.42),edge+.12*speck);
 c=mix(c,vec3(.38,.267,.16)*(.53+fine*.8+speck*.42),dust*margin*smoothstep(2.,9.,ed)*(bridge?.15:newCity||rough||style==9.?.62:.33));
 // Drains have a cast rim, inset cover and cross-hatched centre.
 if(!bridge&&!major&&!ring&&ed>4.){
  float ss=s+mod(r.w*2.88,37.);float slot=floor(ss/37.);
  float jitter=fract((slot+r.w)*.618034+slot*slot*.173);
  vec2 v=vec2(mod(ss,37.)-11.-jitter*15.,lat-(hw-.86-jitter*.39)*(step(.5,fract(jitter*2.7))*2.-1.));
  float d=length(v);
  if(d<.54){
   float grate=.71+.35*step(.5,fract((v.x+v.y)*15.))*step(.5,fract((v.x-v.y)*15.))*(1.-smoothstep(.018,.064,ay));
   c=mix(c,vec3(.047,.042,.038)*grate+vec3(.10)*band(d-.335,.017,aa),
    band(d,.377,aa));
   c*=1.-.49*band(d-.293,.022,aa);
  }
 }
 if(!alley&&(!ring||bridge)&&laneW>2.05){
   float wear=clamp(.87+(scuff.r-.49)*1.5+speck*.9-.24*age,.03,1.);
   if(!major&&!bridge&&rough)wear*=smoothstep(.21,.62,scuff.g);
   c=lanePaint(c,r,n,laneW,lane,track,edge,sg,major,aa,ay,wear*(rough?.52:newCity?.94:.78));
 }
 if(bridge&&vWP.y>0.){
   float joint=mod(s+6.,28.)-18.;
   c*=1.-.52*band(joint,.057,ay)+.19*band(abs(joint)-.106,.025,ay);
   c=mix(vec3(.055,.054,.059)*(1.+blend-grain.r*.39),c,mergeMask());
 }
 // Spacing, phase, side, overhang and setbacks match the pole instances.
 if(uNight>.005&&!alley&&!ring){
    float idx=floor(s/30.);
    float pole=idx*30.+15.;
    float signSide=bridge?1.:mod(idx,2.)*2.-1.;
    vec2 d=vec2(s-pole,lat-signSide*(hw-(newCity?2.25:1.52)));
    if(hw>6.2)d.y=mid-hw+2.25;
    roadPool=exp(-dot(d,d)*(newCity?.012:.016))*step(pole+3.,r.w);
 }
 return c;
}`,tr=`
if(uNight>.005){
 float fill=k==3.?.34:k==11.?.32:k==2.?.27:k==1.?.46:.18;
 totalEmissiveRadiance+=diffuseColor.rgb*bulb*(fill+3.3*roadPool)*uNight;
}`,nr=`
// The bore is lit by pairs of sealed linear luminaires. These surfaces are
// opaque even at night. Evaluate the light pool in the same coordinates as
// the fixtures so curves, short tubes and different widths all line up.
if(k>=13.){
 float s=vR.x,y=vR.y;
 float aa=max(.003,fwidth(s)*.58),ab=max(.003,fwidth(y)*.58);
 float phase=mod(s+4.,8.)-4.;
 float pool=.66+.34*cos(phase*.785398);
 if(k==13.){
   float tile=band(mod(s+.3,.6)-.3,.007,aa)+band(mod(y+.15,.3)-.15,.007,ab);
   float seam=band(mod(s+2.,4.)-2.,.018,aa);
   vec3 wall=vec3(.50,.48,.405);
   if(y<.62) wall=vec3(.12,.115,.10);
   else if(abs(y-1.38)<.23)wall=vec3(.019,.10,.19);
   else if(abs(y-1.05)<.044)wall=vec3(.93,.48,.063);
   wall*=1.-.23*tile-.35*seam;
   wall*=.80+.25*nz.r+.19*texture2D(uNoise,vec2(s*.29,y*.041)).b;
   wall*=mix(.39,1.,smoothstep(.25,1.7,y));
   float marker=band(phase,.13,aa)*band(y-.46,.08,ab);
   wall=mix(wall,vec3(1.,.47,.04),marker);
   if(vR.z>.5){
     wall*=vec3(.81,.78,.69)*(.31+pool*(.52+.28*smoothstep(1.,4.,y)));
     wall+=vec3(.32,.26,.17)*exp(-abs(y-4.75)*2.-abs(phase)*.92);
     float box=band(mod(s+21.,42.)-21.,.38,aa)*band(y-1.55,.59,ab);
     vec2 door=abs(vec2(mod(s+21.,42.)-21.,y-1.55));
     vec3 extinguisher=vec3(.49,.025,.012);
     if(door.x<.29&&door.y<.44)extinguisher=vec3(.074,.024,.018);
     if(door.x<.11&&door.y<.28)extinguisher=vec3(.86,.075,.026);
     if(door.x<.15&&abs(y-1.70)<.058)extinguisher=vec3(.84,.8,.65);
     wall=mix(wall,extinguisher,box);
   }else wall*=mix(1.05,.29,uNight);
   outgoingLight=wall;
 }else if(k==14.){
   float u=abs(y)-vR.z*.62;
   float rib=band(mod(s+2.,4.)-2.,.04,aa);
   vec3 roof=vec3(.082,.072,.057)*(1.-rib*.55)*(.65+nz.b*.49);
   roof*=1.-.58*band(abs(u)-.35,.059,ab);
   float fixture=band(u,.198,ab)*band(phase,1.42,aa);
   float lens=band(u,.126,ab)*band(phase,1.31,aa);
   roof=mix(roof,vec3(.018),fixture);
   outgoingLight=roof+vec3(1.,.79,.51)*(lens*3.5+.39*exp(-abs(u)*1.7-max(0.,abs(phase)-.9)*1.5));
 }else if(vR.z<.21){
   outgoingLight=mix(vec3(.025),vec3(.97,.56,.066),step(.5,fract(y*1.27+vR.z*1.6)));
 }
}
if(k==2.&&vWP.y<-.05){
 float dark=smoothstep(0.,5.45,-vWP.y);
 float light=.69+.31*cos(vR.x*.785398);
 outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(1.18,1.04,.86)*(.59+light*.73),dark);
}
if(wetRoad>.5&&vWP.y>-.3){
 vec3 look=normalize(vWP-cameraPosition);
 float angle=1.-clamp(-look.y,0.,1.);
 float w=clamp(uWet*1.35,0.,1.);
 float pd=smoothstep(.25,.85,puddle);
 float fresnel=.12+.88*pow(angle,3.);
 vec3 reflected=mix(uFogA*uFogA,uSkyTop*uSkyTop,.21)*.86;
 float streak=texture2D(uNoise,vWP.xz*vec2(.18,.027)).g;
 if(w>.01){
   // Ripples break up the sky reflection without moving the puddle edge.
   vec2 wind=uTime*vec2(.039,-.065);
   float ripple=texture2D(uNoise,vWP.xz*.36+wind).r-texture2D(uNoise,vWP.zx*.23-wind).r;
   reflected*=.87+clamp(ripple,-.44,.44)*.43;
   pd*=.81+.19*streak;
 }
 reflected+=bulb*uNight*(.07+roadPool*(.38+.62*streak));
 outgoingLight=mix(outgoingLight,mix(outgoingLight*.49,reflected,fresnel*(.15+.73*pd)),w);
 float sp=pow(max(dot(reflect(look,vec3(0.,1.,0.)),uSun),0.),36.);
 outgoingLight+=vec3(1.,.79,.51)*sp*(1.-uNight)*(.055+w*(.11+.76*pd));
}`,rr=`
uniform sampler2D uRoad;
float wetRoad,roadPool;
vec3 bulb;
float band(float d,float w,float aa){
  return (1.-smoothstep(max(0.,w-aa),w+aa,abs(d)))*min(1.,w/max(.001,aa));
}
${dn}
vec3 asphalt(vec3 c,vec4 r,float kind,vec3 mottling,float fine){
  wetRoad=1.;
 // Perspective interpolation can put a constant half-metre length on
 // alternating sides of a floor() boundary, shredding the dashes.
 if(kind==2.)r.w=floor(2.*r.w+.5)*.5;
  vec3 grain=texture2D(uRoad,vWP.xz/17.).rgb;
  c*=max(.25,.83+.32*mottling.r+.34*(fine-.5)+(.31+.55*mottling.b)*(grain.g-.53)-grain.r*(.17+.71*mottling.g));
  if(kind==3.)return c;
  float code=floor(abs(r.z)+.5);
  float hw=max(.5,mod(code,256.)*.125), n=max(1.,mod(floor(code/256.),16.));
  float flags=floor(code/4096.), style=mod(flags,16.), sg=mod(floor(flags/16.),4.);
  bool bridge=mod(floor(flags/64.),2.)>.5, ring=mod(floor(flags/256.),2.)>.5;
  bool modern=style==5.||style==6.||style==8.;
  float s=r.x, lat=r.y, edge=hw-abs(lat), end=min(s,r.w-s);
  float aa=max(.005,.6*fwidth(lat)), ay=max(.005,.6*fwidth(s));
  vec2 bays=bayLayout(bridge);
  float width=max(2.*hw-.55-bays.x-bays.y,.8)/n, lane=(lat+.5*(bays.y-bays.x))/width+.5*n;
  float track=abs(fract(lane)-.5)*width;
  c*=.86+.14*smoothstep(.08,.47,abs(track-.76));
  c=mix(c,vec3(.32,.236,.156),(.47-.28*grain.b)*(1.-smoothstep(0.,.68,edge))*smoothstep(2.,7.,end));
  if(kind==11.||(ring&&!bridge))return c;
  if(width>2.05){
    bool major=mod(floor(flags/128.),2.)>.5;
    c=lanePaint(c,r,n,width,lane,track,edge,sg,major,aa,ay,.37+.39*grain.b);
  }
  if(bridge)c=mix(vec3(.055,.054,.059)*(.83+.32*mottling.r+.34*(fine-.5)-grain.r*.5),c,mergeMask());
  if(uNight>.005){
    float i=floor(s/30.), pole=i*30.+15.;
    float side=bridge?1.:mod(i,2.)*2.-1.;
    vec2 d=vec2(s-pole,hw>6.2?abs(lat)-hw+2.25:lat-side*(hw-(modern?2.25:1.52)));
    roadPool=exp(-dot(d,d)*.015)*step(pole+3.,r.w);
  }
  return c;
}`,ir=`
if(uWet>.01&&wetRoad>.5){
  float grazing=1.-clamp(normalize(cameraPosition-vWP).y,0.,1.);
  vec3 reflection=uFogA*uFogA*.62+bulb*uNight*(.07+roadPool*.68);
  outgoingLight=mix(outgoingLight,outgoingLight*.51+reflection*grazing*grazing*(.23+.77*puddle),uWet);
}`,ar={uStroke:{value:new Float32Array(4)},uWear:{value:new Float32Array(4)}},or=`
  if(aRig.w>0.){
    int corner=(aRig.x>0.?0:2)+(aRig.z>0.?1:0);
    float offset=uStroke[corner];
    bool frontTrike=iRide.w==8.&&aRig.z==0.;
    if(frontTrike)offset=.5*(uStroke.x+uStroke.y);
    if((uWear.y>0.||uWear.z>0.)&&(corner==int(uWear.x)||(frontTrike&&uWear.x<2.))){
      float compression=max(.0,.055*uWear.y-transformed.y);
      transformed.y+=compression;
      transformed.z+=sign(position.z-aRig.z)*compression*.36+
           uWear.z*.027*sin(iDyn.x)*(transformed.y-aRig.y)*3.;
    }
    transformed.y+=clamp(offset,-.17,.18);
  }else if(aP.w==20.){
    // Keep the inboard end fixed to the floor on every wheelbase.
    transformed.y-=uWear.w*(.13+.013*sin(uTime*28.))*clamp((-position.x-1./aRig.x+.36)/.40,0.,1.);
  }
`,sr=`
  float family=iRide.w;
  if(aP.w==3.||aP.w==4.){
    vec3 localEye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
    vec3 sight=normalize((localEye-instanceMatrix[3].xyz)*mat3(instanceMatrix)-position);
    vP.x=aP.w==4.?sight.z*sign(position.x):-sight.x;
    vP.y=sight.y;
    vP.z=0.;
    if(dot(iDmg,vec4(1.))>.01){
      // Keep impact coordinates stable all the way across a pane.
      bool wind=aP.w==4.;
      bool positive=wind?position.x>0.:position.z>0.;
      float hit=wind?(positive?iDmg.x:iDmg.y):(positive?iDmg.w:iDmg.z);
      float offset=wind?(positive?iDent.x:iDent.y):(positive?iDent.w:iDent.z);
      vP.z=hit*(.53+.47*(1.-smoothstep(.12,1.3,abs((wind?position.z:position.x*.67)-offset))));
    }
  }
  if(iDyn.w>.32&&aP.w==7.&&aRig.w>0.&&
     (family==1.||family==2.||family==14.||family==3.||family==15.)){
    // Share steel and alloy designs across the same fleet. Never remap
    // wheels the player bought, or the upright spare on the rear gate.
    float style=family==3.||family==15.?2.:1.;
    float target=iDyn.w>.68?2.:0.;
    vUvCar+=vec2(mod(target,2.)-mod(style,2.),floor(target*.5)-floor(style*.5))*220./vec2(2560.,2240.);
  }
  if(iDyn.w>.32&&aRig.w==0.){
    bool cab=aP.w==3.||aP.w==4.||(aP.w==0.&&position.y>1.1);
    if(family==0.&&iDyn.w>.73&&cab&&position.y>.8){
      // Extended cargo bay on the old estate. The three-box boot below
      // it becomes the parcel shelf and the rear pane stands almost upright.
      float aft=clamp((-position.x-.54)*1.98,0.,1.);
      transformed.x-=aft*(.52+.29*smoothstep(.94,1.36,position.y));
      transformed.y+=aft*.063*smoothstep(.94,1.36,position.y);
      if(aP.w==3.)vUvCar=uv+vec2(.8,.2);
    }else if(family==1.||family==14.||family==2.||family==15.||family==3.){
      float upper=smoothstep(family==3.?1.09:.985,1.44,position.y);
      float rake=iDyn.w>.68?1.:-.61;
      transformed.x+=rake*upper*(.065-position.x*.177);
      transformed.y-=upper*rake*(family==3.?.091:.049);
      transformed.z-=rake*upper*position.z*.053;
    }
  }
`,cr=`
  float endSkew=q.x>0.?iZone.x:iZone.y;
  float sideSkew=q.z>0.?iZone.w:iZone.z;
  float endCentre=q.x>0.?iDent.x:iDent.y;
  float sideCentre=q.z>0.?iDent.w:iDent.z;
  float flank=smoothstep(-.47,.47,q.z);
  float fore=smoothstep(-.42,.42,q.x);
  float focus=1.-smoothstep(.08,.87,abs(q.z-endCentre));
  float dent=1.-smoothstep(.045,.78,abs(q.x-sideCentre));
  endHit*=1.-.92*abs(endSkew)*(endSkew>0.?1.-flank:flank)/max(.01,q.x>0.?iDmg.x:iDmg.y);
  sideHit*=1.-.91*abs(sideSkew)*(sideSkew>0.?fore:1.-fore)/max(.01,q.z>0.?iDmg.w:iDmg.z);
  endHit*=.62+.38*focus;
  sideHit*=.46+.54*dent;
  crush=max(endHit,sideHit)*(1.-.65*smoothstep(.54,.99,q.y));
  float crease=sin(q.x*39.+q.z*4.4+endCentre*2.2);
  float hinge=smoothstep(.29,.59,q.y)*(1.-smoothstep(.61,.9,q.y));
  float fold=sin(q.y*16.+q.z*3.4+q.x*1.6+endCentre*2.);
  transformed.x-=sign(q.x)*endHit*(.348+.065*fold+.045*focus)*(1.-.54*smoothstep(.61,.92,q.y));
  transformed.z-=sign(q.z)*sideHit*(.14+.12*smoothstep(.17,.65,q.y)+.042*sin(q.x*15.+q.y*5.));
  transformed.y+=endHit*(.054+.109*crease)*hinge+crush*(.036*fold+.012);
  if(aP.w==11.){
    float loose=smoothstep(.28,.84,endHit);
    transformed.x+=sign(q.x)*(.066*endHit+.115*loose);
    transformed.y-=endHit*(.057+.097*focus)+loose*(.082-.042*cos(6.*q.z));
  }
  if(aP.w==15.)transformed.x+=sign(q.x)*.095*endHit;
  if(aP.w==5.||aP.w==6.||aP.w==8.||aP.w==9.||aP.w==16.||aP.w==17.)
    transformed.x+=sign(q.x)*.038*endHit;
`,lr=`
  if(pk==1.&&abs(vP.g-4.)<.5&&vBody.y<.87){
    // Blue skirts on some white shared vans, with the gold coachline
    // wrapping across both ends. Keep the door seams and body pressings.
    if(vWear.y>.56)c=mix(c,vec3(.019,.11,.26),.93);
    if(vWear.y>.56&&vBody.y>.848)c=vec3(.88,.56,.18);
  }
  if(vWear.x>.76 && pk==1. && vBody.z<-.54 && vBody.y<.91){
    float model=floor(vP.g+.5);
    bool vintage=model==0.||model==12.;
    float width=vintage?1.:model==14.||model==2.?1.02:1.12;
    if((vintage||model==1.||model==2.||model==14.||model==11.)&&
        vBody.x> -width && vBody.x<(vintage||model==14.||model==2.?-.2:-.22))
      c=mix(c,vWear.y>.45?vec3(.21,.26,.29):vec3(.55,.494,.386),.61);
  }
`,ur=`
  if((pk==3.||pk==4.)&&ink.a>.85){
    vec2 pane=mod(vUvCar,vec2(.2))*vec2(2560.,2240.);
    bool endPane=pk==4.;
    vec2 unit=endPane?(pane-vec2(pane.x>256.?259.:3.,295.))/vec2(250.,92.):
                      (pane-vec2(3.,3.))/vec2(506.,174.);
    vec2 border=min(unit,1.-unit);
    float inset=endPane?smoothstep(.05,.14,min(border.x,border.y*.53)):
        smoothstep(.028,.16,ink.b)*smoothstep(.036,.13,border.x);
    if(inset>.03&&distance(vWP,cameraPosition)<24.){
      vec2 delta=vec2(vP.x,vP.y)*vec2(endPane?19.:10.,-5.)/vec2(2560.,2240.);
      vec4 inside=texture2D(uCar,vUvCar+delta);
      ink.rgb=mix(ink.rgb,inside.rgb,inset*inside.a*.92);
    }
    // The swept paths cut through mineral dust, leaving the unswept
    // corners and the strip just above the scuttle visibly duller.
    if(endPane&&pane.x<256.&&vWear.x>.1){
      vec2 arc=vec2(unit.x*1.66,unit.y);
      float circle=min(length(arc-vec2(.49,1.04)),length(arc-vec2(1.14,1.04)));
      float film=smoothstep(.75,.767,circle)+smoothstep(.87,.91,unit.y);
      ink.rgb=mix(ink.rgb,vec3(.43,.32,.19),vWear.x*.43*min(1.,film)*inset);
    }
    if(vP.z>.29){
      // A fracture mask is shared by every panel, in a spare atlas cell.
      vec2 cut=endPane?unit:fract(unit*vec2(3.35,3.08)+vec2(.12,.76));
      vec2 uvBreak=(vec2(2051.,632.)+cut*vec2(250.,104.))/vec2(2560.,2240.);
      vec3 shards=texture2D(uCar,uvBreak).rgb;
      float edge=length((cut-.5)*vec2(1.47,1.78));
      float chip=hsh(floor(cut*vec2(63.,24.)));
      if(vP.z>.71+.086*chip&&shards.g<.36&&edge<.73+.15*chip)discard;
      ink.rgb=mix(ink.rgb,vec3(.74,.84,.85),smoothstep(.29,.58,vP.z)*shards.r);
      gloss*=1.-.59*vP.z;
    }
  }
`,dr=`
  if(gloss>.0 && glass<.2){
    float fade=vWear.x*vWear.x*smoothstep(.61,1.22,vBody.y);
    c=mix(c,vec3(.66,.61,.51),fade*.19);
    gloss*=1.-fade*.46;
    if(vWear.x>.67 && vBody.y<.68){
      float scale=texture2D(uNoise,(vBody.xz+vBody.y*vec2(.28,.72))*.83).b;
      float rust=smoothstep(.79,.9,scale+.24*dust+.21*vWear.x-.41*vBody.y);
      c=mix(c,vec3(.141,.052,.021)*(.6+dust),rust*smoothstep(.67,.93,vWear.x));
    }
    if(pk==1.&&abs(vBody.z)>.59&&vBody.y<.88&&(damage>.106||vWear.x>.49)){
      float scrape=vBody.y-.48-.06*vWear.y+.022*vBody.x+.007*sin(vBody.x*13.)+.058*(dust-.5);
      float scratch=abs(fract(scrape*65.)-.5);
      float flake=texture2D(uNoise,vec2(vBody.x*.17,vBody.y*2.4)).b;
      float mask=(1.-smoothstep(.008,.044+.117*damage,abs(scrape)))*
        smoothstep(.41,.67,flake+.37*damage-.58*scratch);
      c=mix(c,mix(vec3(.09,.072,.05),vec3(.56,.52,.46),step(.43,flake)),mask);
      gloss*=1.-mask;
    }
  }
`,ei=`
  if(pk==16.||pk==17.){
    c=texture2D(uCar,vUvCar).rgb;
    c*=pk==16.?.79:.52;
  }
  if(pk==7.)gloss=.29*smoothstep(.04,.4,c.r);
  if((pk==2.||pk==11.||pk==20.)&&c.r>.45&&abs(c.b-c.r)<.083&&vP.r<.7)gloss=1.66;
  if(pk==6.||pk==8.||pk==9.||pk==16.||pk==17.){
    gloss=.57*(1.-damage);
    if(pk==6.)c*=.78;
    if(pk==8.)c*=vec3(1.07,.78,.79);
    if(damage>.31){
      float shard=texture2D(uNoise,vBody.zy*vec2(1.7,1.4)).b;
      if(damage>.67+shard*.14)discard;
      c*=1.-smoothstep(.31,.64,damage)*.94;
    }
    if(vWear.x>.58&&vBody.z<-.16&&vBody.x<0.){
      float tape=abs(abs(vBody.z)-.51+.27*(vBody.y-.62));
      if(tape<.026){ c=vec3(.09,.076,.063);gloss=.09; }
    }
  }
  if(pk==15.)c*=1.-damage*.34;
  if(pk==18.)c=vec3(.025,.023,.022);
  if(pk==19.&&vS.w<.5)discard;
`,ti=`
  if(pk==16.&&vS.x<-.5)totalEmissiveRadiance+=vec3(.87,.91,1.)*on*2.54;
  if(pk==17.)totalEmissiveRadiance+=vec3(1.,.007,.002)*max(vS.x,0.)*on*2.57;
  if(pk==15.&&vBody.x<0.)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.54,.41,.26)*on*uNight;
`,ni=`
  if(damage>.035){
    vec3 face=normalize(cross(dFdx(vWP),dFdy(vWP)));
    n=normalize(mix(n,face,.82*smoothstep(.035,.72,damage)));
    r=reflect(vd,n);
    outgoingLight*=1.+.48*damage*clamp(dot(n-vN2,uSun),-.9,1.);
  }
  float fr=pow(clamp(1.-dot(-vd,n),0.,1.),3.);
  float chrome=step(1.24,gloss);
  float g=(.047+.083*glass+.28*fr+uWet*.055+.31*chrome)*gloss;
  if(glass<.1&&chrome<.5)g*=.8+.34*vWear.y;
  vec3 env=mix(uFogA*uFogA*.73,uSkyTop*uSkyTop,smoothstep(.015,.91,r.y));
  env=mix(env,vec3(dot(env,vec3(.33,.55,.12))),glass*.46);
  vec3 street=vec3(.056,.048,.042)*(1.-uNight*.9);
  if(r.y<.73&&r.y>-.38&&distance(cameraPosition,vWP)<31.){
    vec2 ray=vWP.xz*.081+r.xz*3.1;
    float lot=ray.x+ray.y*.79;
    float roof=hsh(vec2(floor(lot),4.));
    float edge=.108+.51*roof;
    vec2 grid=vec2(lot*6.,(r.y+vWP.y*.018)*12.);
    vec2 window=abs(fract(grid)-.5);
    float opening=(1.-smoothstep(.18,.27,window.x))*(1.-smoothstep(.16,.31,window.y));
    float light=step(.77,hsh(floor(grid)))*uNight;
    vec3 facade=mix(vec3(.102,.088,.074),vec3(.293,.247,.18),roof)*(1.-uNight*.922);
    facade=mix(facade,vec3(.028,.041,.049)+light*vec3(.72,.397,.19),opening*.74);
    float blur=mix(.15,.032,max(glass,chrome));
    street=mix(street,facade,smoothstep(-.11,.07,r.y));
    env=mix(street,env,smoothstep(edge-blur,edge+blur,r.y));
  }else if(r.y<0.)env=street;
  outgoingLight*=1.-.26*chrome;
  outgoingLight*=mix(vec3(1.),vec3(1.07,1.,.83),glass);
  outgoingLight=mix(outgoingLight,env,clamp(g,0.,.94));
  float sun=pow(max(dot(r,uSun),0.),94.+glass*96.);
  outgoingLight+=vec3(1.,.88,.71)*sun*(1.-uNight)*gloss*(.42+.13*glass)*(1.-.84*uWeather.x);
`,A=`#12171c`,j=`#b4bcc1`,M=`#fcf5de`;function N(e,t,n,r,i,a,o=0){e.fillStyle=t,o?(e.beginPath(),e.roundRect(n,r,i,a,o),e.fill()):e.fillRect(n,r,i,a)}function P(e,t,n,r,i,a=i){e.fillStyle=t,e.beginPath(),e.ellipse(n,r,i,a,0,0,2*Math.PI),e.fill()}function F(e,t,n,...r){e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()}function I(e,t,n,...r){let i=e.createLinearGradient(0,t,0,t+n);return r.forEach((e,t)=>i.addColorStop(t/(r.length-1),e)),i}function L(e,t,n,r,i,a,o){e.font=`bold `+a+`px "Readex Pro Variable", sans-serif`,e.fillStyle=t,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,r,i,o)}function R(e,t,n){e.save(),e.translate(t[0],t[1]),e.beginPath(),e.rect(-1,-1,t[2]+2,t[3]+2),e.clip(),n(t[2],t[3]),e.restore()}var ri={taxi:[`تاكسي`,`TAXI`],taxiold:[`تاكسي`,`TAXI`],bus:[`العتبة  ٣٥٥`,`ATABA 355`],coaster:[`رمسيس`,`RAMSES`],school:[`مدارس`,`SCHOOL BUS`],micro:[`الجيزة - رمسيس`,`GIZA – RAMSES`],suzuki:[`الموقف`,`TERMINUS`],ambulance:[`إسعاف`,`AMBULANCE`],police:[`شرطة`,`POLICE`],truck:[`يا مسهّل`,`MAKE IT EASY`],van:[`نقل سريع`,`EXPRESS`],moto:[`في السكة`,`ON THE WAY`],tuktuk:[`رزقنا على الله`,`GOD PROVIDES`],pickup:[`ربنا يستر`,`GOD PROTECT US`]};function ii(e,t,n,r){let[i,a]=ri[t]||[`القاهرة`,`CAIRO`],o=t===`school`,s=t===`taxi`||t===`taxiold`,c=s||o?`#ffc22f`:t===`ambulance`?`#ae2521`:t===`police`?`#123763`:A,l=s||o?A:t===`bus`?`#ffb230`:M;N(e,c,-1,-1,n+2,r+2),s?(N(e,I(e,0,r,`#fff4b9`,`#ffcc3d`,`#eca314`),0,0,n,r),N(e,`#321c09`,n*.477,9,2,r-18),L(e,l,i,n*.72,r*.44,r*.73,n*.45),L(e,l,a,n*.24,r*.53,r*.63,n*.42)):(L(e,l,i,n/2,r*.29,r*.56,n*.9),L(e,l,a,n/2,r*.79,r*.37,n*.93))}function ai(e,t,n){let r=[`taxi`,`taxiold`,`micro`,`suzuki`].includes(t)?`#ee7224`:[`pickup`,`truck`,`van`].includes(t)?`#b52c1e`:t===`police`?`#25448c`:`#008cca`;N(e,A,-1,-1,148,52),N(e,I(e,3,44,`#a8a8a2`,`#fffdf3`,`#e4e3da`),3,3,140,44,2),F(e,`#74736f`,1,5,44,141,44),N(e,r,3,3,140,16),L(e,`white`,`مصر`,113,9,14,44),L(e,`white`,`EGYPT`,34,11,13,60),F(e,A,2,72,19,72,47);let i=String(100+(38+n*37)%900).replace(/\d/g,e=>`٠١٢٣٤٥٦٧٨٩`[+e]);e.direction=`rtl`,L(e,A,i,36,33,28,56),L(e,A,[`س ط ب`,`و ج ن`,`ر م ع`,`ن ف ق`,`ل د ص`][n%5],107,32,26,60);for(let t of[9,137])P(e,`#403e3d`,t,27,2.7),P(e,`#c7c7c2`,t,26,1.65)}function z(e,t,n,r,i,a=!1){if(P(e,[`#29323b`,`#475567`,`#4f4542`,`#76746c`][i%4],t,n+2.32*r,r*1.86,r*1.58),N(e,`#5d4638`,t-r*.47,n,r*.94,r*1.44),P(e,`#171c20`,t,n-r*.24,r*.93,r*1.15),P(e,a?`#a07254`:`#77523c`,t+r*.25,n+r*.07,r*.76,r*.99),P(e,`#17191f`,t,n-r*.63,r*.94,r*.59),!a)P(e,`#17191f`,t-r*.41,n-r*.17,r*.54,r*.9);else{for(let i of[-1,1])P(e,`#241c1c`,t+r*(.21+i*.34),n-r*.05,r*.25,r*.16);F(e,`#452f28`,r*.14,t-r*.09,n+r*.51,t+r*.52,n+r*.51),F(e,`#b59a80`,r*.08,t+r*.11,n+r*.08,t+r*.15,n+r*.33)}}function oi(e,t,n,r,i=!1){let a=D[t],o=a.L>6,s=a.H>=1.8&&t!==`jeep`,c=a.look===`old`,l=e=>(e/a.L+.5)*n,u=e=>r*(1-e/a.H),d=n/a.L,f=u(it(a.belt,0)),p=l(a.roof[0][0]),m=l(a.roof.at(-1)[0]);t===`taxiold`&&(N(e,M,-1,0,l(-1.02),r),N(e,M,l(.77),0,n,r)),N(e,I(e,f,r-f,`#17100a30`,`#ffffff1a`,`#16100a08`,`#24180f53`,`#281d1688`),-1,f,n+2,r-f);let h=u(a.clr+.06);if(F(e,`#19191a99`,2,0,h,n,h),c||t===`verna`||t===`jeep`||s){let t=u((it(a.belt,0)+a.clr)*.52);N(e,A,0,t,n,c?3:5),N(e,c?j:`#797c80`,0,t,n,1.4)}if(t===`van`||t===`ambulance`)for(let[t,r]of[[.04,.315],[.331,.603]]){let i=n*t,a=f*.236,o=n*(r-t),s=f*.67;N(e,`#16191840`,i,a,o,s,7),N(e,`#fff9e887`,i+1,a+2,o-2,s-2,6),e.clearRect(i+2,a+3,o-4,s-5)}if(!s){let t=u(.563);F(e,`#1416164d`,1.7,l(a.rx+.376),t+3,l(a.fx-.318),t),F(e,`#fffee43e`,1,l(a.rx+.376),t+4,l(a.fx-.318),t+1),c&&F(e,`#eeeece9c`,1,0,f+7,n,f+7)}if(t===`taxiold`){for(let t of[-.69,.34]){let n=u(.73);N(e,`#c4ccbe`,l(t)-15,n-5,30,10,5),N(e,`#102c36`,l(t)-14,n-4,28,8,4),L(e,M,`٧٤  74`,l(t),n,7,23)}for(let t of[-.68,.22])F(e,`#aaa597`,1.1,l(t)-1,f+18,l(t)+31,f+17)}if(t===`taxi`){let t=n/77,r=u(.812);N(e,`#fffdf4`,0,r,n,9);for(let n=0;n<77;n++)N(e,A,n*t,r+n%2*4.5,t+.2,4.5);F(e,A,1,0,r-1,n,r-1),F(e,A,1,0,r+10,n,r+10)}if((t===`coaster`||t===`bus`||t===`suzuki`)&&(N(e,t===`bus`?`#f3ecda`:`#185986`,0,f+(t===`bus`?4:27),n,t===`bus`?21:r-f-27),F(e,`#d2cebe`,1.7,0,f+27,n,f+27)),t===`bus`||t===`micro`||t===`suzuki`||t===`coaster`){let r=f+10;F(e,t===`micro`?`#185695`:M,9,0,r+21,n*.32,r+21,n*.45,r+4,n,r+4),F(e,t===`bus`?`#fead39`:`#dd7330`,2.5,0,r+13,n*.32,r+13,n*.45,r-3,n,r-3)}if(t===`ambulance`||t===`police`||t===`school`){let r=t===`ambulance`?`#13457d`:t===`police`?`#143f6d`:A;N(e,r,0,f+13,n,14),N(e,r,0,f+7,n,3),t===`ambulance`&&(N(e,`#f9eaab`,0,0,n*.61,f+4),P(e,`#bd2823`,n*.29,f*.57,26),P(e,`#f9eaab`,n*.29+8,f*.57,22))}let g=a.roof,_=l(g[1][0])+5,S=l(g.at(-2)[0])-4,y=u(Math.min(g[1][1],g.at(-2)[1]))+4,b=t===`van`||t===`ambulance`,x=e=>u(it(a.belt,(e/n-.5)*a.L))-(s?5:3),v=b?l(.63):p+(c?11:s?8:20),C=m-(s?11:20);e.save(),e.beginPath(),e.moveTo(v,x(v)),i||t===`suzuki`?(e.lineTo(v,y+9),e.quadraticCurveTo(v,y,v+9,y)):(e.lineTo(b?v:_,y+3),e.quadraticCurveTo(b?v+6:_+14,y-5,((b?v:_)+S)/2,y-6)),e.lineTo(S,y),e.lineTo(C,x(C)),e.closePath(),e.lineJoin=`round`,e.strokeStyle=c||t===`lux`?j:`#302e2c`,e.lineWidth=c?8:6,e.stroke(),e.strokeStyle=A,e.lineWidth=4,e.stroke(),e.clip(),N(e,I(e,y,f-y,`#192129`,`#37413f`,`#8c8981`,`#302b27`),0,0,n,r),N(e,`#13161ba6`,v,y-8,C-v,15),F(e,`#151c24`,3,v,f-6,C,f-6);let w=a.pil.map(l).sort((e,t)=>e-t),T=0;for(let t of[...w,C]){let i=T?w[T-1]:v;if(t>i){let o=i+(t-i)*(a.look===`cab`?.52:.4),c=Math.min((t-i)*.182,(f-y)*.18*(a.H*n)/(r*a.L),.13*d),l=c*(r*a.L)/(a.H*n);N(e,`#21282e`,o-c*1.8,f-l*1.65,c*2.3,l*2,4),N(e,`#242b32`,o-c*1.48,f-l*3,c*1.45,l*1.6,4),(t===C||s&&T%3!=0)&&(e.save(),e.translate(o+c*.48,y+(f-y)*(.434+T%3*.052)),e.scale(1,r*a.L/(a.H*n)),z(e,0,0,c,T),t===C&&(P(e,`#191c1f`,c*.73,0,c*.13),F(e,`#46464a`,c*.48,0,c*1.77,c*1.34,c*2.35,c*2.1,c*1.93),P(e,`#a77557`,c*2.21,c*1.9,c*.35),F(e,`#0f1419`,c*.24,c*1.97,c*1.5,c*2.87,c*2.98),F(e,`#191919`,c*.18,-c*.68,c*.78,c*.58,c*2.99)),T%3==1&&s&&t!==C&&(P(e,`#68596a`,-c*.34,0,c*.95,c*1.46),P(e,`#6c6273`,-c*.43,c*1.27,c*1.14,c*.83)),e.restore())}T++}for(let t of w)N(e,A,t-5,y-15,10,r),F(e,`#abb4bc56`,1.3,t+4,y-2,t+4,f-5),c&&N(e,j,t-1,y-15,2,r),s&&N(e,`#151e29ba`,t,y+10,n*.3,1.6);if(t===`suzuki`){for(let t of w)N(e,`#1a2026`,t-11,y,22,f-y),N(e,`#d5d7d3`,t-7,y,14,f-y);F(e,`#1c2327`,3,v+78,y,v+78,f),F(e,`#1c2327`,3,w[0]+62,y,w[0]+62,f)}if(i&&(F(e,A,5,_+11,y-6,_+11,f),F(e,j,2,_+11,y-6,_+11,f)),t===`micro`)for(let t of w)N(e,`#552f27`,t-9,y+1,6,f-y-8),F(e,`#c28962`,1,t-8,y+2,t-6,f-8),N(e,`#deb65e`,t-10,y+(f-y)*.64,8,2.5);!s&&!c&&F(e,A,3,v+25,x(v),_+9,y);for(let t=0;t<4;t++)F(e,`#c3e9ff0b`,12+t*4,t*153+10,f,t*153+60,0);c&&F(e,j,2.2,C-22,x(C),S-2,y),N(e,I(e,y,f-y,`#10161d81`,`#42666612`,`#101f2a59`),0,0,n,r),e.restore(),F(e,c||t===`lux`?j:A,2,v,x(v)+2,C,x(C)+2);for(let[n,r]of a.doors.entries()){let i=l(r),u=n===a.doors.length-1&&!s?10:0;if(F(e,`#1c1817cc`,1.6,i,x(i)+3,i,h-16,i+u,h),F(e,`#ffffff5e`,.85,i+1.6,x(i)+3,i+1.6,h-16),n&&(!o||n%2)){let n=Math.max(10,d*.16),r=i+n*.34,a=x(i)+10;N(e,`#18191aca`,r-1,a,n+2,5,2),N(e,c||t===`lux`?j:`#a3a5a4`,r,a,n,2.4,1)}}if(!s&&t!==`taxi`&&t!==`taxiold`){let t=l(a.rx-.41),n=u(a.r*2+.128);N(e,`#31261d87`,t-10,n-8,19,15,4),e.clearRect(t-8,n-6,15,11),F(e,`#ffffff54`,1,t-7,n+8,t+6,n+8)}if(o){for(let t=1;t<=6;t++){let n=56+t*53;F(e,`#18161c9c`,1.1,n,f+4,n,h+1),N(e,`#373539`,n+14,f+6,10,3,1)}for(let t=0;t<4;t++)N(e,`#ff9a1c`,12+t*151,h-8,6,4,1)}if(t===`pickup`||t===`truck`||t===`police`)for(let t=0;t<3;t++)F(e,t===0?`#9d2225`:t===1?`#ce7e24`:M,3,4,f+14+t*3,213,f+14+t*3,308,f+24+t*2,480,f+24+t*2);if(s&&!o&&a.pil.length&&F(e,`#25282a`,2,12,f+2,l(-.48),f+2),o){for(let t=0;t<6;t++)F(e,A,1.5,4,f+5+t*3,51,f+5+t*3);for(let t=0;t<a.doors.length;t+=2){let n=l(a.doors[t+1]),r=l(a.doors[t]);N(e,A,n,y,r-n,h-y);for(let t=0;t<2;t++)N(e,I(e,y,h-y,`#1a2830`,`#657d89`,`#16222e`),n+3+t*(r-n)/2,y+3,(r-n)/2-6,h-y-12,3)}}for(let n of[a.fx,a.rx])Math.abs(n)<a.L/2&&(e.beginPath(),e.ellipse(l(n),u(a.r),d*a.r*1.15,r/a.H*a.r*1.15,0,Math.PI,Math.PI*2),e.strokeStyle=t===`suv`||t===`jeep`?A:`#30231f69`,e.lineWidth=t===`suv`||t===`jeep`?9:3,e.stroke());for(let t of[a.fx,a.rx])if(!(Math.abs(t)>a.L*.5))for(let n=0;n<2;n++){e.beginPath();let i=a.r*1.145+.012+n*.013;e.ellipse(l(t),u(a.r),d*i,r/a.H*i,0,Math.PI,Math.PI*2),e.strokeStyle=n?`#fdf3dd97`:`#140f0bca`,e.lineWidth=n?1:2,e.stroke()}for(let i of[!0,!1]){let o=i?n:0,l=i?-1:1,f=a.clr+.05,p=u(f+(at(a,(i?1:-1)*a.L/2)-f)*(i?.7:c?.62:s?.58:.705)),m=!i&&(t===`hatch`||t===`jeep`||t===`verna`),h=(c?.05:s?.098:i?.379:m?.139:.307)*d,g=r/a.H*(!i&&(s||m)?.295:.155);e.beginPath(),e.moveTo(o,p-g*.61),e.lineTo(o+l*h,p-g*(c||s||m?.56:1.11)),e.lineTo(o+l*h*.88,p+(c||s||m?.41:-.21)*g),e.lineTo(o,p+g*.41),e.closePath(),e.fillStyle=I(e,p-g,g*1.5,...i?[`#6e797f`,`#f0eee1`,`#f5a124`]:[`#6d1016`,`#e02d2b`,`#9a0812`]),e.fill(),e.save(),e.clip(),F(e,i?`#ffffffac`:`#ffe2cf8c`,1.7,o,p-g*.39,o+l*h,p-g*.86),F(e,i?`#2b2524ab`:`#740814ab`,2,o,p+g*.09,o+l*h,p-g*.43),e.restore(),e.lineWidth=1.6,e.strokeStyle=`#333337`,e.stroke()}}function si(e,t,n,r,i,a=!1){let o=D[t],s=o?.H>1.8,c=i?181:66;if(!i&&t===`tuktuk`){N(e,`#111418`,-1,-1,n+2,r+2),N(e,`#d8a045`,6,4,n-12,r-8,17),N(e,I(e,8,r-16,`#151b21`,`#4c5963`,`#2c3539`),10,7,n-20,r-14,14),N(e,`#141b23`,21,15,n-42,r-35,9),N(e,I(e,15,41,`#1e2a33`,`#6b838b`),35,21,n-70,r-53,9),z(e,n*.5,48,16,1),N(e,`#26272b`,17,62,n-34,14,5);for(let t=23;t<n-14;t+=12)P(e,`#ce9b4e`,t,10+Math.sin(t*.05)*2,1.5)}else if(!i&&(t===`van`||t===`ambulance`)){for(let i of[-1,1]){let a=n/2+i*n*.23;N(e,`#171d255c`,a-48,8,96,r-12,6),N(e,t===`ambulance`?I(e,0,r,`#567285`,`#23333d`):`#d9d9d7`,a-46,10,92,r-16,5)}for(let t of[6,236])for(let n of[19,67])N(e,`#21242a`,t,n,8,8,1);N(e,A,97,71,19,5,2),F(e,A,2,n/2,0,n/2,r)}else{N(e,A,2,1,n-4,r-2,9),N(e,o?.look===`old`?j:`#434746`,5,4,n-10,r-8,7),N(e,A,6,5,n-12,r-10,6),N(e,I(e,0,r,`#131e2c`,`#526574`,`#718592`,`#23303b`),9,7,n-18,r-15,6),N(e,`#16212bdd`,16,11,n-32,53,7),N(e,I(e,15,49,`#17232a`,`#766f67`,`#b5aca0`),26,17,n-52,44,6),N(e,I(e,12,41,`#10161dac`,`#16263738`,`#9b826339`),26,15,n-52,41,6);for(let t of[35,204])F(e,`#242a32`,8,t,55,t+(t<80?17:-17),17);if(F(e,`#20242b`,3,49,16,201,16),i||(N(e,`#151b20`,113,19,24,6,2),F(e,`#101317`,2,125,15,125,22),(t===`taxiold`||t===`taxi`)&&F(e,`#b8985e`,1.5,125,24,125,39)),i){for(let t of[67,181])N(e,`#1a2028`,t-24,47,48,31,8),N(e,`#202530`,t-13,33,26,20,5);if(a||z(e,t===`tuktuk`?125:c,39,13,1,!0),e.beginPath(),e.arc(t===`tuktuk`?125:c,69,17,Math.PI,Math.PI*2),e.lineWidth=4,e.strokeStyle=A,e.stroke(),!a&&t!==`tuktuk`){F(e,`#171a21`,3,c+21,38,c-11,67);for(let t of[-1,1])P(e,`#946246`,c+t*14,59,4,4)}if(N(e,`#252427`,30,67,190,11,4),t===`micro`||t===`suzuki`||t===`taxi`||t===`taxiold`)for(let t=0;t<55;t++)P(e,`#a07a47`,32+t*3.4,67+Math.sin(t*3),2,1.5);if(N(e,A,108,13,33,8,2),t===`micro`||t===`taxi`||t===`taxiold`||t===`tuktuk`){for(let t=0;t<10;t++)P(e,t%2?`#edc769`:`#41241c`,125+Math.sin(t*.6)*1.3,22+t*2.6,1.5);F(e,`#a1331b`,4,125,46,125,54)}for(let t of[30,126])F(e,A,2.8,t,81,t+43,73,t+52,73),F(e,`#0b0f11`,2.3,t+16,74,t+49,72,t+87,72),F(e,`#a5aba8`,.8,t+18,73,t+84,71),P(e,A,t,80,3);if(t===`truck`||t===`pickup`||t===`micro`)for(let t=0;t<43;t++){let n=13+t*5.26,r=10+6*(1-Math.abs(t%14-7)/7);F(e,`#3a2024`,1.4,n,7,n,r+4),P(e,t%3==0?`#e9ae39`:t%2?`#d74d36`:`#28807c`,n,r+3,2.4,3.1),P(e,M,n-.5,r+2,.68)}(t===`bus`||t===`coaster`||t===`micro`||t===`school`||t===`suzuki`)&&(e.save(),e.translate(12,9),ii(e,t,t===`bus`?225:t===`micro`?102:82,t===`bus`?21:24),e.restore())}else{if(s&&t!==`jeep`)for(let t=0;t<4;t++){let n=44+t*51,r=[4,-2,7,1][t];P(e,t===2?`#514551`:`#212c36`,n,60+r,16,11),N(e,`#30282a`,n-4,47+r,8,12),P(e,t===2?`#66535c`:`#141c23`,n,42+r,10,12),(t===1||t===3)&&P(e,`#725349`,n+8,44+r,3,5),N(e,`#1e272f`,n-17,59+t%2*3,34,18,5)}else{a||z(e,c,41,12,1);for(let t of[67,181]){for(let n of[-1,1])N(e,j,t+n*9,52,2,12);N(e,`#161e27`,t-31,59,62,16,8),N(e,I(e,38,19,`#44434a`,`#1c232a`,`#13191e`),t-17,39,34,18,5),F(e,`#958d8166`,1,t-12,42,t+12,42)}}if(N(e,`#151c23`,14,67,222,13,5),t===`taxi`||t===`taxiold`){for(let t of[43,204])P(e,`#0c1118`,t,69,20,5),P(e,`#525357`,t,68,15,3),P(e,`#26272c`,t,68,12,2);N(e,`#e2d7ba`,90,56,29,12,2),N(e,`#786555`,91,60,28,3),P(e,`#f8f3e9`,103,55,6,4)}for(let t=0;t<8;t++)N(e,`#db9b734d`,13,17+t*8,224,.74);if(t===`micro`||t===`suzuki`||t===`taxi`||t===`taxiold`){for(let[t,n]of[`#c32423`,`#f6f2e2`,`#101217`].entries())N(e,n,204,54+t*4.4,23,4.5);P(e,`#c59837`,215,60,1.6,2.2)}}F(e,`#ecf4ff15`,23,40,81,97,8),F(e,`#ecf4ff15`,8,64,81,121,8),N(e,I(e,7,r-15,`#121715a0`,`#24465b0d`,`#1417102b`),8,6,n-16,r-13,6)}}function ci(e,t,n,r,i){let a=D[t],o=a.look===`old`,s=a.H>1.8;if(t===`taxiold`&&N(e,M,-1,-1,n+2,r+2),N(e,I(e,0,r,`#37261836`,`#ffffff05`,`#26190c0f`,`#281d1677`),0,0,n,r),i){let r=o?226:t===`jeep`?138:t===`lux`?124:s?131:t===`verna`?80:t===`suv`?125:t===`hatch`?68:109,i=(n-r)/2,a=o?17:s?16:8;if(N(e,j,i-3,a-2,r+6,o?41:36,6),N(e,A,i,a,r,o?37:32,4),t===`lux`||t===`jeep`)for(let n=6;n<r-4;n+=t===`jeep`?16:6)N(e,j,i+n,a+2,t===`jeep`?7:2,28);else for(let t=0;t<5;t++)N(e,t===1?j:`#545a5f`,i+4,a+4+t*6,r-8,t===1?3:1);if(P(e,`#e8e5d9`,125,a+16,10,8),P(e,A,125,a+16,8,6),F(e,`#e7e2ce`,1.8,119,a+14,125,a+19,131,a+14),P(e,`#e1a954`,125,a+14,1.8),!o){let n=t===`hatch`?22:0;N(e,A,50-n,58,150+n*2,28,6);for(let t=0;t<3;t++)N(e,`#51555a`,56-n,61+t*4,138+n*2,1)}for(let t=0;t<3;t++)N(e,`#44464b`,55,71+t*5,140,1);for(let t of[15,206])N(e,A,t,67,30,16,4),P(e,`#b1a478`,t+15,75,6,5)}else{let i=t===`taxi`,a=t===`taxiold`;if(a){N(e,`#1a1c21`,0,0,n,14),N(e,I(e,12,4,`#616362`,`#f9f7e5`,`#535553`),0,12,n,4);for(let t of[18,197])N(e,`#17212a`,t,17,35,8,1),L(e,`#e0decf`,t===18?`نيل NILE`:`١٣٠٠ 1300`,t+17,21,8,31)}if(s)F(e,`#141b21ce`,2,32,0,32,66,38,71,212,71,218,66,218,0),N(e,`#23252b`,102,9,46,9,2),N(e,j,106,10,38,2),(t===`micro`||t===`suzuki`||t===`ambulance`)&&(N(e,`#144677`,0,19,n,6),N(e,`#c68232`,0,26,n,2));else{if(F(e,`#171a20b8`,1.7,40,0,54,19,65,52,72,68,178,68,185,52,196,19,210,0),F(e,`#fffce4b2`,1.2,72,69.5,178,69.5),i){N(e,`#f4f1e8`,56,22,138,13);for(let t=0;t<23;t++)N(e,A,56+t*6,22+t%2*6.4,6.1,6.5)}let n=o?.96:t===`lux`?.88:i?.49:.455;N(e,I(e,17,6,`#292d31`,`#f2f2eb`,`#646569`,`#212323`),125-104*n,17,208*n,5,2);let r=a?20:12;P(e,`#353639`,125,r,10,6.3),P(e,I(e,r-6,12,`#fffef1`,`#73767b`,`#f5f0e6`),125,r,9,5.6),P(e,`#232830`,125,r,7.3,4),F(e,`#f0ead5`,1.4,119,r-1,125,r+2,131,r-1),P(e,`#edb557`,125,r-1,1.64),N(e,I(e,49,9,`#1d212668`,`#23232628`),170,49,29,9,2),L(e,`#dad7ca`,o?`74`:t===`lux`?`S9`:i?`1.6`:`LX`,184,53,8,24)}N(e,I(e,34,37,`#191a1da3`,`#15151538`,`#17172021`,`#100f0e88`),76,34,98,37,6),F(e,`#fff8de88`,1.3,80,72,170,72),t===`lux`&&N(e,`#9a1721`,14,25,222,3),N(e,`#1b171877`,0,72,n,1.7);for(let t of[15,205])N(e,I(e,73,6,`#571116`,`#ce2520`,`#7d0b18`),t,73,30,6,2);(t===`ambulance`||t===`van`)&&F(e,A,2,125,0,125,r)}}function li(e,t){e.translate(106,106);let n=e.createRadialGradient(0,0,58,0,0,106);[`#07090b`,`#212226`,`#121417`,`#28292a`,`#0c0d0f`].forEach((e,t)=>n.addColorStop(t/4,e)),P(e,n,0,0,108);for(let t=0;t<80;t++)e.rotate(Math.PI/40),N(e,`#131619`,-1,96,2,9);let r=t===0?10:t===1?6:t===2?12:16;for(let t of[77,81,91])e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.strokeStyle=`#353638`,e.lineWidth=1.45,e.stroke();P(e,I(e,-71,142,`#55585c`,`#e5e0d4`,`#6c6e73`,`#d2d4d1`),0,0,71),P(e,`#484b4b`,0,0,65),P(e,`#c5c5bf`,0,0,62),P(e,t===0?`#747570`:A,0,0,58);for(let n=0;n<r;n++)e.rotate(Math.PI*2/r),t===0?P(e,A,0,49,10,7):(F(e,t===3?`#cf9d69`:`#989da1`,t===3?4:14,0,8,6,60),F(e,`#dbdfe2`,t===3?1:4,-4,12,2,60));P(e,I(e,-33,66,`#f2ece0`,`#747e86`,`#d6d7d5`),0,0,t===0?39:26);for(let t=0;t<5;t++)e.rotate(Math.PI*.4),P(e,A,0,18,3.5);P(e,`#444951`,0,0,12),P(e,`#b9b8b4`,0,0,8),F(e,A,2,-5,-2,0,2,5,-2),P(e,`#04070a`,0,62,2.4)}function ui(e){for(let t=0;t<4;t++)R(e,ie(t),(n,r)=>{if(N(e,A,-1,-1,n+2,r+2),t===3){N(e,`#dbd8c3`,4,4,n-8,r-8,4);for(let t=0;t<3;t++){let n=8+t*76;N(e,I(e,8,r-16,`#8d0f12`,`#ff291e`,`#9f0a10`,`#e83616`),n,8,73,r-16,2)}for(let t=10;t<n-8;t+=5)N(e,`#fff7db55`,t,10,2,r-20);N(e,`#610a06`,8,53,n-16,4);return}let i=t===1,a=t===2;if(N(e,I(e,5,r-10,...i?[`#35030b`,`#c62232`,`#890317`,`#d21723`,`#530811`]:a?[`#933507`,`#eea637`,`#b23a04`]:[`#61696d`,`#fafcf8`,`#889199`,`#f9f5d9`,`#837e73`]),5,5,n-10,r-10,15),!a)for(let t of[67,174])P(e,i?`#9f0016`:`#555961`,t,50,42,39),P(e,i?`#b31623`:`#deded5`,t,50,35,33),P(e,i?`#9d0313`:`#8c9599`,t,50,21,22),P(e,i?`#e02228`:`#fff8db`,t,50,15);for(let t=0;t<29;t++)N(e,`#ffffff32`,9+8*t,10,2,80);if(N(e,`#ffffff6f`,16,14,n-32,5),F(e,`#fff8e68e`,2,11,76,32,88,212,88,234,76),!a)for(let t of[67,174])P(e,`#fff2c470`,t-5,41,8,4),F(e,`#1e1c1f61`,2,t-36,63,t+36,63)});R(e,ot,(t,n)=>{N(e,`#116579`,0,0,t,n);for(let t=0;t<2;t++)for(let n=0;n<6;n++){let r=4+n*41,i=4+t*102;N(e,`#fecc58`,r,i,38,99,4),N(e,`#ac3121`,r+3,i+4,32,91,3),F(e,M,3,r+19,i+8,r+33,i+49,r+19,i+90,r+5,i+49,r+19,i+8),P(e,`#2ea698`,r+19,i+49,10,19),P(e,M,r+19,i+49,8,5),P(e,A,r+19,i+49,4)}}),R(e,oe,(t,n)=>{N(e,`#322013`,-1,-1,t+2,n+2);for(let n=0;n<5;n++)N(e,n%2?`#ae6d32`:`#bc864e`,0,n*43,t,36);for(let r of[5,t-28]){N(e,`#d79e5e`,r,0,23,n);for(let t=0;t<5;t++)P(e,A,r+12,18+t*43,4)}})}function di(e,t,n){let r=te(821);N(e,`#030000`,-1,-1,t+2,n+2);for(let i=0;i<48;i++){let i=r()*t,a=r()>.5?n:0;F(e,`#bbcca9`,1+r()*4,i,a,i+r()*14,a+(a?-1:1)*r()*19)}let i=[];for(let t=0;t<25;t++){let n=t*Math.PI/12,a=Math.cos(n),o=Math.sin(n)*.67,s=147,c=46,l=[];for(let t=0;t<12;t++){let n=5+t*t*1.67,u=147+a*n+r()*6,d=46+o*n+r()*4;F(e,t<4?`#f6fef5`:`#dbeef0`,t<4?1.5:.84,s,c,u,d),i[t]&&r()<.81-t*.062&&F(e,`#b4d1dd`,.94,u,d,...i[t]),l.push([u,d]),s=u,c=d}i=l}}var B,ea=0;function ta(e=1){if(ea++,B)return B;let t=document.createElement(`canvas`);t.width=2560*e,t.height=2240*e;let n=t.getContext(`2d`);n.scale(e,e);for(let e=0;e<25;e++){if(n.save(),n.translate(e%5*512,Math.floor(e/5)*448),e===22)for(let e=0;e<4;e++)R(n,re(e),()=>li(n,e));else if(e===23)ui(n);else if(e===24){for(let e=0;e<5;e++)for(let t=0;t<3;t++)R(n,[4+168*t,4+56*e,146,50],()=>ai(n,[`sedan`,`taxi`,`truck`][t],24+e+t*5));R(n,ae,(e,t)=>si(n,`sedan`,e,t,!0,!0)),R(n,ce,(e,t)=>si(n,`sedan`,e,t,!1,!0))}else{let t=le[e];if(t===`moto`&&(R(n,et,(e,t)=>oi(n,`old`,e,t,!0)),R(n,de,(e,t)=>di(n,e,t))),t===`cart`&&(R(n,et,(e,t)=>{N(n,I(n,0,t,`#697478`,`#b7bcba`,`#d1d2ce`,`#919897`),-1,-1,e+2,t+2);for(let r=5;r<t;r+=12)N(n,`#fffbe54a`,0,r,e,3),N(n,`#27344161`,0,r+4,e,2)}),R(n,nt,(e,t)=>{N(n,`#3d4346`,-1,-1,e+2,t+2);for(let r of[4,127]){N(n,I(n,0,t,`#989e9e`,`#cccac1`,`#929997`),r,2,119,t-4,2);for(let e=0;e<4;e++){let t=r+6+e*28;N(n,`#474e5087`,t,8,23,84,3),N(n,`#b6b9b4`,t+2,10,20,82,2)}for(let t of[13,47,83]){let i=r===4?2:e-21;N(n,`#333738`,i,t,19,5),N(n,j,i,t,16,3)}N(n,`#ae2820`,r,96,119,4);for(let e=0;e<3;e++)N(n,M,r+10+42*e,96,16,4)}})),D[t]){R(n,et,(e,r)=>oi(n,t,e,r));for(let e of[!0,!1])R(n,e?de:nt,(r,i)=>ci(n,t,r,i,e))}for(let e of[!0,!1])R(n,e?ae:ce,(r,i)=>si(n,t,r,i,e));R(n,se,()=>ai(n,t,e)),R(n,ue,(e,r)=>ii(n,t,e,r)),R(n,rt,(e,t)=>{N(n,`#12232b`,-1,-1,e+2,t+2),L(n,`#ffda6a`,`الصبر مفتاح الفرج`,e/2,14,24,e-6),L(n,M,`PATIENCE BRINGS RELIEF`,e/2,39,15,e-6)})}n.restore()}return B=new _(t),B.flipY=!1,B.colorSpace=m,B.anisotropy=e<.7?1:4,B}var na={uTime:{value:0},uOutskirts:{value:0},uHeat:{value:0},uInversion:{value:0},uLamps:{value:new Float32Array(16)},uCityHour:{value:12},uDarkBlock:{value:new E},uNight:{value:0},uSun:{value:new E(0,1,0)},uFogA:{value:new p},uFogB:{value:new p},uSkyTop:{value:new p},uSolar:{value:new E},uWeather:{value:new E},uMistA:{value:new p},uMistB:{value:new p},uExposure:{value:1},uHeadY:{value:0},uDen:{value:.0018},uHead:{value:new t(0,0,0,1)},uHeadOn:{value:0},uWet:{value:0},uSee:{value:1},uTaxi:{value:new E},uHorizon:{value:null},uNoise:{value:null},uFac:{value:null},uShop:{value:null}},ra=`uniform float uTime,uNight,uDen,uHeadOn,uWet;uniform vec3 uSun,uFogA,uFogB,uSkyTop;uniform vec4 uHead;uniform sampler2D uNoise;varying vec3 vWP;
float hsh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
uniform vec3 uMistA,uMistB,uSolar,uWeather;
uniform float uExposure,uHeadY;
vec3 headlight(vec3 p){
  if(uHeadOn<.01) return vec3(0.);
  vec2 d=p.xz-uHead.xy;
  float f=dot(d,uHead.zw);
  if(f<=0. || f>74.) return vec3(0.);
  // Two overlapping low beams, with the passenger-side cut-off higher
  // on the verge. High beams illuminate signs further down the road.
  float y=p.y-uHeadY;
  float side=d.y*uHead.z-d.x*uHead.w;
  float high=max(0.,uHeadOn-1.);
  float edge=.83+f*(.009+.021*smoothstep(0.,3.,side)+high*.051);
  float gate=smoothstep(.12,1.55,f)*(1.-smoothstep(edge,edge+.27+f*.029,y))*smoothstep(-1.5,-.15,y);
  float lateral=abs(abs(side)-.65);
  float beam=1.-smoothstep(.25+f*.079,.62+f*.245,lateral);
  float spill=1.-smoothstep(.8,1.2+f*.51,abs(side));
  float reach=1.-smoothstep(37.+high*17.,53.+high*21.,f);
  return vec3(1.,.86,.65)*gate*reach*(beam*2.28+spill*.38)*uHeadOn/(1.+.0037*f*f);
}
// Local pool on walls and enamel. XYZ is the position of a nearby lamp
// lens, W is signed intensity (positive LED, negative sodium).
uniform vec4 uLamps[4];
vec3 streetLight(vec3 n){
  if(uNight<.04 || uLamps[0].w==0. || vWP.y>18. || distance(vWP,cameraPosition)>44.)return vec3(0.);
  vec3 result=vec3(0.);
  vec3 worldNormal=transformNormalByInverseViewMatrix(n,viewMatrix);
  for(int i=0;i<4;i++){
    vec4 lamp=uLamps[i];
    if(lamp.w==0.)break;
    vec3 d=lamp.xyz-vWP;
    float d2=dot(d,d);
    float falloff=max(0.,1.-d2*.004);
    float facing=max(0.,dot(d,worldNormal))*inversesqrt(2.+d2);
    vec3 tint=lamp.w>0.?vec3(.77,.91,1.):vec3(1.,.465,.116);
    result+=tint*(falloff*falloff*(.068+.94*facing)*abs(lamp.w));
  }
  return result*uNight;
}
// Gentle shoulder for sunlit limestone, with a near-linear toe so dark paint,
// shutters and road markings retain their differences under sodium lamps.
vec3 film(vec3 c){
  c=max(c*uExposure,vec3(0.));
  return c*(1.75*c+.31)/(c*(1.75*c+.68)+.445);
}`,ia=r.shadowmap_pars_fragment.replace(/float getShadow\( sampler2DShadow[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`float getShadow(sampler2DShadow tex, vec2 size, float strength, float bias, float radius, vec4 pos){
    if(strength < .001) return 1.;
    vec3 q=pos.xyz/pos.w;
    if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
    q.z+=bias;
    #if NUM_SUN_LIGHT_SHADOWS > 0
      vec2 stepUV=radius/size;
      float light=(texture(tex,q+vec3(stepUV*vec2(.68,.37),0.))+
                   texture(tex,q+vec3(stepUV*vec2(-.68,.37),0.))+
                   texture(tex,q-vec3(0.,.74*stepUV.y,0.)))/3.;
    #else
      float light=texture(tex,q);
      vec2 rim=abs(q.xy-.5);
      strength*=1.-smoothstep(.4,.5,max(rim.x,rim.y));
    #endif
    return mix(1.,light,strength);
  }
  `);function V(e,t,n){let r=n.startsWith(`ground`)&&t.vp?.includes(`aK`),i=n===`terrain`?`
    float greenExcess=clamp((diffuseColor.g-diffuseColor.r)*7.,0.,1.);
    diffuseColor.rgb*=1.-greenExcess*vec3(.18,.405,.09);
  `:``;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,na,t.uni||{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;uniform float uTime;${t.vp||``}`).replace(`#include <beginnormal_vertex>`,t.nor?t.nor:`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vm||``}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vWP=(modelMatrix*q).xyz;}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${ra}
${t.fp||``}`).replace(`#include <colorspace_fragment>`,``).replace(`#include <shadowmap_pars_fragment>`,ia).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.col||``}${i}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headlight(vWP);
${t.emi||``}`).replace(`#include <opaque_fragment>`,`${t.out||``}
#include <opaque_fragment>`).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb=film(gl_FragColor.rgb);`).replace(`#include <fog_fragment>`,`{
          vec3 fd=vWP-cameraPosition;
          float dl=max(length(fd),.001);
          fd/=dl;
          float depth=dl*uDen${t.fogMul?`*mix(1.`+t.fogMul+`,1.,max(uWeather.y,uWeather.z))`:``};
          depth*=1.-.35*smoothstep(12.,80.,vWP.y)*uWeather.z;
          if(uWeather.y>.01){
            vec2 wind=vec2(uTime*.04,uTime*.012);
            float gust=texture2D(uNoise,(cameraPosition.xz+fd.xz*min(dl,65.))*.004+wind).r;
            depth*=1.+(gust-.48)*uWeather.y*.78;
          }
          float sg=max(dot(fd,uSolar),0.);
          float transmission=exp(-depth*(.145+.14*sg*sg+.79*depth));
          vec3 mist=mix(uMistA,uMistB,sg*sg*sg*sg);
          gl_FragColor.rgb=mix(mist,gl_FragColor.rgb,transmission);
          #if NUM_SUN_LIGHT_SHADOWS > 0
          // Integrate a short segment in front of the first opaque surface.
          // The same beam cut-offs follow the taxi in rain and drifting dust.
          float scatter=dot(uWeather,vec3(.21,.83,.51));
          if(scatter>.02 && uHeadOn>.01 && dl>3.){
            float span=min(dl,32.);
            vec3 shaft=headlight(cameraPosition+fd*(span*.79));
            gl_FragColor.rgb+=shaft*scatter*(.012*span)*transmission;
          }
          #endif
          // Ground layers intentionally skip depth writes. Pack a compressed
          // distance here for contact shading and flag the wet asphalt range.
          gl_FragColor.a=${t.alpha||`.5+.5*dl/(dl+16.)`};
          ${r?`if(uWet>.01 && wetRoad>.5 && puddle>.36) gl_FragColor.a-=.5;`:``}
        }
        #include <colorspace_fragment>
        `)},e.customProgramCacheKey=()=>n,e}var H=ln(),aa=H,oa=`varying vec4 vR;varying vec4 vK;varying vec3 vTrim;float k,puddle;vec3 nz;`,sa=`
k=floor(vK.a*255.+.5);nz=texture2D(uNoise,vWP.xz*.021).rgb;float fine=texture2D(uNoise,vWP.xz*.17).b;vec3 c=vK.rgb;c*=.86+.16*nz.r+.14*fine;
wetRoad=0.;roadPool=0.;puddle=0.;bulb=vec3(1.,.49,.152);
if(k==1.){
  float t=step(.5,fract(vR.x/2.));
  float seam=band(fract(vR.x+.5)-.5,.009,.6*fwidth(vR.x));
  float chip=smoothstep(.55,.82,nz.r+.21*texture2D(uNoise,vWP.xz*.21).g);
  c=mix(mix(vec3(.021),c,t),vec3(.24,.21,.17),chip*.62)*(.79+.35*nz.b-.29*seam);
}
else if(k==2.||k==11.||k==3.){
  float style=mod(floor((abs(vR.z)+.5)/4096.),16.);
  if(style==5.||style==6.||style==8.)bulb=vec3(.79,.90,1.);
  c=asphalt(c,vR,k,nz,fine);
  // A worn, staggered warning band follows the raised part of the
  // actual suspension hump. Junction fill and potholes have vR.w=0.
  if(k==3. && vR.w<-.5){
    float stripe=step(.5,fract(vR.y*.92+step(0.,vR.x)*.5));
    float wear=smoothstep(.19,.62,nz.b+.61*(fine-.5));
    c=mix(c,mix(vec3(.026),vec3(.72,.43,.068),stripe),wear*.77*(1.-smoothstep(.49,.68,abs(vR.x))));
  }
  roadPool*=.94;
  if(uWet>.01){
    // Match the specular mask. Only water-filled hollows get a sharp mirror.
    float gutter=k==2.?1.-smoothstep(.04,1.1,mod(floor(abs(vR.z)+.5),256.)*.125-abs(vR.y)):0.;
    puddle=smoothstep(.545,.605,.045*gutter+textureLod(uNoise,vWP.xz*.021,3.6).r+.07*(textureLod(uNoise,vWP.xz*.067,2.).r-.5));
    c*=1.-.29*uWet*puddle;
  }
}
else if(k==4.){
  // Median turf has irregular dry margins and patches of newly watered grass.
  vec4 turf=texture2D(uNoise,vWP.xz*.072);
  float dry=smoothstep(.405,.64,.46*nz.r+.39*turf.r+.15*fine);
  c=mix(c*vec3(.69,.62,.81),vec3(.26,.18,.058),dry*.76);
  c*=.38+.69*fine+.24*turf.a+.29*turf.b;
  ${on}
}
else if(k==5.){float r=.5+.5*sin(vWP.x*1.9+nz.r*3.);c*=.6+.55*r;}
else if(k==6.){c*=.86+.2*step(.5,fract(vWP.x/12.));}
else if(k==7. && vR.z< -9.5){ c=ironwork(c,vR.xy); }
else if(k==7.){
  c*=.83+.26*texture2D(uNoise,vWP.xz*.22+vWP.y*.127).r;
  if(vR.z>.5){
    float y=vR.y;
    float joint=band(mod(vR.x+1.5,3.)-1.5,.018,.6*fwidth(vR.x));
    c*=1.-.31*joint;
    if(vR.z<2.5){
     c*=.73+.24*smoothstep(0.,.48,y);
     float marker=band(mod(vR.x+4.,8.)-4.,.13,.6*fwidth(vR.x))*band(y-.65,.082,.6*fwidth(y));
     c=mix(c,vec3(1.,.55,.058)*(1.+uNight*1.6),marker);
     if(vR.z>1.5&&y<.28)c*=mix(.26,1.,step(.5,fract(vR.x*.53)));
    }
  }
}
else if(k==8.){
  float s=abs(abs(vR.y)-.718),aa=.62*fwidth(vR.y);
  float sl=step(abs(vR.y),1.25)*band(fract(vR.x/.65)-.5,.18,.95*fwidth(vR.x));
  c*=.68+.67*fine;
  c=mix(c,vec3(.15,.122,.096),sl*.79);
  c=mix(c,vec3(.054,.045,.042),band(s,.137,aa));
  c=mix(c,vec3(.48,.46,.433),band(s,.048,aa));
}
else if(k==9.){float g=smoothstep(.42,.56,texture2D(uNoise,vWP.xz*.0061).r);c=mix(c,vec3(.125,.16,.041)*(.53+.8*fine),g*.85);}
else if(k==12. && vR.z< -.5){ c=flagstones(c,vR,fine,nz); }
else if(k==12.){
  vec2 uv=vWP.xz/.58;
  uv.x+=.5*step(.5,fract(uv.y*.5));
  vec2 q=abs(fract(uv)-.5);
  float f=max(fwidth(vWP.x),fwidth(vWP.z));
  float j=smoothstep(.45,.5,max(q.x,q.y));
  float h=hsh(floor(uv));
  c*=1.+(.32*(h-.5)-.42*j)*(1.-smoothstep(.04,.26,f));
  c*=.94+.54*(fine-.5)-.32*smoothstep(.5,.705,nz.r);
}
else if(k==10.){vec2 q=fract(vWP.xz/6.);float t=step(.2,q.x)*step(q.x,.6)*step(.15,q.y)*step(q.y,.85);c=mix(c*.8,c*1.25,t);}
if(k==0.)c*=.68+.38*nz.r+.26*fine;
if(k==12.||k==0.)c*=1.-uWet*(.32+.34*nz.r);
diffuseColor.rgb=c;`;function ca(e,t=!1){let n=new x({color:0xffffff,side:e?2:0,depthWrite:e});return n.fog=!0,V(n,{vp:`attribute vec4 aR;attribute vec4 aK;varying vec4 vR;varying vec4 vK;varying vec3 vTrim;`,nor:`vec3 objectNormal=vec3(0.,1.,0.);`,vm:`vR=aR;vK=vec4(pow(aK.rgb,vec3(2.2)),aK.a);
      float packW=abs(aR.w);
      float cuts=floor(packW/2048.);
      vTrim=vec3(mod(cuts,64.)*sign(aR.w),mod(floor(cuts/64.),64.)*(cuts>=4096.?-1.:1.),floor(abs(aR.z)/2097152.));
      if(vTrim.z==1.)vTrim.z=-1.;
      if(abs(aK.a*255.-2.)<.5){
        vR.w=mod(packW,2048.)*.5;
        vR.z=sign(aR.z)*mod(abs(aR.z),2097152.);
      }`,fp:oa+(t?rr:er)+(e?`uniform float uSee;uniform vec3 uTaxi;`:``),col:(e?`if(vWP.y>uTaxi.y){`+ln(`deck`)+`}`:``)+sa,emi:tr+`
        if(k==12.||k==1.)totalEmissiveRadiance+=diffuseColor.rgb*streetLight(normal)*.86;
      `,out:(t?ir:nr)+`
        // The same aggregate that roughens a dry lane breaks the sky sheen.
        if(wetRoad>.5 && vWP.y>-.2){
          float glaze=1.-clamp(normalize(cameraPosition-vWP).y*1.52,0.,1.);
          outgoingLight+=uMistA*(.027+.021*fine)*glaze*glaze*(1.-uWet);
        }`,uni:{uRoad:{value:function(){if(k)return k;let e=document.createElement(`canvas`);e.width=e.height=768;let t=e.getContext(`2d`,{willReadFrequently:!0}),n=te(8259);t.fillStyle=`#000000`,t.fillRect(0,0,768,768),t.lineCap=`round`,t.lineJoin=`round`;function r(e,i,a,o,s){t.beginPath(),t.moveTo(e,i);let c=a;for(let l=0;l<o;l++){c+=(a-c)*.25+(n()-.5)*1.9;let o=2+6*n();e+=Math.cos(c)*o,i+=Math.sin(c)*o,t.lineTo(e,i),s>1.2&&n()<.1&&(t.stroke(),r(e,i,c+(n()>.5?1:-1),3+10*n(),.8),t.beginPath(),t.moveTo(e,i))}t.lineWidth=s,t.stroke()}for(let e=0;e<42;e++){let e=n()*768,i=n()*768,a=n()*Math.PI,o=5+39*n(),s=.6+n()*1.55;t.strokeStyle=`rgba(255,0,0,`+(.48+.5*n())+`)`;let c=Math.floor(n()*1e6);for(let t=-768;t<=768;t+=768)for(let l=-768;l<=768;l+=768)e+t<-o*8||e+t>768+o*8||i+l<-o*8||i+l>768+o*8||(n=te(c),r(e+t,i+l,a,o,s))}let i=t.getImageData(0,0,768,768);t.fillStyle=`#888`,t.fillRect(0,0,768,768);for(let e=0;e<17;e++){let e=18+135*n(),r=10+72*n(),i=4+n()*(768-e-8),a=4+n()*(768-r-8);t.fillStyle=n()<.65?`#454545`:`#bcbcbc`,t.strokeStyle=`#202020`,t.lineWidth=1.6,t.beginPath(),t.moveTo(i,a),t.lineTo(i+e,a+2*n()),t.lineTo(i+e-3*n(),a+r),t.lineTo(i+2*n(),a+r-2*n()),t.closePath(),t.fill(),t.stroke()}for(let e=0;e<24;e++){let e=20+n()*728,r=20+n()*728;t.fillStyle=`rgba(0,0,0,.18)`;for(let i=0;i<13;i++){let i=(1-n()**.35)*14;t.beginPath(),t.ellipse(e+17*(n()-.5),r+10*(n()-.5),i*1.45,i,n(),0,Math.PI*2),t.fill()}}let a=t.getImageData(0,0,768,768).data;for(let e=0;e<i.data.length;e+=4)i.data[e+1]=a[e],i.data[e+2]=255*n();return t.putImageData(i,0,0),k=new _(e),k.wrapS=k.wrapT=b,k.anisotropy=2,k}()}}},`ground`+e+t)}function la(){let e=new x({color:0xffffff,depthWrite:!1});return e.fog=!0,V(e,{vp:`attribute vec4 aR;attribute vec4 aK;`,nor:`vec3 objectNormal=vec3(0.,1.,0.);`,fp:`uniform sampler2D uHorizon;`,col:`diffuseColor.rgb=vec3(.024,.054,.058);`,out:`{
        vec3 vd=normalize(vWP-cameraPosition);
        vec2 wave=texture2D(uNoise,vWP.xz*vec2(.014,.044)+uTime*vec2(.005,.004)).rb+
          texture2D(uNoise,vWP.xz*vec2(.035,.092)-uTime*vec2(.008,.011)).br-1.;
        vec3 n=normalize(vec3(wave.x*.087,1.,wave.y*.18));
        vec3 r=reflect(vd,n);
        float grazing=1.-max(dot(-vd,n),0.);
        float fr=.062+.938*grazing*grazing*grazing*grazing;
        float s=max(0.,dot(r,uSolar));
        vec3 sky=mix(mix(uMistA,uMistB,s*s*s*s),uSkyTop*uSkyTop,smoothstep(.01,.58,r.y));
        // Reuse the far shore silhouette. The ripples break its lights into
        // short vertical trails, preserving the same three water reads.
        vec2 shore=textureLod(uHorizon,vec2(atan(r.x,r.z)*.159155+.5,clamp(r.y*4.,0.,1.)),0.).rg;
        sky*=1.-.78*shore.x;
        outgoingLight=mix(outgoingLight,sky,fr);
        outgoingLight+=vec3(1.,.52,.16)*shore.y*uNight*(.44+.56*fr);
        outgoingLight+=vec3(1.,.76,.42)*pow(s,165.)*(1.-uNight)*(1.-uWeather.x)*2.4;
      }`},`water`)}var ua=`float closedAt(float ly){
  float h=mod(uCityHour+24.,24.);
  float late=ly==35.||ly==32.||ly==47.?2.5:0.;
  float early=ly==37.||ly==38.?3.:0.;
  float start=7.5+fract(ly*.618)*2.-early;
  float end=21.5+fract(ly*.371)*2.5+late;
  return (ly==34.?0.:step(end,h<start?h+24.:h));
}`;function da(){let e=new x({color:0xffffff});return e.fog=!0,V(e,{vp:`attribute vec4 aN;attribute vec4 aC;varying vec2 vF;varying vec4 vC;varying float vSeed;`,nor:`vec3 objectNormal=aN.xyz*(255./127.)-vec3(128./127.);`,vm:`vF=uv;vC=vec4(pow(aC.rgb,vec3(2.2)),aC.a);vSeed=aN.w;
#ifdef USE_INSTANCING_COLOR
        vC.rgb*=instanceColor;
#endif`,fp:`uniform mediump sampler2DArray uFac;
      uniform mediump sampler2DArray uShop; uniform sampler2D uHorizon;
      varying vec2 vF;varying vec4 vC;varying float vSeed;
      uniform float uSee,uCityHour;uniform vec3 uTaxi,uDarkBlock;
      ${ua}
      vec4 T;float ly;float closed;float apartment;`,col:aa+`ly=floor(vC.a*255.+.5);
        ${nn}
        if(ly>=96.)ly-=32.; // S1 fascia sheets, past upper-wall ids.
        else if(ly>=64.){
          ly-=64.;
          if(vF.y>=0.)ly=ly==2.||ly==3.||ly==23.?23.:27.;
        }
        closed=0.;
        ${rn}
        if(ly>=32.){
          if(ly>=70.){
            float cell=ly-70.;
            vec2 uv=(vec2(mod(cell,4.),1.-floor(cell/4.))+vec2(vF.x,vF.y/.6875))*vec2(.25,.5);
            T=texture(uShop,vec3(uv,38.),-.28);
            ly=cell==6.?47.:49.; // existing kitchen/retail shutter hours
          }else T=texture(uShop,vec3(vF,ly-32.),-.28);
          if(ly<54.){
            closed=closedAt(ly);
            if(closed>.5&&vF.y<.6875&&vF.x>.04&&vF.x<.96){
              float slat=fract(vF.y*42.);
              float stain=texture2D(uNoise,vF*.28).r;
              float edge=min(vF.x-.04,.96-vF.x);
              float shade=.68+.32*stain+(.16*step(.85,slat)-.22*step(slat,.21))*(1.-smoothstep(.18,.62,fwidth(vF.y)*42.));
              shade*=.48+.52*smoothstep(0.,.12,min(edge,.6875-vF.y));
              T=vec4(mix(vec3(.155,.17,.19),vec3(.26,.22,.17),fract(ly*.47))*shade,0.);
            }
          }
        }else T=texture(uFac,vec3(vF,ly));
        vec3 bc=T.rgb*vC.rgb;
        // Stretch the dirt vertically. Keep the base in shade even on
        // phones with the shadow atlas disabled.
        vec2 surface=ly==25.?vWP.xz:vec2(vWP.x+.78*vWP.z,vWP.y*.54);
        vec3 grime=texture2D(uNoise,surface*.084).rgb;
        float ao=mix(.37,1.,smoothstep(-.32,6.2,vWP.y))*(.69+.46*grime.r+.15*grime.b);
        apartment=0.;
        if(ly<21.5||ly==28.||ly==31.){
          float grid=ly==16.||ly==17.?4.:2.;
          vec2 cell=floor(vF*grid);
          apartment=hsh(cell+vec2(floor(vSeed*255.+.5),floor(vC.g*90.)+ly*7.));
          // Occlusion underneath the sill and along the top of each bay.
          float row=fract(vF.y*grid);
          ao*=1.-.27*smoothstep(.74,1.,row);
          bc*=mix(vec3(1.),mix(vec3(.41,.56,.72),vec3(1.53,1.26,.94),apartment),T.a);
        }
        // Recessed doors meet the pavement in shade, even without the sun atlas.
        diffuseColor.rgb=bc*(ly>=32.?.92*(.39+.61*smoothstep(0.,.87,vWP.y)):ao);`,emi:`
        #if NUM_SUN_LIGHT_SHADOWS > 0
          // A second, sunward sample catches the reveal of the window
          // and the relief at mortar joints. Only needed within a few bays.
          vec2 du=dFdx(vF),dv=dFdy(vF);
          if(ly<24. && distance(cameraPosition,vWP)<34.){
            vec3 face=transformNormalByInverseViewMatrix(normal,viewMatrix);
            vec2 offset=vec2(dot(uSun.xz,vec2(face.z,-face.x)),uSun.y)*.005;
            vec4 edge=textureGrad(uFac,vec3(vF+offset,ly),du,dv);
            float reveal=max(0.,T.a-edge.a);
            float mortar=clamp(T.g-edge.g,-.25,.25);
            diffuseColor.rgb*=1.+(.47*mortar-.61*reveal)*(1.-smoothstep(15.,34.,distance(cameraPosition,vWP)));
          }
        #endif
      if(uNight>.01){
        if(ly>=32.){
          float signLight=ly<56.&&vF.y>.687?1.28:.8;
          totalEmissiveRadiance+=T.rgb*T.a*uNight*signLight*(1.-closed*.91);
          if(ly<54.)totalEmissiveRadiance+=vec3(1.,.72,.42)*T.a*uNight*
            (.12+.24*smoothstep(.2,.665,vF.y)*(1.-step(.69,vF.y)))*(1.-closed);
        }else if(ly<21.5||ly==28.){
          bool office=ly==16.||ly==17.;
          float h=apartment;
          float t=mod(uCityHour+12.,24.);
          float occupancy=office?mix(.33,.018,smoothstep(6.,12.5,t)):mix(.47,.027,smoothstep(10.4,15.,t));
          float on=ly==28.?occupancy:1.-smoothstep(occupancy-.015,occupancy+.015,h);
          float tint=fract(h*71.);
          vec3 lc=tint<(office?.64:.17)?vec3(.53,.79,1.):mix(vec3(1.,.36,.09),vec3(1.,.78,.49),tint);
          // A shaded curtain and brighter transom within the same apartment.
          vec2 pane=fract(vF*(office?4.:2.));
          float curtain=(.51+.65*pane.y)*(.44+.56*smoothstep(.12,.38,abs(pane.x-.5)+fract(h*27.)*.34));
          totalEmissiveRadiance+=lc*T.a*on*uNight*curtain*(.5+1.54*fract(h*147.));
        }else if(ly==24.){
          // The worker assigns the tower shaft a vertical UV in 6.2 m repeats.
          float ring=1.-smoothstep(.016,.057,abs(fract(vF.y)-.84));
          float tower=smoothstep(9.,14.,vWP.y)*(1.-step(.001,vSeed));
          totalEmissiveRadiance+=uNight*(vec3(.05,1.,.34)*(tower*(T.a*.59+ring*1.56))
            +diffuseColor.rgb*vec3(.43,.31,.17));
        }
        totalEmissiveRadiance+=diffuseColor.rgb*(streetLight(normal)+vec3(1.,.50,.18)*exp(-max(0.,vWP.y)*.31)*uNight*.135);
        if(uDarkBlock.z>.5 && all(lessThan(abs(vWP.xz-uDarkBlock.xy),vec2(52.))))totalEmissiveRadiance*=.035;
      }`,out:`bool officeWindow=ly==16.||ly==17.;
      if(officeWindow || (T.a>.13 && (ly<20.||ly==28.))){
        vec3 vd=normalize(vWP-cameraPosition);
        vec3 gn=transformNormalByInverseViewMatrix(normal,viewMatrix);
        vec3 r=reflect(vd,gn);
        float edge=1.-abs(dot(vd,gn));
        float fr=(officeWindow?.21:.053)+.54*edge*edge*edge;
        vec3 sky=mix(uMistA,uSkyTop*uSkyTop,smoothstep(.02,.68,r.y));
        // A reflected roofline shifts across adjacent panes as the camera
        // moves. The high tier resolves individual opposite windows.
        vec3 street=vec3(.175,.14,.109)*(1.-.94*uNight);
        #if NUM_SUN_LIGHT_SHADOWS > 0
          vec2 mirror=vec2(atan(r.x,r.z)*.159155+dot(vWP.xz,vec2(gn.z,-gn.x))*.0014,
            clamp(.51*r.y+vWP.y*.012,0.,1.));
          vec2 block=textureLod(uHorizon,mirror,0.).rg;
          street*=1.-block.x*.76;
          street+=block.y*vec3(.71,.49,.27)*uNight;
          float skyline=1.-smoothstep(.01,.21,block.x);
        #else
          float skyline=smoothstep(.13,.35,r.y+vWP.y*.008);
        #endif
        vec3 env=mix(street,sky,skyline);
        float sun=pow(max(dot(r,uSolar),0.),116.)*(1.-uNight)*(1.-uWeather.x);
        outgoingLight=mix(outgoingLight,env+sun*vec3(1.,.8,.5),fr*T.a);
      }`},`build`)}function eo(e=!1,t=1){let n=new x({color:0xffffff});return n.addEventListener(`dispose`,function e(){n.removeEventListener(`dispose`,e),--ea===0&&(B?.dispose(),B=void 0)}),V(n,{uni:{uCar:{value:ta(t)},...e?ar:{}},vp:`varying vec4 vP,vS,vBody;varying vec3 vI,vN2;varying vec2 vUvCar,vWear;
      ${e?`uniform vec4 uStroke,uWear;`:``}
      attribute vec4 aP,aRig,iSt,iDmg,iDyn,iZone,iDent,iRide;attribute vec3 iCol;
      vec3 wheelTurn(vec3 p){
        float a=iDyn.x,b=aRig.w>1.5?iDyn.y:0.;
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.xz;
        return p;
      }`,nor:`vec3 objectNormal=aRig.w>0.?wheelTurn(normal):normal;`,vm:`
      vP=aP;vI=iCol;vS=iSt;vS.w=min(1.,iSt.w);vUvCar=uv;vWear=iDyn.zw;
      vN2=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);
      vBody=vec4(position,0.);
      // Tile 24 has alternate registration numbers and empty parked cabins.
      vec2 tile=floor(uv*5.);
      float model=tile.y*5.+tile.x;
      if(aP.w==1.)vP.g=model;
      if(aP.w==15.&&iDyn.w>0.&&model!=21.){
        float commercial=model==4.||model==5.||model==11.||model==12.?1.:
                         model==7.||model==13.||model==19.?2.:0.;
        vUvCar=uv+(vec2(4.)-tile)*.2+vec2(commercial*168.,-390.+56.*floor(iDyn.w*5.))/vec2(2560.,2240.);
      }else if(aP.w==4.&&iSt.w<.5&&model!=19.&&model!=20.){
        vUvCar=uv+(vec2(4.)-tile)*.2;
      }
      if(aP.w==14.)vP.x=position.z*aRig.z;
      ${sr}
      if(aRig.w==-2.){
        float turn=sign(aRig.z)*1.32*max(0.,iSt.w-1.);
        transformed.xz=aRig.xz+mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*(position.xz-aRig.xz);
      }else if(aRig.w<0.){
        // Opposite pairs of hooves swing together. Lift during recovery only.
        float stride=-iDyn.x*1.65+aRig.z*1.571;
        float reach=clamp((aRig.y-position.y)/.8,0.,1.);
        transformed.x+=.175*sin(stride)*reach;
        transformed.y+=.115*max(0.,cos(stride))*reach;
      }else if(aRig.w>0.){
        transformed=wheelTurn(position-aRig.xyz)+aRig.xyz;
        transformed.y+=clamp(aRig.z*iRide.x-aRig.x*iRide.y-iRide.z,-.078,.092);
      }else if(dot(iDmg,vec4(1.))>.001){
        vec3 q=position*aRig.xyz;
        float endHit=smoothstep(.46,1.,abs(q.x))*(q.x>0.?iDmg.x:iDmg.y);
        float sideHit=smoothstep(.46,1.,abs(q.z))*(q.z>0.?iDmg.w:iDmg.z);
        float crush=max(endHit,sideHit)*(1.-.65*smoothstep(.54,.99,q.y));
        ${cr}
        vBody.w=crush;
      }
      ${e?or:``}`,fp:`varying vec4 vP,vS,vBody;varying vec3 vI,vN2;varying vec2 vUvCar,vWear;
      uniform sampler2D uCar;uniform float uSee;uniform vec3 uTaxi;
      float pk,glass,gloss,damage;`,col:(e?``:H)+`
      pk=floor(vP.w+.5);damage=vBody.w;
      vec3 c=vP.rgb;
      glass=0.;gloss=0.;
      if(pk==14.||pk==0.||pk==1.||pk==3.||pk==4.||pk==11.){
        c=pk==11.?(vP.r>.7?vI:vP.rgb):vI;
        gloss=1.;
        if(pk==14.){
          float seam=abs(abs(vP.x)-.67);
          float fw=max(.001,fwidth(vP.x));
          float line=1.-smoothstep(.001,.006+fw,seam);
          c*=1.-line*min(.68,.008/fw);
        }
        if(pk==1.||pk==3.||pk==4.){
          vec4 ink=texture2D(uCar,vUvCar);
          ${lr}
          ${ur}
          if(pk==3.&&vS.w<.5)ink.rgb=mix(ink.rgb,vec3(.036,.061,.08),.81);
          c=mix(c,ink.rgb,ink.a);
          if(pk==3.||pk==4.)glass=ink.a;
        }
      }else if(pk==15.||(pk>=5.&&pk<=10.))c=texture2D(uCar,vUvCar).rgb;
      if(gloss>.0||damage>.02){
        vec2 coord=vBody.xz+vBody.y*vec2(.71,1.18);
        float dust=texture2D(uNoise,coord*.19).r;
        float dirt=vWear.x*(.06+.55*(1.-smoothstep(.22,.82,vBody.y)))*(.25+dust);
        c=mix(c,vec3(.36,.255,.156),dirt);gloss*=1.-dirt;
        ${dr}
        if(damage>.02){
          float gouge=texture2D(uNoise,vec2((vBody.x+vBody.z)*.39,vBody.y*1.67)).b;
          float scratch=smoothstep(.76,.84,gouge+damage*.159);
          c=mix(c,vec3(.093,.079,.064)+.19*step(.73,gouge),scratch*min(.89,damage*1.67));
          if(pk==6.||pk==8.||pk==9.)c*=1.-smoothstep(.28,.72,damage)*.93;
          gloss*=1.-damage*.8;
        }
      }
      ${ei}
      diffuseColor.rgb=c*(.62+.38*smoothstep(.13,.55,vBody.y));`,emi:`
      float on=vS.w*(1.-smoothstep(.46,.83,damage+(vBody.z<0.?.14:0.)));
      ${ti}
      if(pk==6.)totalEmissiveRadiance+=vec3(1.,.89,.62)*${e?`max(uNight,min(1.4,uHeadOn))`:`uNight`}*2.1*on;
      else if(pk==8.)totalEmissiveRadiance+=vec3(1.,.006,.001)*(uNight*.37+max(vS.x,0.)*2.52)*on*(.46+.74*diffuseColor.r);
      else if(pk==10.)totalEmissiveRadiance+=diffuseColor.rgb*uNight*max(vS.z,0.)*1.4;
      else if(pk==9.&&(abs(vS.y)>1.5||vS.y*vBody.z>.001))
        totalEmissiveRadiance+=vec3(1.,.34,.012)*step(.5,fract(uTime*1.52))*2.3*(1.-smoothstep(.44,.81,damage));
      else if(pk==12.||pk==13.)totalEmissiveRadiance+=vS.w*diffuseColor.rgb*step(.5,fract(uTime*2.9+pk*.5))*4.;
      totalEmissiveRadiance+=diffuseColor.rgb*(streetLight(normal)+vec3(.89,.74,.64)*uNight*.21);`,out:`if(gloss>.01){
      vec3 vd=normalize(vWP-cameraPosition),n=normalize(vN2),r=reflect(vd,n);
      ${ni}
    }`},`car`+e)}function to(e=!1){let t=new x({color:0xffffff,vertexColors:!0,transparent:!0});return t.fog=!0,V(t,{vp:`uniform float uSee;uniform vec3 uTaxi;varying float cover;`,fp:`varying float cover;`,alpha:`cover`,vm:`
        ${e?`transformed.x+=sin(uTime*1.3+instanceMatrix[3].x)*.03*transformed.y;`:``}
        cover=1.;
        vec3 base=instanceMatrix[3].xyz-cameraPosition;
        if(uSee>.5 && dot(base,base)<256.){
          vec3 segment=uTaxi-cameraPosition;
          float t=clamp(dot(base.xz,segment.xz)/max(.01,dot(segment.xz,segment.xz)),0.,1.28);
          float d=length(base.xz-segment.xz*t);
          float height=segment.y*t-base.y;
          float radius=${e?`mix(.38,1.95,smoothstep(1.45,3.,height))`:`.38`};
          if(height>0. && height<8.)cover=smoothstep(radius+.28*t,radius+.95,d);
          if(cover<.002)transformed=vec3(0.);
        }`,emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*uNight*.22;`},`prop`+e)}var U=-1,W=-2,G=-3,K=-4,no=-5,ro=-6,q=2367268,J=0xf2eee1,Y=0xd3a355,io=2564902,X=2109513,Z=class{xyz=[];tags=[];ix=[];ring(e,t,n,r,i=7,a=1){let o=this.xyz.length/3,s=new p(Math.max(0,e));for(let c=0;c<r.length;c++){let[l,u,d,f=0]=r[c];for(let r=0;r<i;r++){let p=(r+.5)*Math.PI*2/i;if(this.xyz.push(f+u*Math.cos(p),l,n+d*Math.sin(p)),e<0?this.tags.push(e,a,0,t):this.tags.push(s.r*a,s.g*a,s.b*a,t),c){let e=o+(c-1)*i+r,t=o+(c-1)*i+(r+1)%i;this.ix.push(e,e+i,t,t,e+i,t+i)}}}for(let c of[0,r.length-1]){let l=r[c],u=this.xyz.length/3,d=o+c*i;this.xyz.push(l[3]??0,l[0],n),e<0?this.tags.push(e,a*.8,0,t):this.tags.push(s.r*a,s.g*a,s.b*a,t);for(let e=0;e<i;e++){let t=d+e,n=d+(e+1)%i;this.ix.push(u,c?n:t,c?t:n)}}}oval(e,t,n,r,i,a,o,s,c=6){this.ring(e,t,i,[[r-o,a*.4,s*.4,n],[r,a,s,n],[r+o,a*.42,s*.42,n]],c)}add(e,t,n){let r=this.xyz.length/3,i=n.attributes.position,a=new p(Math.max(0,e));for(let n=0;n<i.count;n++)this.xyz.push(i.getX(n),i.getY(n),i.getZ(n)),e<0?this.tags.push(e,1,0,t):this.tags.push(a.r,a.g,a.b,t);if(n.index)for(let e=0;e<n.index.count;e++)this.ix.push(r+n.index.getX(e));else for(let e=0;e<i.count;e++)this.ix.push(r+e)}box(e,t,n,r,i,a,o,s,c=0){this.add(e,t,new h(a,o,s).rotateZ(c).translate(n,r,i))}line(e,t,n,r,i,a,o,s,c){let l=new E(a-n,o-r,s-i),u=new v(c,c,l.length(),5,1,!0);this.add(e,t,u.applyQuaternion(new w().setFromUnitVectors(new E(0,1,0),l.normalize())).translate((n+a)/2,(r+o)/2,(i+s)/2))}end(){let e=new S;return e.setAttribute(`position`,new g(this.xyz,3)),e.setAttribute(`aTag`,new g(this.tags,4)),e.setIndex(this.ix),e.computeVertexNormals(),e}};function ao(e,t){let n=t>0,r=t===1,i=new Z,a=r?8:n?4:10;if(i.ring(U,0,0,n?[[.793,.166,.222],[1.008,.149,.194],[1.274,.156,.215,.011],[1.341,.161,.24],[1.4,.112,.19],[1.449,.094,.105]]:[[.79,.166,.222,-.004],[.81,.167,.224,-.004],[.887,.158,.212,-.005],[.927,.151,.198,.012],[.964,.141,.184,.004],[.993,.149,.193,.012],[1.02,.141,.186,.008],[1.18,.14,.194,.012],[1.276,.153,.214,.014],[1.32,.147,.23,.009],[1.359,.132,.237,-.004],[1.389,.111,.215,-.005],[1.417,.098,.153],[1.446,.077,.096]],a),!n){for(let e=0;e<a;e++)i.tags[e*4+1]=.68;for(let e=0;e<i.xyz.length/3-2;e++){let t=i.xyz[e*3],n=i.xyz[e*3+1],r=i.xyz[e*3+2],a=Math.max(0,1-Math.abs(n-.97)*5.5);i.xyz[e*3+1]+=a*(.023*Math.sin(17*r+8*t)+.009*Math.sin(41*r)),i.xyz[e*3]+=a*.008*Math.cos(36*r+21*n),i.tags[e*4+1]*=1-.23*a*(.6+.4*Math.cos(n*114))-.31*Math.max(0,(Math.abs(r)-.12)*10)*Math.max(0,1-Math.abs(n-1.225)*6)}}e?(i.ring(W,6,0,n?[[.123,.223,.284],[.91,.15,.19]]:[[.12,.206,.257],[.16,.199,.25],[.48,.19,.23],[.8,.144,.19,-.004],[.91,.131,.171]],a+2),n||i.ring(W,6,0,[[.116,.208,.261],[.144,.205,.258]],a+2,.74)):n||i.ring(W,0,0,[[.737,.105,.143,-.015],[.83,.133,.166,-.005],[.9,.122,.157]],8);for(let t of[-1,1]){let o=.094*t,s=.228*t;if(e||i.ring(W,t,o,n?[[.397,.083,.077],[.852,.11,.092]]:[[.394,.062,.065,.003],[.439,.076,.078,.008],[.49,.078,.079,.005],[.72,.111,.099,-.008],[.851,.103,.091,-.009]],a),e||i.ring(W,2*t,o,n?[[.065,.07,.07],[.47,.086,.079]]:[[.073,.069,.067],[.108,.076,.072],[.139,.067,.068,-.009],[.168,.073,.072],[.252,.065,.06,-.01],[.272,.069,.063,-.012],[.315,.079,.076,-.018],[.427,.075,.076,.003],[.475,.062,.065]],a,.87),i.ring(io,2*t,o,[[.009,.154,.071,.054],[.052,.157,.074,.057],[.116,.086,.064]],r?6:n?4:7),n||i.ring(9537402,2*t,o,[[.002,.154,.073,.055],[.024,.155,.074,.055]],7),i.ring(U,3*t,s,n?[[1.011,.071,.065],[1.324,.083,.075],[1.392,.053,.046]]:[[1.011,.071,.066],[1.029,.072,.066],[1.062,.063,.057],[1.104,.068,.061],[1.123,.065,.061],[1.19,.074,.064],[1.292,.083,.075],[1.344,.081,.077],[1.383,.069,.059,-.006],[1.395,.045,.042,-.009]],a,.91),i.ring(e?U:no,4*t,s,n?[[.734,.044,.041],[1.065,.061,.056]]:[[.75,.036,.031],[.799,.039,.034],[.887,.051,.043],[.964,.061,.052],[1.012,.059,.052],[1.084,.053,.048]],a,.96),r?(i.oval(G,4*t,.01,.702,s,.055,.084,.035,6),i.oval(G,4*t,.048,.707,s-t*.024,.017,.038,.016,4)):n&&i.ring(G,4*t,s,[[.635,.041,.027],[.766,.049,.037]],4),!n){i.ring(G,t*4,s,[[.674,.037,.017,.005],[.698,.047,.026,.006],[.73,.043,.029,.009],[.773,.033,.029]],8);for(let e=0;e<4;e++){let n=e*.022-.025;i.line(G,t*4,n,.705,s,n+.004,.653+Math.abs(e-1.6)*.006,s-.008*t,.011),i.line(G,t*4,n+.004,.656+Math.abs(e-1.6)*.006,s-.008*t,n+.008,.622+Math.abs(e-1.6)*.012,s-.027*t,.009)}i.line(G,t*4,.031,.738,s-t*.012,.061,.704,s-t*.029,.017),i.oval(G,t*4,.058,.695,s-t*.033,.014,.027,.014)}}if(i.ring(G,0,0,[[1.407,.075,.066],[1.556,.063,.057,.002]],a,.76),n){if(i.ring(G,5,0,[[1.489,.073,.068,.042],[1.6,.121,.103,.012],[1.69,.105,.093]],r?9:5),r){i.oval(G,5,.129,1.57,0,.023,.027,.017,5);for(let e of[-1,1])i.oval(ro,5,.122,1.61,e*.034,.006,.008,.019,4);i.line(8602932,5,.122,1.535,-.023,.122,1.535,.023,.003)}if(r){i.ring(K,5,0,[[1.551,.054,.082,-.055],[1.618,.088,.103,-.025],[1.666,.13,.109],[1.713,.112,.094],[1.739,.061,.056]],9);for(let e of[-1,1])i.oval(G,5,.004,1.584,e*.099,.015,.031,.011,4)}else i.ring(K,5,0,[[1.549,.071,.086,-.042],[1.666,.135,.115],[1.739,.089,.077]],6)}else i.ring(U,0,0,[[1.424,.105,.145],[1.442,.093,.111],[1.453,.081,.092]],12,.73),function(e){let t=e.xyz.length/3,n=[[1.488,.036,.032,.078],[1.499,.065,.057,.057],[1.517,.078,.072,.043],[1.534,.088,.081,.035],[1.551,.096,.089,.026],[1.572,.103,.095,.018],[1.588,.108,.096,.014],[1.604,.108,.095,.009],[1.621,.113,.095,.01],[1.64,.112,.095,.009],[1.671,.109,.094,.006],[1.699,.095,.083,.003],[1.722,.061,.06]];e.ring(G,5,0,n,24);let r=[.68,.94,.87,.97,.9,1.02,.95,.68,.91,1,.96,.84,.77];for(let i=0;i<n.length;i++)for(let a=0;a<24;a++){let o=t+i*24+a,s=Math.abs(e.xyz[3*o+2]);if(e.xyz[3*o]<-.015)continue;let c=Math.max(0,1-Math.abs(s-.046)/.043);e.xyz[o*3]+=c*(i===5||i===6?.009:i>=7?.005:.002),e.tags[o*4+1]=r[i];let l=1.515+Math.max(0,s-.019)*.77;e.tags[o*4+2]=Math.max(0,Math.min(1,(l+.009-n[i][0])/.017))}e.ring(G,5,0,[[1.554,.008,.012,.125],[1.56,.015,.019,.131],[1.568,.018,.016,.135],[1.581,.014,.011,.132],[1.61,.01,.009,.12],[1.625,.006,.01,.118]],10,.94),e.oval(6368806,11,.124,1.533,0,.0035,.0036,.026,10),e.oval(0xad6554,12,.123,1.528,0,.004,.004,.019,9);for(let t of[-1,1])e.oval(G,5,.13,1.562,t*.013,.009,.006,.009),e.oval(7355696,5,.138,1.559,t*.011,.003,.002,.004),e.oval(G,5,.005,1.583,.095*t,.019,.033,.016,8),e.oval(9852992,5,.008,1.585,.105*t,.009,.019,.004),e.oval(0xd8bca3,10,.114,1.604,.035*t,.007,.0058,.018,8),e.oval(3153176,10,.118,1.604,.035*t,.005,.0061,.0066,8),e.oval(0xf6dfbe,10,.123,1.606,.035*t-.001,.0012,.0013,.0014,4),e.line(5189668,10,.12,1.604,.018*t,.121,1.61,.034*t,.0017),e.line(5189668,10,.121,1.61,.034*t,.11,1.605,.055*t,.002),e.line(ro,5,.123,1.622,.015*t,.117,1.627,.046*t,.0038),e.line(ro,5,.118,1.627,.044*t,.098,1.623,.068*t,.0029),e.line(8404018,5,.126,1.536,.005*t,.117,1.535,.026*t,.0027);let i=e.xyz.length/3;e.ring(K,5,0,[[1.664,.121,.102,.005],[1.683,.126,.104,.004],[1.714,.106,.094,.001],[1.734,.074,.068,-.004],[1.743,.038,.037,-.01]],24);for(let t=0;t<24;t++){let n=(t+.5)*Math.PI*2/24,r=Math.cos(n),a=.112*Math.max(0,-r)+.048*Math.max(0,1-Math.abs(r-.18)*2.1)+.006*Math.sin(n*5);e.xyz[3*(i+t)+1]-=a,e.xyz[3*(i+24+t)+1]-=.57*a,e.xyz[3*(i+t)]-=.016*Math.max(0,-r)*r,e.tags[4*(i+t)+1]=.69,e.tags[4*(i+48+t)+1]=.88+.22*Math.cos(n*7)}}(i);return i.end()}function oo(e){let t=new Z;switch(e){case`scarf`:t.ring(K,5,0,[[1.348,.14,.19,-.044],[1.51,.12,.132,-.019],[1.673,.139,.128],[1.762,.093,.087]],6);break;case`pack`:t.box(X,0,-.199,1.16,0,.174,.39,.315);break;case`worker`:case`turban`:case`hat`:t.oval(e===`worker`?0xefb226:J,5,0,1.714,0,.167,.085,.158),e===`hat`&&t.oval(0xbc9d64,5,.018,1.67,0,.223,.018,.21);break;case`umbrella`:t.ring(X,0,.21,[[1.88,.59,.59,.27],[2.09,.13,.13,.27]],7),t.box(q,0,.27,1.49,.21,.027,.92,.027);break;case`market`:t.oval(0xc2a061,4,0,.48,.251,.17,.217,.13,5);break;case`chair`:t.box(5460034,7,0,.386,0,.418,.05,.436),t.box(5460034,7,-.21,.46,0,.042,.92,.42);for(let e of[-1,1])t.box(5460034,7,.183,.183,e*.18,.03,.37,.03);break;case`cart`:t.box(4814185,7,1,.69,0,.91,.186,.74),t.box(0xc98329,7,1,.805,0,.82,.086,.674);for(let e of[-1,1])t.line(7950650,7,.38,.91,e*.224,.69,.73,e*.26,.026),t.add(q,7,new v(.304,.304,.059,8).rotateX(Math.PI/2).translate(.98,.312,e*.414));break;case`bread`:case`tray`:case`delivery`:if(e!==`tray`){for(let e of[-.42,.6])t.add(q,7,new a(.313,.036,3,9).translate(e,.35,0));t.box(X,7,.084,.601,0,1.05,.069,.047),t.line(X,7,.6,.35,0,.36,1,0,.031)}e===`delivery`?t.box(0xe39523,0,-.32,1.178,0,.369,.446,.465):t.box(0xc79551,e===`tray`?13:7,0,e===`tray`?1.823:1.928,0,1.48,.106,.98);break;case`dog`:case`cat`:t.oval(U,0,.003,.41,0,.396,.177,.148,5),t.oval(U,0,.365,.605,0,.18,.164,.142,5);for(let e of[-1,1])for(let n of[-1,1])t.box(U,e*(n<0?9:1),n*.264,.184,.079*e,.06,.36,.064)}return t.end()}function so(e){return e.keep||e.age<0?e.kit:e.kit===`plain`&&e.robe&&e.m===1&&e.id%3!=0?`takeya`:e.kit===`scarf`&&e.robe&&e.sh[0]<.05&&e.id%4==0?`niqab`:e.kit===`officer`&&e.id%3==0?`traffic`:e.site?.kind===`army`||e.site?.kind===`military`||e.site?.kind===`guard`&&e.kit===`cap`&&Math.abs(e.site.x-8203)<74&&Math.abs(e.site.z+4940)<70?`army`:e.kit}var co={scarf:`scarf`,student:`scarf`,wrap:`scarf`,shopping:`scarf`,bride:`scarf`,niqab:`scarf`,pack:`pack`,uniform:`pack`,worker:`worker`,turban:`turban`,takeya:`turban`,hat:`hat`,umbrella:`umbrella`,market:`market`,cart:`cart`,chair:`chair`,tawla:`chair`,guard:`chair`,delivery:`delivery`,tray:`tray`,bread:`bread`,cat:`cat`,dog:`dog`};function lo(e){let t=new Z;if(e===`scarf`||e===`wrap`||e===`student`||e===`shopping`||e===`bride`||e===`niqab`){let n=[[1.438,.145,.151,0],[1.472,.139,.136,0],[1.493,.144,.119,.29],[1.528,.135,.117,.625],[1.589,.135,.121,.812],[1.63,.138,.119,.746],[1.651,.142,.119,.52],[1.665,.144,.118,.14],[1.675,.144,.117,0],[1.705,.131,.107,0],[1.738,.102,.091,0],[1.76,.063,.054,0],[1.769,0,0,0]];for(let e=0;e<n.length;e++){let[r,i,a,o]=n[e];for(let n=0;n<=18;n++){let s=o+(Math.PI*2-2*o)*n/18,c=n===0||n===18,l=Math.cos(s*6+r*16)*Math.min(1,a*18),u=t.xyz.length/3;t.xyz.push(-.008+i*Math.cos(s),r+.004*l,a*Math.sin(s)),t.tags.push(K,c&&o?.63:.955+.075*l,0,5),e&&n&&t.ix.push(u-18-2,u-1,u-18-1,u-18-1,u-1,u)}}let r=t.xyz.length;t.ring(K,0,0,[[1.238,.165,.176,.026],[1.279,.171,.193,.019],[1.311,.17,.192,.017],[1.33,.176,.192,.014],[1.365,.175,.185,.005],[1.393,.167,.174],[1.415,.17,.169],[1.46,.151,.155],[1.483,.137,.142]],18);for(let e=r;e<t.xyz.length-6;e+=3){let n=t.xyz[e],r=t.xyz[e+1],i=t.xyz[e+2],a=Math.max(0,1-(r-1.238)*4.4);t.xyz[e+1]+=a*Math.min(.133,.129-.66*n-.29*i),t.tags[e/3*4+1]=.83+.19*Math.cos((r-1.275)*80+i*4)}e===`niqab`&&(t.ring(K,5,0,[[1.438,.158,.145],[1.496,.166,.131],[1.56,.168,.115],[1.59,.156,.113]],16,.76),t.ring(K,5,0,[[1.624,.143,.122],[1.682,.148,.127]],16,.85)),(e===`wrap`||e===`shopping`)&&(t.ring(K,0,.108,[[1.018,.021,.041,.139],[1.187,.026,.069,.14],[1.344,.037,.077,.131],[1.415,.034,.063,.103]],7,.87),t.oval(Y,0,.166,1.337,.091,.011,.016,.016))}if(e===`long`||e===`glasses`||e===`carrier`){t.ring(K,5,0,[[1.314,.065,.155,-.099],[1.51,.092,.124,-.077],[1.675,.114,.12,-.026],[1.746,.099,.088]],9);for(let e of[-1,1])t.oval(K,5,.014,1.491,.108*e,.052,.164,.032);if(e===`glasses`||e===`carrier`){for(let e of[-1,1])t.line(q,5,.144,1.624,.012*e,.126,1.624,.088*e,.0047),t.line(q,5,.144,1.624,.012*e,.144,1.59,.02*e,.0036),t.line(q,5,.126,1.624,.088*e,.126,1.59,.081*e,.0036),t.line(q,5,.144,1.59,.02*e,.126,1.59,.081*e,.0033),t.line(q,5,.13,1.616,e*.09,.001,1.621,e*.11,.006);t.box(q,5,.141,1.615,0,.015,.009,.04)}}if(e===`tie`||e===`groom`){if(t.ring(J,0,0,[[1.175,.026,.012,.133],[1.4,.022,.091,.116],[1.454,.037,.078,.08]],7),e===`groom`){for(let e of[-1,1])t.oval(q,0,.152,1.383,.038*e,.017,.031,.039);t.oval(0xa93937,0,.134,1.336,-.126,.018,.031,.026)}else t.ring(9381672,0,0,[[1.05,.009,.012,.133],[1.09,.013,.036,.141],[1.32,.016,.017,.164],[1.406,.015,.029,.144]],6);t.box(J,0,.125,1.316,-.118,.013,.024,.07);for(let e of[-1,1])t.line(U,0,.099,1.408,.117*e,.166,1.252,.021*e,.018)}if(e===`tie`||e===`turban`)for(let e of[-1,1])t.line(K,5,.13,1.547,.001*e,.126,1.546,.019*e,.0066),t.line(K,5,.126,1.546,.016*e,.114,1.536,.034*e,.005);if(e===`turban`||e===`takeya`){t.ring(U,0,0,[[1.075,.009,.017,.147],[1.32,.012,.019,.154],[1.426,.012,.019,.107]],6,.63);for(let e=0;e<4;e++)t.oval(J,0,.164-Math.max(0,e-2)*.026,1.125+.075*e,0,.006,.007,.007,4);if(t.ring(U,0,-.092,[[1.11,.009,.029,.128],[1.127,.011,.045,.128],[1.244,.01,.046,.134]],6,.87),t.ring(U,0,-.092,[[1.229,.012,.047,.134],[1.247,.013,.047,.135]],6,.69),e===`takeya`){t.ring(J,5,0,[[1.657,.137,.118],[1.708,.131,.119],[1.75,.094,.091],[1.763,.048,.043]],14);for(let e of[1.668,1.68])t.ring(0xb8b098,5,0,[[e,.138,.12],[e+.004,.138,.12]],14)}else for(let e=0;e<3;e++){let n=t.xyz.length,r=1.643+e*.036,i=.151-e*.007;t.ring(e===1?0xdcd6c6:J,5,0,[[r,i-.014,i-.023],[r+.021,i,i-.009],[r+.047,i-.004,i-.017],[r+.068,i-.038,i-.042]],16);for(let r=n;r<t.xyz.length;r+=3)t.xyz[r+1]+=(e===1?-.13:.115)*t.xyz[r+2]}}let n=e===`officer`||e===`traffic`;if(e===`army`||n||e===`guard`||e===`medic`||e===`cap`||e===`hat`||e===`pack`){for(let e of[-1,1])t.ring(U,0,.057*e,[[1.357,.009,.009,.146],[1.401,.02,.053,.111],[1.45,.019,.037,.073]],7,.78);t.line(U,0,.158,1.259,0,.161,1.333,0,.009);for(let e=0;e<3;e++)t.oval(J,0,e===2?.147:.167,1.265+.052*e,0,.005,.006,.006,5);if(e===`army`||n||e===`medic`||e===`guard`)for(let e of[-1,1])t.ring(U,0,.094*e,[[1.137,.011,.029,.134],[1.159,.018,.045,.133],[1.251,.017,.046,.14]],6,.84),t.ring(U,0,.094*e,[[1.226,.014,.047,.146],[1.251,.017,.047,.145]],6,.7),t.oval(Y,0,.161,1.237,.094*e,.005,.007,.007,4)}if(e===`army`){t.oval(5656881,5,-.006,1.698,.026,.153,.075,.15,10),t.oval(Y,5,.134,1.687,-.032,.012,.024,.022),t.ring(5391924,0,0,[[.865,.174,.215],[.923,.164,.212]],10);for(let e of[-1,1])t.box(5391924,0,.156,.88,e*.097,.07,.127,.102),t.box(6641975,0,0,1.4,e*.173,.11,.017,.127)}if(e===`traffic`){for(let e of[-1,1])t.line(0xd9d542,0,.066,1.422,e*.137,.151,1.036,e*.098,.028),t.ring(J,3*e,e*.228,[[1.14,.081,.075],[1.195,.081,.075]],9);t.ring(0xd6db4c,0,0,[[.956,.162,.211,.01],[1.026,.166,.209,.01]],12),t.ring(J,0,0,[[.971,.166,.214,.01],[1.009,.17,.212,.01]],12)}if(e===`hat`){for(let e of[-1,1])t.line(q,0,.059,1.43,.103*e,.189,1.115,.048*e,.009);t.box(q,0,.195,1.092,0,.063,.098,.154),t.oval(4671303,0,.232,1.09,0,.046,.048,.048),t.oval(2174263,0,.266,1.09,0,.017,.036,.039)}if(e===`hat`||n||e===`cap`||e===`delivery`){let r=e===`hat`?0xdcc48c:n?U:e===`delivery`?0xf59c19:X;if(t.ring(r,5,0,[[1.656,.143,.125],[1.735,.146,.129],[1.79,.094,.082]],9),t.ring(e===`hat`?7622708:q,5,0,[[1.663,.15,.131],[1.685,.15,.131]],9),t.oval(r,5,e===`hat`?0:.126,1.659,0,e===`hat`?.23:.098,.014,e===`hat`?.211:.114,10),n){t.oval(Y,5,.15,1.714,0,.012,.027,.02),t.ring(q,0,0,[[.857,.173,.218],[.925,.169,.213]],8),t.box(Y,0,.168,.896,0,.012,.044,.075);for(let e of[-1,1])t.box(X,0,0,1.405,.184*e,.085,.022,.108),t.box(Y,0,.139,1.287,.091*e,.012,.024,.068)}}if(e===`cap`){t.box(q,5,-.139,1.675,.004,.012,.019,.084),t.box(Y,5,-.146,1.675,.017,.007,.016,.016);for(let e of[-1,1])t.line(U,0,-.144,1.27,0,-.116,1.293,e*.114,.005),t.line(U,0,-.116,1.293,e*.114,-.078,1.313,e*.167,.005),t.ring(no,4*e,.228*e,[[.76,.044,.038],[.795,.045,.039]],9,.76)}if(e===`curly`||e===`fan`)for(let e=0;e<16;e++)t.oval(K,5,.099*Math.cos(e*.3927),1.699+.014*Math.sin(e*4),.087*Math.sin(e*.3927),.042+.008*Math.cos(e),.049+.013*Math.sin(e*3),.038,5);if(e===`uniform`||e===`student`||e===`pack`||e===`delivery`){let n=e===`delivery`?0xf2a123:e===`student`?9191993:X;if(e===`delivery`){t.box(n,0,-.319,1.173,0,.362,.439,.459),t.box(q,0,-.319,1.344,0,.374,.035,.468),t.box(n,0,-.317,1.389,0,.381,.069,.474);for(let e of[1.018,1.247])t.box(J,0,-.32,e,0,.372,.026,.465);for(let e of[-1,1])t.box(q,0,-.505,1.337,e*.132,.018,.104,.044)}else t.ring(n,0,0,[[.954,.072,.151,-.192],[1.002,.102,.186,-.192],[1.285,.105,.184,-.189],[1.368,.083,.141,-.182],[1.39,.052,.081,-.179]],10),t.line(q,0,-.194,1.371,-.061,-.194,1.418,0,.013),t.line(q,0,-.194,1.418,0,-.194,1.371,.061,.013),t.box(q,0,-.291,1.23,0,.012,.029,.315),t.box(n,0,-.3,1.088,0,.052,.136,.255),t.box(J,0,-.328,1.1,0,.008,.024,.106);for(let e of[-1,1])t.line(n,0,-.154,1.326,e*.141,.057,1.411,e*.161,.023),t.line(n,0,.057,1.411,e*.161,.119,1.31,e*.147,.023),t.line(n,0,.119,1.31,e*.147,.111,1.087,e*.129,.022),t.line(n,0,.111,1.087,e*.129,-.119,1.008,e*.151,.019),t.box(q,0,.129,1.132,e*.133,.009,.034,.051);if(e===`uniform`){for(let e of[-1,1])t.line(J,0,.111,1.434,e*.075,.154,1.365,e*.028,.022);t.box(X,0,.156,1.279,0,.014,.196,.035),t.box(3625348,0,.154,1.245,-.074,.013,.057,.043)}}if(e===`football`||e===`fan`){for(let e of[-1,1])t.ring(J,3*e,e*.228,[[1.068,.075,.07],[1.104,.076,.071]]);for(let e=0;e<7;e++){let n=e===0||e===3||e===6,r=e===0?.088:e===3?-.088:e===6?0:e===1||e===5?.044:-.044,i=n?0:e===1||e===2?.046:-.046;t.box(-7-e,0,-.126,1.232+r,i,.02,n?.022:.082,n?.096:.022)}t.ring(J,0,-.091,[[1.243,.008,.013,.144],[1.273,.012,.034,.144],[1.304,.012,.034,.144]],6),t.box(0xac4737,0,.159,1.285,-.091,.007,.016,.042)}if(e===`bride`){for(let e=-4;e<=4;e++)t.oval(e%2?Y:J,5,.132*Math.cos(e*.28),1.73-.006*Math.abs(e),.127*Math.sin(e*.28),.014,.02,.014);for(let e of[.104,.172])t.ring(0xe9d7ae,6,0,[[e,.241,.306],[e+.02,.239,.304]],14);t.ring(J,6,0,[[.104,.239,.303],[.32,.22,.278],[.79,.167,.211]],14),t.ring(0xcca871,0,0,[[.994,.151,.197,.009],[1.028,.15,.195,.01]],10);for(let e of[-1,1])t.oval(J,5,.085,1.49,.106*e,.009,.019,.009)}if(e===`carrier`){for(let e of[-1,1])t.line(q,4,.008,.71,.24,e*.061,.611,.254,.011);t.box(4487808,4,0,.467,.275,.46,.205,.292),t.box(J,4,0,.571,.275,.476,.085,.306),t.box(q,4,.232,.48,.275,.007,.166,.228),t.oval(0xe49b4c,4,.237,.486,.275,.021,.062,.063);for(let e of[-1,1])t.oval(q,4,.258,.494,.275+e*.025,.008,.009,.009),t.ring(0xe49b4c,4,.275+e*.046,[[.519,.017,.024,.237],[.565,.002,.003,.237]],5);for(let e=-3;e<=3;e++)t.box(J,4,.267,.48,.275+e*.034,.006,.167,.005);for(let e=-3;e<=3;e++)t.box(q,4,e*.049,.49,.424,.021,.052,.008)}if(e===`tissues`){for(let e=0;e<4;e++){let n=e===0?4:-4,r=e===0?.22:-.22,i=.7+(e>0?(e-2)*.04:0);t.box(e%2?4628420:6466436,n,.018,i,r,.144,.04,.1),t.box(J,n,.022,i,r+.051,.084,.029,.005)}t.box(J,4,.079,.682,.22,.045,.048,.064,-.38)}if(e===`loaf`){for(let e of[-1,1])t.line(J,4,0,.72,.224,.115*e,.585,.258,.011);for(let e=0;e<5;e++)t.oval(e%2?0xebba73:0xe2a05b,4,0,.441+e*.032,.26,.163,.028,.139,9)}if(e===`market`||e===`shopping`){if(e===`shopping`){for(let e of[-1,1])t.line(0xbadbd4,4,.022,.71,.253,e*.089,.514,.39,.015);t.oval(5281919,4,.029,.372,.387,.142,.185,.116)}for(let e of[-1,1])t.line(J,4,0,.724,.227,e*.11,.558,.227,.013);t.oval(0xd1a551,4,0,.445,.228,.17,.185,.124);for(let e=0;e<3;e++)t.oval(e===1?6652470:0xbf4830,4,e*.086-.086,.589,.226,.06,.069,.054)}if(e===`worker`){t.oval(0xefac1d,5,0,1.692,0,.161,.121,.143,10),t.oval(0xffc62e,5,.039,1.661,0,.194,.017,.158,10),t.box(0xffc62e,5,.016,1.782,0,.178,.066,.046);for(let e of[-1,1])t.line(J,0,.096,1.405,e*.155,.14,1.129,e*.087,.024);for(let e of[1.021,1.118])t.ring(J,0,0,[[e,.169,.207,.008],[e+.043,.17,.21,.008]],10)}if(e===`umbrella`){t.line(q,0,.272,.987,.214,.272,2.12,.214,.011),t.line(7359025,0,.272,.976,.214,.272,1.138,.214,.022),t.ring(X,0,.214,[[1.878,.596,.61,.272],[2.009,.395,.41,.272],[2.097,.028,.028,.272]],8),t.ring(9281195,0,.214,[[1.865,.6,.614,.272],[1.891,.585,.598,.272]],8);for(let e=0;e<8;e++){let n=(e+.5)*Math.PI/4;t.line(5532033,0,.272,2.099,.214,.272+.395*Math.cos(n),2.012,.214+.41*Math.sin(n),.006)}}if(e===`phone`&&(t.box(q,4,0,.709,.206,.081,.158,.019),t.box(5731723,4,0,.708,.195,.071,.14,.005),t.oval(0x9bacb4,4,.023,.654,.218,.009,.009,.005)),e===`tea`){t.add(0xdbc69f,4,new v(.221,.206,.028,12).rotateZ(-Math.PI/2).translate(.061,.681,.228));for(let e=0;e<4;e++){let n=.622+.12*(e&1),r=.17+.115*(e>>1);t.box(9977877,4,.128,n,r,.112,.068,.068),t.box(J,4,.19,n,r,.013,.079,.079),t.line(0xb8ab9b,4,.168,n,r,.245,n+.029,r,.006)}}if(e===`sweep`){t.line(0xa97849,4,.04,.966,.232,-.064,-.065,.232,.019),t.box(8606776,4,-.064,-.072,.232,.312,.112,.087);for(let e of[1,1.187])t.ring(J,0,0,[[e,.179,.213],[e+.042,.182,.217]],8)}if(e===`cat`||e===`dog`){let n=e===`cat`;t.oval(U,0,0,.41,0,.39,.157,.139,8),t.oval(U,0,.284,.506,0,.16,.196,.135),t.oval(U,0,.405,.629,0,.156,.149,.141),t.oval(J,0,.526,.588,0,n?.066:.117,.073,.096),t.oval(q,0,n?.579:.624,.61,0,.031,.026,.039);for(let e of[-1,1]){t.ring(U,0,e*.089,[[.703,.082,.062,.393],[.843,.012,.012,.354]],5),t.oval(q,0,.536,.659,e*.067,.021,.017,.016);for(let n of[-1,1]){let r=.264*n;t.ring(U,e*(n<0?9:1),e*.082,[[.025,.036,.026,r],[.24,.04,.036,r-.036],[.46,.082,.056,r]]),t.oval(J,e*(n<0?9:1),r+.019,.035,e*.082,.062,.034,.039)}}t.line(U,8,-.298,.46,0,-.54,.596,0,.035),t.line(U,8,-.54,.596,0,-.571,.824,0,.027)}if(e===`stick`&&(t.line(5255713,4,.012,.75,.229,-.409,.149,.239,.017),t.oval(q,4,-.409,.149,.239,.023,.024,.023),t.line(9262646,4,-.034,.732,.229,.059,.678,.229,.027),t.line(Y,4,-.045,.67,.231,-.062,.646,.232,.019)),e===`smoke`&&(t.line(J,4,.046,.666,.212,.088,.613,.206,.006),t.oval(0xfb8138,4,.088,.613,.206,.007,.007,.007,5)),e===`beads`){for(let e=0;e<19;e++){let n=e*.3307;t.oval(e%5==0?Y:6238233,4,-.081+.105*Math.cos(n),.657+.046*Math.sin(n),.23,.01,.01,.01,4)}t.line(Y,4,-.177,.65,.23,-.25,.65,.24,.01);for(let e of[-1,1])t.oval(3944752,7,-.48,.026,e*.094,.136,.027,.056,7),t.oval(7950653,7,-.45,.059,e*.094,.074,.034,.056,7)}if(e===`cart`){for(let e of[-1,1]){t.add(q,7,new a(.281,.027,4,15).translate(.98,.313,.414*e));for(let n=0;n<5;n++)t.box(8682350,7,.98,.313,.414*e,.56,.012,.012,n*.628);t.line(7950650,7,.398,.898,.215*e,1.38,.606,.316*e,.028),t.box(4687484,7,1,.694,e*.36,.91,.177,.042),t.box(0xe6b157,7,1,.76,e*.387,.91,.026,.016),t.box(7950651,7,1+e*.44,.694,0,.041,.177,.74)}t.box(7950651,7,1,.616,0,.91,.093,.767),t.box(q,7,.98,.313,0,.054,.059,.86),t.box(3233615,7,1,.458,0,.46,.26,.41);for(let e=0;e<20;e++)t.oval(e%3?0xec8e29:0xa7ae4a,7,.668+e%5*.163,.79+.041*Math.sin(e*2),.17*((e>>2)%4-1.5),.098,.084,.09,6)}if(e===`guard`||e===`chair`||e===`tawla`){let n=e===`guard`?6444100:2122579;for(let e of[-1,1]){for(let r of[-1,1])t.line(n,7,.197*r,0,.21*e,.164*r,.398,.177*e,.025);t.line(n,7,-.175,.395,.192*e,-.246,.88,.195*e,.026)}t.box(n,7,0,.388,0,.437,.055,.448);for(let e=0;e<3;e++)t.box(n,7,-.234+.011*e,.864-e*.086,0,.045,.062,.436);if(e===`guard`){t.oval(X,5,0,1.719,0,.151,.074,.132,10),t.oval(X,5,.117,1.664,0,.121,.014,.122,9);for(let e of[-1,1])t.box(X,0,0,1.413,e*.163,.097,.023,.127);t.box(J,0,.148,1.29,-.087,.015,.057,.095),t.box(X,0,.159,1.297,-.088,.013,.021,.076)}if(e===`tawla`){t.line(q,7,.8,0,0,.8,.58,0,.054),t.oval(6178354,7,.8,.032,0,.27,.022,.26,10),t.oval(0xbd9a68,7,.8,.594,0,.454,.032,.45,12),t.box(7356711,7,.8,.648,0,.435,.048,.397),t.box(0xba874f,7,.8,.672,0,.407,.012,.37);for(let e of[-1,1]){for(let n=0;n<6;n++){let r=(n-2.5)*.057;t.box(n%2?J:7550242,7,.8+e*.122,.683,r,.136,.009,.028),n%3!=0&&t.oval(e>0?J:q,7,.8+e*.151,.699,r,.026,.011,.026)}t.line(9783325,7,.8+e*.2,.619,.289,.8+e*.2,.74,.289,.038)}t.oval(3766137,7,.5,.137,.53,.113,.136,.109,8),t.line(Y,7,.5,.217,.53,.5,.738,.53,.028),t.oval(Y,7,.5,.677,.53,.106,.017,.105,10),t.oval(9255713,7,.5,.758,.53,.057,.054,.057),t.oval(0xe86125,7,.5,.807,.53,.043,.012,.041),t.line(7488049,7,.5,.436,.53,.203,.28,.41,.016),t.line(7488049,7,.203,.28,.41,.27,.804,.24,.016)}}if(e===`medic`){for(let e of[-1,1])t.line(X,0,.052,1.45,e*.091,.15,1.296,e*.086,.012),t.line(X,0,.15,1.296,e*.086,.164,1.238,0,.009);t.oval(9147283,0,.169,1.232,0,.019,.032,.031),t.box(5410458,0,.147,1.263,-.115,.016,.074,.069)}if(e===`bread`||e===`delivery`||e===`tray`){if(e!==`tray`){for(let e of[-.42,.6]){t.add(q,7,new a(.316,.031,5,16).translate(e,.35,0));for(let n=0;n<5;n++)t.box(9934212,7,e,.35,0,.616,.009,.009,n*.628)}for(let[e,n,r,i]of[[-.42,.35,-.08,.903],[-.42,.35,.064,.307],[.064,.307,-.097,.903],[-.068,.803,.4,.814],[.064,.307,.4,.814],[.6,.35,.356,1.01]])t.line(3697265,7,e,n,0,r,i,0,.024);t.box(q,7,-.078,.892,0,.244,.062,.156),t.box(q,7,.356,1.018,0,.03,.03,.512)}if(e===`bread`||e===`tray`){let n=t.xyz.length;t.oval(J,7,0,1.836,0,.118,.042,.125,9),t.box(0xb48853,7,0,1.891,0,1.48,.054,.98);for(let e of[-1,1])t.box(8605738,7,0,1.944,e*.47,1.48,.067,.047);for(let e=0;e<15;e++){let n=(e%5-2)*.282,r=((e/5|0)-1)*.294;t.ring(e%3?0xe6b46b:0xf0c37b,7,r,[[1.92,.14,.14,n],[1.981,.142,.142,n],[2.011,.101,.101,n]],7)}if(e===`tray`){for(let e=n+1;e<t.xyz.length;e+=3)t.xyz[e]-=.105;for(let e=n/3*4+3;e<t.tags.length;e+=4)t.tags[e]=13}}}return t.end()}var uo=`
attribute vec4 aTag,iMove,iPose,iArm;
// Pack the local handhold and variation into the four palette alpha
// channels. Keep the active attribute count within the WebGL2 minimum.
attribute vec4 iSh,iTr,iSkin,iHair;
#define iStyle vec4(iSh.w,iTr.w,iSkin.w,iHair.w)
attribute vec4 iDetail; // sleeve, kick, speech, age
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void hinge(inout vec2 p,inout vec2 n,vec2 pivot,float a) {
  mat2 r=rot(a); p=pivot+r*(p-pivot); n=r*n;
}
vec3 pose(vec3 p,inout vec3 n){
  float bone=abs(aTag.w),s=sign(aTag.w),phase=iMove.x,walk=min(iMove.y,1.),seat=iMove.z;
  float swing=sin(phase)*walk,run=smoothstep(1.5,3.45,iMove.y);
  float seed=abs(iStyle.w),woman=1.-step(0.,iStyle.w);
  // A little vertical travel at toe-off, without crouching at every contact.
  float bob=-.008-walk*(.052+.032*run)*swing*swing;
  float frame=fract(seed*.618034);
  if(iPose.x<-.5){
    if(bone==1.||bone==9.)hinge(p.xy,n.xy,vec2(bone==9.?-.264:.264,.42),s*swing*(bone==9.?-.55:.55));
    if(bone==8.)hinge(p.xz,n.xz,vec2(-.298,0.),sin(phase+uTime*3.)*.48);
    p.y+=.024*abs(swing)+iMove.w;
    return p;
  }
  bool ride=iPose.x>.5&&iPose.x<1.5;
  if(bone==7.)return p;
  if(bone==13.)return p+vec3(0.,bob+iMove.w,.023*cos(phase)*walk);
  if(bone==1.||bone==2.){
    // Match both distance clocks (the driver uses a longer running stride).
    // Stance is linear in distance. The swing cubic matches the foot's
    // ground velocity on both sides of contact and shortens stance at a run.
    float driverRun=smoothstep(1.7,4.8,iMove.y);
    float stride=iPose.x<0.?-12.56636*iPose.x/(4.45-2.1*driverRun):3.14159/(4.18-1.19*run);
    float stance=1.025-.372*run;
    float u=mod(phase+(s>0.?4.712389:1.570796),6.283185)*.31830989;
    float t=clamp((u-stance)/(2.-stance),0.,1.);
    float lift=walk*sin(t*3.14159);
    float footX=(.5*stance-u+2.*t*t*(3.-2.*t))*stride*walk;
    float ankle=.763+bob-lift*(.098+.205*run)*(1.32-.64*t);
    float extension=length(vec2(footX,ankle));
    float reach=min(.763,extension);
    float knee=-acos(clamp((reach*reach-.292709)/.28946,-1.,1.));
    float thigh=atan(footX,ankle)+atan(-.353*sin(knee),.41+.353*cos(knee));
    bool curb=iPose.x>3.5;
    if(ride){
      thigh=.89+s*.34*sin(phase);
      knee=-1.4+s*.32*cos(phase);
    } else {
      thigh=mix(thigh,curb?2.25:1.52,seat);
      knee=mix(knee,curb?-2.43:-1.69,seat);
    }
    if(s>0.){thigh+=iDetail.y*.76;knee-=max(0.,-iDetail.y)*.46;}
    if(bone==2.){
      float foot=1.-smoothstep(.11,.19,p.y);
      hinge(p.xy,n.xy,vec2(0.,.087),foot*(ride ? -.24 : -(thigh+knee)-.29*lift*(1.-t)));
      hinge(p.xy,n.xy,vec2(.0,.44),knee);
      if(!ride) {
        float sole=foot*(1.-seat)*(1.-abs(iDetail.y));
        p.xy+=rot(-thigh)*sole*vec2(footX,-ankle)*(1.-reach/extension);
      }
    }
    hinge(p.xy,n.xy,vec2(0.,.85),thigh);
  } else if(bone==6.){
    float r=clamp((.86-p.y)/.7,0.,1.);
    float fold=.014*sin(atan(p.z,p.x+.0001)*7.+r*.42+frame);
    p.xz*=1.+fold*r*4.;
    p.x+=swing*.64*p.z*r*(1.-seat);p.x*=1.+abs(swing)*r*.48;
    p.x+=seat*(smoothstep(.0,.19,r)*.395+max(.0,p.x)*.35);
    p.y+=seat*(min(.415,.72*r)-.05*r);
  } else {
    float armWeight=0.;
    vec3 target=iStyle.xyz;
    if(bone==3.||bone==4.){
      if(iStyle.y>0.&&s*iStyle.z>0.)armWeight=1.-smoothstep(.709,1.36,p.y);
      // Negative target heights encode a pair of grips (cart or handlebars)
      // or a pair of hands folded in prayer. Blend correction up the forearm.
      if(iStyle.y<0.&&!(ride&&s>0.&&iArm.x>1.)){
        target.y=-target.y;target.z*=s;
        if(target.z==0.){target.z=-s*.04;target.y+=s*.028;}
        armWeight=1.-smoothstep(.747,1.117,p.y);
      }
      p.z-=s*(.017+.032*smoothstep(1.29,1.41,p.y));
      vec2 a=s>0.?iArm.xy:iArm.zw;
      if(bone==4.)hinge(p.xy,n.xy,vec2(0.,1.05),a.y);
      hinge(p.xy,n.xy,vec2(0.,1.35),a.x);
      hinge(p.yz,n.yz,vec2(1.35,s*.215),s>0.?iPose.w:.068);
      p.y-=.012*smoothstep(1.31,1.42,p.y);
    }
    if(bone==5.||bone==10.||bone==11.||bone==12.){
      if(bone==10.) {
        float blink=1.-smoothstep(.015,.082,abs(mod(uTime+phase*.13,4.17)-2.));
        p.y=mix(p.y,1.604,blink*.94);
      }
      if(bone==11.)p.y+=iDetail.z*((p.y-1.535)*1.68-.004);
      if(bone==12.)p.y-=iDetail.z*.009;
      // Vary the brow arch, cheek width, jaw taper and mouth corners.
      // Keep the eyelids and the iris in the same local space while blinking.
      float child=max(0.,-iDetail.w);
      if(aTag.x==-6.) {
        p.y+=woman*.0035+(.5-frame)*.011*(1.-smoothstep(.014,.059,abs(p.z)));
        p.y+=iDetail.z*.002;
      }
      if(bone==11.||bone==12.)p.y+=smoothstep(.008,.023,abs(p.z))*(.008*frame-.002);
      if(bone==10.)p.y=1.604+(p.y-1.604)*(1.+.09*woman-.11*max(iDetail.w,0.));
      float jaw=1.-smoothstep(1.49,1.575,p.y);
      p.z*=(.861+.108*frame)*(1.+jaw*(.09-.17*woman-.16*fract(seed*.39)));
      p.x+=jaw*(.009*frame-.005*woman);
      p.y+=.009*(frame-.5)*(1.-smoothstep(1.508,1.579,p.y));
      if(p.x>.128 && p.y>1.55&&p.y<1.61)p.x+=(p.x-.128)*(.24*frame-.22*woman);
      p.y=1.59+(p.y-1.59)*(.94+.085*fract(seed*.433));
      if(aTag.x==-4.&&p.y>1.64){
        p.y+=(.002+frame*.014)*smoothstep(1.64,1.731,p.y);
        // A side part or a receding hairline on the uncovered skull.
        if(aTag.y<.71&&p.x>.055)p.y+=.018*max(iDetail.w,0.)+.009*sin(seed+p.z*23.);
        p.x+=.004*sin(p.z*41.+seed);
      }
      p=vec3(0.,1.48,0.)+(p-vec3(0.,1.48,0.))*(1.+.22*child);
      hinge(p.xy,n.xy,vec2(.01,1.5),.58*iPose.z+iDetail.z*.04);
      hinge(p.xz,n.xz,vec2(0.),iPose.y);
    }
    if(!ride)hinge(p.xz,n.xz,vec2(0.),swing*.085*smoothstep(.87,1.32,p.y)*(1.-seat));
    hinge(p.xy,n.xy,vec2(0.,.86),-iPose.z);
    float waist=1.-smoothstep(0.,.31,abs(p.y-1.07));
    float build=fract(seed*.7236)-.5;
    p.z*=1.-.07*woman*smoothstep(.9,1.31,p.y)-waist*(.038+.087*woman-.17*build);
    p.x+=waist*(.027*build+.024*max(iDetail.w,0.))*smoothstep(-.06,.09,p.x);
    if(bone==0.&&aTag.x==-1.&&p.y<.92)p.z*=1.+.03*(1.-seat);
    p.y+=.0035*(1.-walk)*sin(2.46*uTime+seed)*smoothstep(1.05,1.44,p.y);
    if(armWeight>0.){
      vec3 end=vec3(.024,.709,.215*s);vec3 dummy=vec3(0.);
      vec2 angles=s>0.?iArm.xy:iArm.zw;
      hinge(end.xy,dummy.xy,vec2(0.,1.05),angles.y);
      hinge(end.xy,dummy.xy,vec2(0.,1.35),angles.x);
      hinge(end.yz,dummy.yz,vec2(1.35,s*.215),s>0.?iPose.w:.068);
      hinge(end.xy,dummy.xy,vec2(0.,.86),-iPose.z);
      p+=armWeight*(target-end-vec3(0.,ride?.108:bob,.023*cos(phase)*walk));
    }
  }
  if(ride){p.x-=.063;p.y+=.108;}
  else {
    p.y+=iMove.w-seat*.347+bob*(1.-seat);
    if(iPose.x>3.5)p.y-=.396*seat;
    else if(iPose.x>1.5){
      float fold=iPose.x-2.;
      // Tuck feet over the sill before turning both knees forward. Dip
      // the head beneath the roof and pull wide sleeves inside the glass.
      p.y+=max(.0,.48-p.y)*fold*.62;
      p.y-=fold*.066*smoothstep(.54,1.23,p.y);
      p.z*=1.-.11*fold;
    }
    if(bone==2.)p.y=max(iPose.x>3.5?-.1:.002,p.y);
    float shift=.032*sin(1.08*uTime+seed)*(1.-walk);
    p.z+=(.023*cos(phase)*walk+shift)*smoothstep(.11,.8,p.y)*(1.-seat);
  }
  return p;
}`,es=class{mesh;buf;constructor(e,t,n,r,i){this.buf=new o(new Float32Array(t*32),32).setUsage(s);let a=0;for(let t of[`iSh`,`iTr`,`iSkin`,`iHair`,`iMove`,`iArm`,`iPose`,`iDetail`])e.setAttribute(t,new y(this.buf,4,a)),a+=4;let l=this.mesh=new c(e,n,t);l.frustumCulled=!1,r&&(l.castShadow=l.receiveShadow=!0,l.customDepthMaterial=r),l.count=0,l.instanceMatrix.setUsage(s),i.add(l)}add(e,t,n=e.kit){let r=this.mesh.count;if(r>=this.buf.count)return;this.mesh.setMatrixAt(r,t),this.mesh.count++;let i=this.buf.array,a=r*32;i.set(e.sh,a),i.set(e.tr,a+4),i.set(e.skin,a+8),i.set(e.hair,a+12),n===`niqab`?(i[a+12]=.018,i[a+13]=.016,i[a+14]=.022):n===`army`&&(i[a]=i[a+4]=.256,i[a+1]=i[a+5]=.22,i[a+2]=i[a+6]=.115),i[a+16]=e.ph,i[a+17]=e.v,i[a+18]=e.sit,i[a+19]=e.jump>0?Math.sin(e.jump*7.48)*.047:0,i[a+20]=e.arm,i[a+21]=e.elbow,i[a+22]=e.left,i[a+23]=e.bend,i[a+24]=e.animal?-1:e.cycle?1:e.kerb?4:e.st===3||e.st===6||e.st===7?2+e.sit:0,this.buf.count===1&&i[a+24]===0&&(i[a+24]=-.25/(e.scale*e.width)),i[a+25]=e.gaze,i[a+26]=e.lean,i[a+27]=e.raise;let o=e.robe||n===`officer`||n===`traffic`||n===`guard`||n===`medic`||n===`army`||n===`worker`||n===`sweep`||n===`uniform`||n===`groom`||n===`tie`||n===`football`||n===`fan`,s=e.coat||n===`tie`||n===`groom`||n===`guard`||n===`medic`||n===`army`;i[a+28]=e.site?.pitch?-1:o?s?2:-.25:+!!s,i[a+29]=e.kick,i[a+30]=e.mouth,i[a+31]=e.m===2&&e.age===1?.35:e.age,i[a+3]=i[a+7]=i[a+11]=0,!e.jump&&!e.sit&&(e.cycle||e.kit===`cart`?(i[a+3]=e.cycle?.416:.407,i[a+7]=e.cycle?-1.016:-.906,i[a+11]=.214):e.gesture===3?(i[a+3]=.218,i[a+7]=-1.143):e.kit===`phone`&&e.elbow>2.26&&(i[a+3]=.051,i[a+7]=1.571,i[a+11]=.139));let c=e.hand;if(c&&!e.jump&&!c.jump&&!e.sit){let t=c.x-e.x,n=c.z-e.z;if(t*t+n*n<.89){let r=e.age<0?.42:.58;i[a+3]=(t*e.hx+n*e.hz)*r/(e.scale*e.width),i[a+7]=(.72+.5*(c.y-e.y))/e.scale,i[a+11]=(n*e.hx-t*e.hz)*r/(e.scale*e.width)}}let l=1+(e.id||0)%997;i[a+15]=(e.m===2?-1:1)*(e.site?.pitch?l*10+e.slot+1:l)}},ts=class{scene;capacity;low;material=V(new x,{vp:uo+`

  varying vec3 vPc;varying float vInCar;`,nor:`vec3 objectNormal=normal;vec3 posed=pose(position,objectNormal);`,vm:`transformed=posed;vInCar=step(1.5,iPose.x)*(1.-step(3.5,iPose.x));
    vPc=aTag.x>=0.?aTag.xyz:(aTag.x==-1.?iSh.rgb:aTag.x==-2.?iTr.rgb:aTag.x==-3.?iSkin.rgb:aTag.x==-4.?iHair.rgb:mix(iSkin.rgb,iSh.rgb,clamp(iDetail.x,0.,1.)))*aTag.y;
    if(iDetail.x<-.5 && aTag.x==-2.){
      float shorts=smoothstep(.47,.5,position.y);
      vec3 socks=mix(iSh.rgb,iSkin.rgb,smoothstep(.25,.32,position.y));
      vPc=mix(socks,vPc,shorts);
    }
    float seed=abs(iStyle.w);
    if(aTag.x==-1.||aTag.x==-5.&&iDetail.x>.5){
      float stripe=step(.78,fract(seed*.313))*step(-.01,iDetail.x)*step(iDetail.x,1.);
      float hem=position.y+position.z*.064+position.x*.021;
      vPc*=1.-stripe*.43*smoothstep(.34,.65,cos(hem*75.));
      vPc*=.96+.04*sin(hem*52.+seed);
      if(aTag.w==0.&&position.y>1.12){
        float side=smoothstep(.07,.186,abs(position.z));
        float seam=smoothstep(.4,.98,cos(44.*position.z+12.*position.y+seed));
        vPc*=1.-side*(.086+.145*seam);
      }
      float crease=max(0.,1.-abs(position.y-1.07)*6.);
      vPc*=1.-.18*crease*(.5+.5*cos(102.*hem+15.*position.z+seed));
    }
    if(aTag.x==-1.&&aTag.w==0.&&position.x<0.){
      // Yoke and gathers across the back of the driver's shirt.
      float gather=.5+.5*cos(position.z*61.+9.*position.y);
      float top=smoothstep(1.26,1.33,position.y);
      vPc*=.86+.14*top-.135*(1.-top)*gather;
    }
    if(aTag.x==-2. && abs(aTag.w)<3.){
      float knee=1.-smoothstep(.0,.155,abs(position.y-.45));
      vPc*=.88+.18*knee+.11*smoothstep(-.03,.08,position.x);
      vPc*=1.-.16*knee*(.5+.5*sin(125.*position.y+21.*position.z));
      if(iDetail.x>=0.)vPc+=vec3(.011,.014,.018)*knee*smoothstep(.02,.069,position.x);
    }
    if(aTag.x==-2.&&aTag.w==6.) {
      vPc*=.88+.12*cos(atan(position.z,position.x+.0001)*7.+position.y*2.4);
    }
    if(aTag.x==-4.&&aTag.w==5.&&position.y>1.63) {
      vPc*=.94+.082*cos(position.z*113.+position.x*51.+seed);
    }
    if(aTag.x==-3.&&aTag.w==5.) {
      float male=step(0.,iStyle.w)*step(-.1,iDetail.w);
      float cut=fract(seed*.399);
      float density=smoothstep(.25,.76,cut);
      vec3 whiskers=mix(vec3(.024,.016,.013),vec3(.166,.135,.105),max(iDetail.w,0.));
      vPc=mix(vPc,whiskers,male*aTag.z*density*.94);
      vPc*=.82+.18*smoothstep(1.49,1.59,position.y);
      float age=max(0.,iDetail.w);
      float underEye=1.-smoothstep(.001,.016,abs(position.y-1.588));
      vPc*=1.-.22*age*underEye*(1.-smoothstep(.012,.045,abs(abs(position.z)-.038)));
      vPc*=vec3(1.,.96,.94)+vec3(0.,.04,.06)*smoothstep(1.58,1.66,position.y);
    }
    if(aTag.x<=-7.){
      int digits[10]=int[10](63,6,91,79,102,109,125,7,127,111);
      int segment=int(-aTag.x)-7;
      vec3 ink=iSh.r>.65?vec3(.37,.042,.033):vec3(.87,.85,.77);
      vPc=(digits[int(mod(seed,10.))]&(1<<segment))!=0?ink:iSh.rgb;
    }
    if(aTag.x==-6.)vPc=mix(vec3(.037,.022,.018),vec3(.102,.087,.074),max(0.,iDetail.w));
    vPc*=.69+.31*smoothstep(.04,.86,transformed.y);`,fp:`varying vec3 vPc;varying float vInCar;uniform float uSee;uniform vec3 uTaxi;`,col:`if(vInCar<.5){`+H+`}diffuseColor.rgb=vPc;`,emi:`totalEmissiveRadiance+=diffuseColor.rgb*(streetLight(normal)+vec3(.19,.145,.123)*uNight);`},`pedestrian`);depth;batches=[];extra={};small={};transform=new d;shadow;matchBall;leads;leadCount=0;lead(e,t){let n=(e.x-t.x)**2+(e.z-t.z)**2;if(n>2.35**2||this.leadCount>=96||t.jump>0)return;if(!this.leads){let e=new S;e.setAttribute(`position`,new u(new Float32Array(288),3).setUsage(s)),this.leads=new i(e,new l({color:7616806})),this.leads.frustumCulled=!1,this.scene.add(this.leads)}let r=this.leads.geometry.attributes.position,a=t.scale*t.width,o=t.x+(.325*t.hx-.299*t.hz)*a,c=t.y+.82*t.scale,d=t.z+(.325*t.hz+.299*t.hx)*a,f=e.x+e.hx*.28*e.scale-o,p=e.z+e.hz*.28*e.scale-d,m=e.y+.55*e.scale-c;for(let e=0;e<8;e++){let t=(e+1>>1)*.25;r.setXYZ(this.leadCount++,o+f*t,c+m*t-Math.max(.12,.95-.38*n)*t*(1-t),d+p*t)}}constructor(e,t,n,r=t<65){this.scene=e,this.capacity=t,this.low=r,this.depth=n?function(){let e=new f({depthPacking:C});return e.onBeforeCompile=e=>{e.uniforms.uTime=na.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
`+uo).replace(`#include <begin_vertex>`,`vec3 dummy=vec3(0.);vec3 transformed=pose(position,dummy);`)},e.customProgramCacheKey=()=>`peopleDepth`,e}():null;for(let e=0;e<6;e++)this.batch(ao(!!(e&1),e>>1),t,e<4);let i=new T({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.08,.047,.035,.42*pow(max(0.,1.-dot(v,v)),2.));}`}),a=this.shadow=new c(new ee(1.48,1.02).rotateX(-Math.PI/2),i,t);a.count=0,a.frustumCulled=!1,e.add(a)}batch(e,t,n=!0){let r=new es(e,t,this.material,n?this.depth:null,this.scene);return this.batches.push(r),r}draw(e,t,n,r,i,a){for(let e=0;e<this.batches.length;e++)this.batches[e].mesh.count=0;this.shadow.count=0,this.leadCount=0;let o=this.transform,s=this.low?5.5:this.capacity>=120?10:8.5,c=this.low?14:this.capacity>=120?27:22;if(a&&e.length){if(!this.matchBall){let e=new Z;e.oval(J,7,0,0,0,.111,.11,.111,10);for(let t=0;t<6;t++){let n=t*1.047;e.oval(q,7,.089*Math.cos(n),.027*Math.sin(3*n+.74),.089*Math.sin(n),.03,.034,.03,5)}this.matchBall=this.batch(e.end(),1)}this.matchBall.add(e[0],o.makeRotationZ(a.x+a.z).setPosition(a.x,a.y,a.z))}for(let a=0;a<e.length;a++){let l=e[a],u=l.x-t.x,d=l.z-t.z,f=u*u+d*d;if(u*n+d*r<-2||f>16384||l.st!==6&&!en(l.x,l.y+1,l.z,2.2))continue;let p=l.st===6,m=f<s*s?0:f<c*c?1:2,h=l.scale,g=l.width*h;if(p&&i){if(!i.visible)continue;i.updateMatrix(),o.makeScale(g,h,g).setPosition(l.tx,l.yLocal,l.tz).premultiply(i.matrix)}else o.set(l.hx*g,0,-l.hz*g,l.x,0,h,0,l.y,l.hz*g,0,l.hx*g,l.z,0,0,0,1),f<2200&&this.shadow.count<this.capacity&&(o.elements[13]+=.023,this.shadow.setMatrixAt(this.shadow.count++,o),o.elements[13]-=.023);l.animal&&l.leader&&f<1156&&this.lead(l,l.leader);let _=so(l);l.animal||this.batches[2*m+ +!!l.robe].add(l,o,_);let S=l.sit>.25&&l.kit===`student`?`scarf`:l.sit>.25&&(l.kit===`pack`||l.kit===`uniform`)?`plain`:l.sit>.05&&l.kit===`shopping`?`scarf`:l.sit>.05&&l.kit===`carrier`?`glasses`:_;if(m<2&&S!==`plain`){let e=this.extra[S];(e||=this.extra[S]=this.batch(lo(S),this.capacity)).add(l,o,_)}else if(m===2){let e=co[S];if(e&&(f<3025||l.animal||l.cycle||e===`cart`||e===`tray`||e===`umbrella`)){let t=this.small[e];(t||=this.small[e]=this.batch(oo(e),this.capacity,!1)).add(l,o,_)}}}this.leads&&(this.leads.visible=this.leadCount>0,this.leads.geometry.setDrawRange(0,this.leadCount),this.leadCount&&(this.leads.geometry.attributes.position.needsUpdate=!0)),O(this.shadow.instanceMatrix,this.shadow.count);for(let e=0;e<this.batches.length;e++){let t=this.batches[e];t.mesh.visible=t.mesh.count>0,t.mesh.count&&(O(t.mesh.instanceMatrix,t.mesh.count),O(t.buf,t.mesh.count))}}dispose(){for(let e of this.batches)this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.dispose();this.leads&&(this.leads.removeFromParent(),this.leads.geometry.dispose(),this.leads.material.dispose()),this.scene.remove(this.shadow),this.shadow.geometry.dispose(),this.shadow.dispose(),this.shadow.material.dispose(),this.material.dispose(),this.depth?.dispose()}},ns={rain:[[`نقطتين والمسّاحات بقت أهم من الموتور`,`Two drops and the wipers outrank the engine.`],[`أنا غسلت العربية امبارح، الغلطة غلطتي`,`Washed my car yesterday. This rain’s on me.`],[`خد بالك من البركة دي، شكلها دورين`,`That puddle looks two storeys deep.`]],dust:[[`اقفل الإزاز، الرمل دخل في الشاي`,`Windows up! There’s sand in my tea.`],[`الخماسين جابت الصحرا لحد عندنا`,`The khamaseen brought the desert to us.`],[`الجو ده عايز فلترين وتلات فوط`,`Two filters and three dusters kind of day.`]],radioChange:[[`استنى، ارجع للمحطة اللي فاتت!`,`Wait! Go back one station.`],[`أيوه كده، دي بتظبّط مزاجي`,`That’s the one. Makes my day.`]],sayes:[[`ارجع يا باشا، ارجع، بس كده!`,`Back it up, boss. There!`],[`سيب لي مطرح للعربية اللي وراك`,`Leave a spot for the car behind you.`],[`يمينك فاضي يا أسطى`,`You’re clear on the right, boss.`]],phoneBack:[[`ده هو! الصور كلها عليه، تسلم إيدك`,`That’s it! All my pictures are here. Thank you.`],[`هاخد نمرتك من على تليفوني قبل ما يضيع تاني`,`Saving your number before I lose it again.`]],radio:[[`علّي سنة، دي كانت نغمة موبايلي`,`Up a bit. That used to be my ringtone.`],[`الإذاعة دي بتفكّرني بطريق المصيف`,`This station reminds me of trips to the coast.`],[`سيبها هنا، المحطة التانية كلها إعلانات`,`Leave it here. The other one’s all ads.`]],quiet:[[`افتح الراديو، نسمع حاجة تسلّينا`,`Radio on? Give us something to listen to.`],[`ساكتين كده ليه؟ شغّل لنا حاجة`,`Awfully quiet. Put something on!`]],dawn:[[`ريحة الفول سبقت الشمس النهارده`,`Smell of fava beans beat the sunrise.`],[`شوف بتاع العيش، بدأ يومه قبلنا`,`Bread guy’s already ahead of us.`]],night:[[`القاهرة نامت وسابت لنا المفتاح`,`Cairo fell asleep and left us the key.`],[`القهوة دي عمرها ما بتقفل؟`,`Does that café ever close?`],[`النور اللي هناك ده فرن ولا حد صاحي زينا؟`,`A bakery light or someone else still up?`]],turn:[[`الملف ده اللي بيلوّش الخريطة كل مرة`,`That bend always confuses the map.`],[`خدها واسعة، الناصية دي بتخدع`,`Swing wide. That corner’s deceptive.`]],lost:[[`إحنا بنقرّب ولا بنودّع المكان؟`,`Are we getting closer or waving goodbye?`],[`أنا عارف الكشك ده. عدّينا عليه قبل كده`,`I know that kiosk. We’ve passed it before.`]],bridge:[[`فوق الكوبري الهوا له طعم تاني`,`Different breeze up on the bridge.`],[`اللي تحت الكوبري زمانه بيحسدنا`,`Bet they envy us down below.`]],change:[[`مش معايا فكة، خلّي الباقي`,`No small bills. Keep the change.`],[`معاك تفك ميتين؟ طب خلّيها على كده`,`Can you break a two hundred? Keep it then.`]],transfer:[[`حوّلت لك، بص على الرسالة`,`Sent it. Check the message.`],[`وصل التحويل؟ آخر رقمين تلاتة سبعة`,`Transfer through? Number ends in thirty-seven.`]],familiar:[[`عرفتك من اللزقة اللي ورا!`,`Recognised the sticker on the back!`],[`مش إنت اللي وصّلتني المرة اللي فاتت؟`,`Didn’t you drive me last time?`],[`أنا بقيت بحفظ نمرتك من كتر ما بركب معاك`,`I’ve memorised your plate by now.`]]},rs=[{id:`emp`,n:[`أستاذ مدحت، موظف`,`Medhat, civil servant`],m:0,pay:.95,pat:.92,hag:.45,like:`fast`,voice:130,skin:`#b98a62`,hair:`#2c2622`,top:`#8fa3b0`,acc:`tie`,w:12,hail:[[`يا أسطى! عندي ميعاد وهتأخر`,`Boss! I have an appointment and I am late`],[`الله يكرمك بسرعة، المدير واقف على الباب`,`Quickly please, my manager is standing at the door`]],chat:[[`٢٣ سنة في المصلحة وعمري ما وصلت في ميعادي`,`23 years at the ministry and I have never once arrived on time`],[`بصمة الحضور بتاعتي بقت تعرفني من الجري`,`The clock-in machine knows me by my sprint`],[`أنا بقول للمدير الطريق واقف، وهو ساكن في نفس الشارع`,`I tell my boss the road is blocked, and he lives on the same street`]]},{id:`stu`,n:[`سلمى، طالبة`,`Salma, student`],m:2,pay:.72,pat:1.2,hag:.7,like:`music`,voice:245,skin:`#c99872`,hair:`#3b5f7a`,top:`#d9a441`,acc:`hijab`,w:12,hail:[[`ممكن بسعر الطلبة؟ والنبي`,`Student price? Please?`],[`عندي امتحان ومذاكرتش، خد الطريق الطويل عادي`,`I have an exam and I did not study, take the long way, honestly`]],chat:[[`الدكتور بياخد الغياب بعد خمس دقايق، بس هو نفسه بييجي بعد ساعة`,`The professor takes attendance after five minutes, but he shows up an hour late`],[`أول مصروف الشهر كتب. آخره سندوتشات.`,`Books at the start of the month. Sandwiches by the end.`],[`أنا بذاكر في التاكسي أحسن من البيت`,`I study better in a taxi than at home`]]},{id:`hag`,n:[`الحاجة نفيسة`,`Hagga Nafisa`],m:2,pay:.8,pat:1.35,hag:.9,like:`smooth`,voice:190,skin:`#b88660`,hair:`#26262a`,top:`#26262a`,acc:`hijab`,w:11,hail:[[`يا ابني خدني معاك، رجلي مش شايلاني`,`Take me with you, son, my legs will not carry me`],[`معايا كيسين طماطم، براحة عليهم`,`I have two bags of tomatoes, go easy on them`]],chat:[[`على مهلك يا ضنايا، الدنيا ما بتجريش`,`Slowly, dear, the world is not running away`],[`متجوز؟ عندي بنت أختي مهندسة`,`Are you married? My niece is an engineer`],[`زمان المشوار ده كان بربع جنيه`,`This ride used to cost a quarter of a pound`],[`خد قرصة لسه طالعة من الفرن`,`Have a pastry, fresh from the oven`]]},{id:`tour`,n:[`مارك، سائح`,`Mark, tourist`],m:0,pay:1.9,pat:1.1,hag:.15,like:`thread`,voice:150,skin:`#e2b48f`,hair:`#b98a4a`,top:`#3f8a83`,acc:`hat`,w:7,hail:[[`هالو! تاكسي! كم؟`,`Hello! Taxi! How much?`],[`شكرًا! عايز أشوف القاهرة على حقيقتها`,`Thanks! I want to see the real Cairo`]],chat:[[`هو الخط الأبيض ده معناه إيه؟`,`What do these white lines on the road mean?`],[`في بلدنا ده اسمه حادثة، هنا اسمه ركنة`,`Back home we call that an accident. Here it is parking`],[`واو! عدّينا من هنا إزاي؟`,`Wow! How did we fit through there?`]]},{id:`groom`,n:[`كريم، عريس`,`Karim, groom`],m:0,pay:2.1,pat:.78,hag:.2,like:`fast`,voice:140,skin:`#b07f58`,hair:`#17130f`,top:`#16181c`,acc:`tie`,w:5,hail:[[`أنا العريس! القاعة مليانة وأنا لسه هنا!`,`I am the groom! The hall is full and I am still here!`],[`الحقني يا أسطى، حماتي بتعد الدقايق`,`Save me, boss, my mother-in-law is counting the minutes`]],chat:[[`البدلة مأجورة لحد نص الليل`,`The suit is rented until midnight`],[`لو وصلت متأخر هتتجوز حد تاني`,`If I arrive late she will marry someone else`],[`انت معزوم، بس وصلني الأول`,`You are invited, just get me there first`]]},{id:`biz`,n:[`مدام شيرين، التجمع`,`Madame Sherine, Tagamo3`],m:2,pay:1.55,pat:.95,hag:.25,like:`cool`,voice:215,skin:`#d3a37c`,hair:`#6b3f22`,top:`#c9b7a4`,acc:`glasses`,w:8,hail:[[`في تكييف؟ أصل عربيتي في التوكيل`,`Is there AC? My car is at the dealership`],[`مش متعودة أركب تاكسي، بس يلا`,`I do not usually take taxis, but fine`]],chat:[[`التكييف ده شغال ولا بيهزر؟`,`Is that AC working or is it joking?`],[`إحنا في الكمباوند معندناش زحمة، عندنا بوابات`,`We have no traffic in the compound, we have gates`],[`لاتيه بمية وعشرين جنيه، ومعجبنيش`,`A latte for 120 pounds, and I did not even like it`]]},{id:`mah`,n:[`حمو طيارة، نجم مهرجانات`,`Hamo Tayara, mahraganat star`],m:0,pay:1.3,pat:1.1,hag:.35,like:`thread`,voice:165,skin:`#a87850`,hair:`#d8c23a`,top:`#d63a6a`,acc:`curly`,w:8,hail:[[`يا زميلي! عندي فرح في الشارع اللي ورا`,`My guy! I have a street wedding to play`],[`طير بينا يا برنس، الجمهور مستني`,`Fly, prince, the crowd is waiting`]],chat:[[`أهو كده! سلّكها!`,`That is it! Thread it!`],[`هعملك مهرجان باسمك: أسطى الزحمة`,`I will write you a track: King of the Jam`],[`السماعات دي عايزة تتغير يا صاحبي`,`These speakers need replacing, my friend`]]},{id:`preg`,n:[`آية، حالة ولادة`,`Aya, baby on the way!`],m:2,pay:2.3,pat:.74,hag:0,like:`fast`,voice:230,skin:`#c08e68`,hair:`#7a3550`,top:`#b56a83`,acc:`hijab`,w:3,hail:[[`على المستشفى بسرعة! أنا بولد!`,`To the hospital, now! The baby is coming!`]],chat:[[`خد أي طريق! أي طريق!`,`Take any road! Any road!`],[`لو ولد هسميه على اسمك`,`If it is a boy I am naming him after you`],[`ازمر! ازمر!`,`Honk! Honk!`]]},{id:`old`,n:[`عم صلاح، على المعاش`,`Uncle Salah, retired`],m:1,pay:.85,pat:1.5,hag:.6,like:`smooth`,voice:105,skin:`#a97a54`,hair:`#d8d5cd`,top:`#8d9a8a`,acc:`turban`,w:9,hail:[[`على مهلك، ورايا العمر كله`,`Take your time, I have my whole life behind me`],[`وصّلني القهوة، الدومينو مستنية`,`Take me to the ahwa, the dominoes are waiting`]],chat:[[`أنا سوقت تاكسي أربعين سنة، والزحمة هي هي`,`I drove a taxi for forty years. Same traffic`],[`السواق الشاطر يسمع الشارع قبل ما يشوفه`,`A good driver hears the street before he sees it`],[`الكلاكس ده لغة، مش صوت`,`The horn is a language, not a noise`]]},{id:`eng`,n:[`نهى، مهندسة`,`Noha, engineer`],m:2,pay:1.1,pat:1,hag:.4,like:`smooth`,voice:225,skin:`#c4946c`,hair:`#1c1714`,top:`#3c6e71`,acc:`glasses`,w:11,hail:[[`الأبلكيشن قالي ٤٠ دقيقة انتظار، انت أحسن`,`The app said a 40-minute wait. You are better`],[`الموقع مستنيني، والخرسانة مش بتستنى`,`The site is waiting, and concrete does not wait`]],chat:[[`الطريق ده متصمم لألف عربية، وفيه خمس آلاف`,`This road was designed for a thousand cars. It has five thousand`],[`لو كل واحد ساب مسافة، الزحمة دي تفك في دقيقة`,`If everyone left a gap this jam would clear in a minute`],[`المطب ده مش في الرسومات`,`That speed bump is not on the drawings`]]}];(function(e){function t(t,n,r,i,a,o,s,c,l){let u=e.find(e=>e.id===t);e.push({...u,id:n,n:r,top:i,voice:a,pay:o,like:s,hail:c,chat:l,hair:n===`bride`?`#f7f2e6`:u.hair,w:4,pat:s===`fast`?.9:1.2,hag:o>=1.4?.15:.48})}t(`stu`,`bride`,[`دينا، عروسة`,`Dina, the bride`],`#fff6e0`,218,1.46,`fast`,[[`بالراحة عالبوكيه. أنا عادّة الورد وردة وردة.`,`Mind the bouquet. I counted every flower.`],[`فاضل مشوار واحد قبل القاعة!`,`One more stop before the wedding hall!`]],[[`المصوّر بيقول لي اتصرّفي طبيعي. وأنا طبيعي بجري.`,`The photographer said act natural. Well, I naturally run late.`],[`جزمة الفرح في الكيس. الكوتشي ده للإنقاذ.`,`Heels in the bag. These trainers are my rescue team.`],[`ماما حفظت الزغروطة وبتسمّعهالي كل شوية.`,`Mum keeps calling to rehearse her wedding trill.`]]),t(`eng`,`cat`,[`ندى والقط`,`Nada and the kitten`],`#508b80`,212,1.12,`smooth`,[[`القط في البوكس، ما تخافش.`,`Kitten’s in the carrier. We’re good.`],[`استنى أقفل الباب، عندنا راكب بيهرب.`,`Let me shut the door. We’ve got an escape artist.`]],[[`لو سمعت خرخرة ده مش الموتور.`,`That purring isn’t the engine.`],[`بصّ في المراية. شايف الودنين؟`,`Check your mirror. See the tiny ears?`],[`نام على الروشتة. هجيب الدوا من الذاكرة.`,`He fell asleep on the prescription. I’ll have to remember it.`]]),t(`emp`,`return`,[`م. عادل، راجع من الخليج`,`Adel, engineer back from the Gulf`],`#416782`,130,1.32,`smooth`,[[`فين أيام ما كنّا بندلّ بعض بالشجر؟`,`Remember when we gave directions by the trees?`],[`معلش هبص من الشباك الناحية دي.`,`Mind if I take the window on this side?`]],[[`بقالي سنين برسم بيوت، وبيتنا برسمه من الذاكرة.`,`I design houses. Ours I can draw from memory.`],[`كنت بلعب كورة بمفتاح الشقة في شرابي.`,`I used to play football with our key in my sock.`],[`كل ما أشتاق لمصر أطلب من أخويا يسجّل صوت الشارع.`,`When I missed home my brother sent me street sounds.`]]),t(`groom`,`surprise`,[`حسام، معاه سر`,`Hossam, keeping a secret`],`#653954`,160,1.21,`music`,[[`معلش، هنقف قبل البيت بشوية.`,`Could we stop a little short of the house?`],[`الهدية دي أهم من الشنطة كلها.`,`This gift matters more than the whole suitcase.`]],[[`كل شوية أفتح الشات وأقفل قبل ما أكتب.`,`I keep opening the chat and stopping myself typing.`],[`تعرف تسكت وإنت فرحان؟ أنا لأ.`,`Can you keep quiet when you’re happy? I can’t.`],[`أختي عارفة كل حاجة. من سكات كده.`,`My sister knows everything. Quietly, of course.`]]),t(`stu`,`campus`,[`ليلى، إعلام`,`Leila, media student`],`#6880ae`,232,1.16,`music`,[[`بوابة الجامعة لو سمحت، معايا الماكيت`,`Campus gate, please. Mind the model!`],[`التسليم كمان ربع ساعة والورق لسه سخن`,`Due in fifteen. The ink’s still wet.`]],[[`آخر مرة ركبت الباص حضرت المحاضرة على الموبايل`,`Last bus ride, I caught class on my phone.`],[`الماكيت ده واخد كرسي أكتر مني`,`That model has more seat than I do.`],[`مشروع تخرجي عن المواصلات. ينفع أسجّل؟`,`My thesis is on transport. Can I record?`],[`صحبتي قالت جنب البوابة. أنهي واحدة بقى؟`,`She said by the gate. Which gate though?`]]),t(`biz`,`family`,[`مها وأولادها`,`Maha and the kids`],`#76a38c`,201,1.43,`cool`,[[`الولاد ورا والشنط في الشنطة، اتفقنا؟`,`Kids in the back, bags in the boot, deal?`],[`الفيلا عند البوابة التانية، مش التالتة`,`Our villa’s by gate two, not three.`]],[[`يا عمر سيب الإزاز، الراجل لسه غاسله`,`Omar, hands off the glass. It’s clean!`],[`النادي خمس دقايق بالعربية وساعة جوه النادي`,`Five minutes to the club. An hour inside it.`],[`المسبح في البيت وهما عايزين تمرين سباحة`,`Pool at home and they want swimming lessons.`]]),t(`old`,`trade`,[`عم فوزي، تاجر جملة`,`Fawzy, wholesaler`],`#827266`,115,1.1,`thread`,[[`الكرتونة دي فيها نص المحل، وسّع لها`,`Half my shop’s in this box. Make room!`],[`رايح ألحق المخزن قبل ما يقفل`,`Got to catch the warehouse before it shuts.`]],[[`الجملة من أول دستة. إلا إنت من أول حتة`,`Wholesale from a dozen. For you, one.`],[`دي بضاعة الموسم. موسم إيه؟ لسه هنشوف`,`Seasonal stock. Which season? We’ll see.`],[`لو السايس سألك قول له بننزّل بضاعة`,`Tell the parking guy we’re unloading.`],[`الزبون فاصل معايا لحد ما نسيت سعرها`,`He haggled till I forgot my own price.`]]),t(`eng`,`doc`,[`د. منى، طوارئ`,`Dr Mona, ER`],`#eeeeec`,208,1.24,`fast`,[[`عندي نبطشية، زمايلي مستنيين التسليم`,`Change of shift. My team’s waiting.`],[`لحد باب المستشفى، لو سمحت`,`Hospital entrance, please.`]],[[`آخر مرة شربت الشاي سخن كنت في امتياز`,`My last hot tea was during my internship.`],[`كل ما أقول الليلة هادية، التليفون يرن`,`Every time I say it’s quiet, the phone rings.`],[`النهارده هنلحق نفطر قبل العشا إن شاء الله`,`Might get breakfast before dinner today.`]]),t(`stu`,`nurse`,[`سحر، تمريض`,`Sahar, night nurse`],`#438d9d`,193,1.18,`smooth`,[[`لسه مخلّصة نبطشية، صحّيني لما نوصل`,`Just off nights. Wake me when we get there.`],[`بالراحة شوية، بقالي اتناشر ساعة واقفة`,`Go easy. Twelve hours on my feet.`]],[[`الناس بتصبح عليّا وأنا رايحة أنام`,`Everyone says good morning. I’m off to bed.`],[`ابني سايب لي حتة الكنافة في التلاجة`,`My boy saved me some kunafa in the fridge.`],[`هو النهارده إيه؟ أنا داخلة من امبارح`,`What day is it? I went in yesterday.`]]),t(`emp`,`flight`,[`طارق، مسافر`,`Tarek, flying out`],`#386b75`,153,1.65,`fast`,[[`صالة تلاتة، الشنطتين دول معايا`,`Terminal three. Both bags are mine.`],[`عالمطار يا أسطى، البوردنج قرب`,`Airport, please. Boarding’s soon!`]],[[`الباسبور في جيبي. طب استنى أتأكد تاني`,`Passport in my pocket. Let me check again.`],[`شنطة ليا وشنطة طلبات القرايب`,`One bag for me. One for the relatives.`],[`قالوا لي خفيف. طلعوا عايزين حلل`,`They said a small favour. It was cookware.`]]),t(`groom`,`guest`,[`شادي، صاحب العريس`,`Shady, best man`],`#633b54`,139,1.35,`music`,[[`آخر عربية في الزفّة، خليك وراهم`,`Last car in the wedding convoy. Stay behind them.`],[`شايف العربية دي؟ خليك معاها لحد ما يركنوا`,`See that car? Follow it till they park.`]],[[`العريس بعت اللوكيشن بتاع فرح السنة اللي فاتت`,`He sent the pin for last year’s wedding.`],[`الشريط على الكبوت طار من أول ملف`,`The bonnet ribbon flew off at the first bend.`],[`أنا اللي معايا الدبل، أوعى نتوه`,`I’ve got the rings. Don’t lose them!`]]),t(`mah`,`fan`,[`زياد، مشجّع`,`Ziad, football fan`],`#be3135`,169,1.13,`fast`,[[`سبق تاكسي صاحبي وليك الحلاوة`,`Beat my mate’s taxi and there’s a bonus.`],[`صاحبي ركب مع عم صابر. نلحقهم؟`,`My mate’s in Saber’s taxi. Can we beat them?`]],[[`الحكم لسه ما نزلش وأنا معترض`,`Ref’s not even out yet and I object.`],[`التشكيل نزل. اقفل الراديو لحد ما أهدى`,`Line-up’s out. Radio off till I calm down.`],[`إحنا بنشجّع من قبل ما يعملوا الكراسي`,`We’ve been fans since before they had seats.`]]),t(`stu`,`exam`,[`ملك، تالتة ثانوي`,`Malak, final exams`],`#344565`,247,.93,`fast`,[[`اللجنة هتقفل ومعايا رقم الجلوس أهو`,`They’re closing the gates. I’ve got my exam slip!`],[`الحقني يا عمو، الامتحان النهارده مش بكرة`,`Help! The exam’s today, not tomorrow!`]],[[`لو سألتني اسمي دلوقتي هفتح الملزمة`,`Ask my name and I’ll check my notes.`],[`ماما اتصلت تسألني وصلت وأنا لسه بركب`,`Mum asked if I’m there as I was getting in.`],[`نسيت المسطرة. هو العربي فيه رسم؟`,`Forgot my ruler. Any diagrams in Arabic?`]]),t(`mah`,`parcel`,[`ياسر، توصيل طلبات`,`Yasser, dispatch`],`#df9d47`,142,1.05,`smooth`,[[`وصّل التورتة سليمة وليك حتة`,`Get this cake there upright and you get a slice.`],[`العلبة دي لعيد ميلاد. خليها عدلة`,`Birthday cake. Keep the box level.`]],[[`ببعتلك اللوكيشن تاني، ظهر عندك؟`,`Resending the pin. Got it?`],[`لو سألوك دي مفاجأة، ما تقولش تورتة`,`It’s a surprise. Don’t say cake!`],[`الكريمة ماسكة نفسها بالعافية`,`That icing’s hanging on for dear life.`]]),t(`groom`,`vip`,[`عادل، عازف كمان`,`Adel, solo violinist`],`#393549`,126,1.62,`smooth`,[[`الكمان ده أقدم مني. من غير فرامل فجأة`,`Violin’s older than me. Easy on the brakes.`],[`عندي حفلة، عايز توصيلة هادية`,`Playing tonight. A smooth ride, please.`]],[[`أنا بظبط الأوتار وإنت ظبّط الملفات`,`I’ll tune the strings. You handle the bends.`],[`صوت الموتور عندك على مقام البياتي`,`Your engine hums in Bayati.`],[`سلّم لي على اللي منجّد الكراسي`,`Give my regards to your upholsterer.`]]),t(`old`,`baker`,[`عم سيد، فرّان`,`Sayed, baker`],`#e0bc8a`,121,1.22,`cool`,[[`العيش طالع سخن. نعدّي على الفرع الأول`,`Bread’s hot. First stop, the other shop.`],[`عندي تسليمتين قبل ما العيش يبرد`,`Two drops before the bread goes cold.`]],[[`بفتح الفرن قبل ما الفجر يأذّن`,`I open up before the dawn call.`],[`الرغيف اللي بينفخ ده أنا اللي معلّمه`,`That loaf puffing up? I taught it.`],[`ريحة العيش دي هتفضل معاك لآخر الوردية`,`That bread smell will last your whole shift.`]]),t(`eng`,`phone`,[`هند، مصوّرة`,`Hind, photographer`],`#ac6480`,216,1.2,`thread`,[[`السايس لقى موبايلي! وصّلهولي عند الناصية`,`The parking guy found my phone! Bring it to the corner.`],[`موبايلي عند السايس. ممكن تجيبه؟`,`My phone’s with the parking guy. Could you bring it?`]],[[`برن عليه دلوقتي، سامعه؟`,`I’m calling it now. Hear it?`],[`عليه صور الفرح كلها. مفيش نسخة تانية`,`All the wedding photos. No backup.`],[`أنا واقفة عند الناصية، لابسة وردي`,`I’m on the corner, in pink.`]])})(rs);var is={...ns,board:[[`يلا بينا يا أسطى`,`Let’s go, boss`],[`توكل على الله`,`Off we go, God willing`],[`ربنا يسهل الطريق`,`May the road be easy`]],yes:[[`ماشي، ماشي، بس يلا`,`Fine, fine, just go`],[`غالي بس هركب`,`Expensive, but I am getting in`],[`حاضر يا سيدي`,`As you wish, sir`]],no:[[`لا يا عم، ده كتير`,`No way, that is too much`],[`ليه هو أنا مسافر؟`,`Why, am I travelling abroad?`],[`آخري اللي قلته`,`What I said is my limit`]],gone:[[`خلاص، هاخد المترو`,`Forget it, I will take the metro`],[`روح يا عم، ربنا معاك`,`Go on, God be with you`]],jam:[[`هو في إيه قدام؟`,`What is going on up there?`],[`يا دي الزحمة`,`Oh, this traffic`],[`ما تخش يمين يا أسطى`,`Why not turn right, boss?`],[`أكيد في حد عمل حادثة`,`Someone must have crashed`],[`إحنا واقفين من ساعة`,`We have been sitting here for an hour`],[`العسكري ده نايم؟`,`Is that traffic cop asleep?`]],thread:[[`يا حلاوة! عدّينا بالشعرة`,`Beautiful! We cleared it by a hair`],[`الله عليك يا فنان`,`God bless you, artist`],[`دي مش سواقة، دي جراحة`,`That is not driving, that is surgery`],[`إزاي؟! إزاي؟!`,`How?! How?!`],[`سلكت يا معلم`,`Threaded it, master`]],scrape:[[`حاسب! حاسب!`,`Careful! Careful!`],[`إيه ده؟ خبطنا!`,`What was that? We hit something!`],[`يا ساتر يا رب`,`Lord protect us`],[`ده صوت الإكصدام؟`,`Was that the bumper?`]],crash:[[`وقّف! قلبي وقف!`,`Stop! My heart stopped!`],[`إنت كويس؟`,`You OK up there?`]],horn:[[`كفاية كلاكسات، دماغي`,`Enough honking, my head`],[`الكلاكس مش هيفتح الطريق`,`The horn will not open the road`]],fast:[[`براحة شوية!`,`Slow down a little!`],[`إحنا مش في فورميلا`,`This is not Formula One`]],open:[[`أهو كده، الطريق فتح`,`There we go, the road opened up`],[`سبحان الله، شارع فاضي`,`Glory be, an empty street`]],late:[[`خلاص اتأخرت`,`That is it, I am late`],[`لو مشيت كنت وصلت`,`I would have arrived sooner on foot`],[`الوقت بيجري وإحنا واقفين`,`Time is running and we are not`]],hot:[[`الجو نار، مفيش تكييف؟`,`It is an oven in here. No AC?`],[`أنا بسيح`,`I am melting`]],good:[[`تسلم إيدك يا أسطى`,`Bless your hands, boss`],[`أحسن سواق في القاهرة`,`Best driver in Cairo`],[`خد دول علشانك`,`Here, a little extra for you`]],ok:[[`شكراً`,`Thanks`],[`وصلنا الحمد لله`,`We arrived, thank God`]],bad:[[`مش راكب معاك تاني`,`Never riding with you again`],[`حرام عليك أعصابي`,`You destroyed my nerves`]],quit:[[`نزّلني هنا! همشي أحسن`,`Let me out here! I will walk`],[`خلاص خلاص، نزّلني`,`Enough, enough, let me out`]],yell:[[`حاسب يا أسطى!`,`Watch it!`],[`فتّح يا أسطى!`,`Open your eyes, boss!`],[`إيه ده يا عم!`,`What the hell, man!`],[`مش شايف؟!`,`Can you not see?!`]],hit:[[`العربية! ده لسه دهان جديد`,`My car! That was new paint`],[`خد بالك من الجنب!`,`Watch the side!`],[`معلش معلش، جت سليمة`,`Never mind, no harm done`],[`طب بص في المراية!`,`Check your mirror!`]],far:[[`المشوار ده آخر الدنيا، بس بدفع كويس`,`It is the end of the earth, but I pay well`],[`محدش راضي يروح هناك، انت أملي`,`Nobody will go there. You are my last hope`]]},as=[{id:`sat`,n:[`السبت: وسط البلد`,`Saturday: Downtown`],sub:[`يوم عادي. اتعلم الزحمة قبل ما تتعلمك`,`An ordinary day. Learn the jam before it learns you`],start:14,rent:155,pay:1,density:.82,zone:`downtown`,icon:`🚕`,beats:[{h:15,m:[`ساعة الذروة بدأت. الشوارع الجانبية صاحبتك`,`Rush hour is starting. Side streets are your friends`]}]},{id:`sun`,n:[`الأحد: المدارس`,`Sunday: school run`],sub:[`كل باص مدرسة هيقف في نص الشارع`,`Every school bus will stop mid-street`],start:13,rent:150,pay:1.05,density:1.02,zone:`nasr`,icon:`🎒`,beats:[{h:14,m:[`المدارس خرجت! مدينة نصر وقفت`,`Schools are out! Nasr City has stopped`],do:`surge`},{h:16.5,m:[`العيال روّحت. خد نفسك`,`The kids are home. Breathe`],do:`calm`}]},{id:`mon`,n:[`الاثنين: مطرة`,`Monday: rain`],sub:[`نقطتين ميّه والقاهرة بتغرق. الأجرة أغلى، سيب مسافة`,`Two drops and Cairo floods. Higher fares, leave a gap`],start:14,rent:175,pay:1.35,density:1.08,rain:1,zone:`mohandessin`,icon:`🌧️`,beats:[{h:17,m:[`المطرة بتزيد. سيب مسافة`,`The rain is getting heavier. Leave a gap`]}]},{id:`tue`,n:[`الثلاثاء: ماتش القمة`,`Tuesday: the derby`],sub:[`قبل الماتش زحمة، وقت الماتش فاضي، وبعده جنان`,`Jammed before kick-off, empty during, madness after`],start:15,rent:170,pay:1.15,density:1.1,zone:`abbasseya`,icon:`⚽`,beats:[{h:16,m:[`الجماهير رايحة الاستاد`,`The fans are heading to the stadium`],do:`surge`},{h:19,m:[`صفارة البداية! الشوارع فضيت`,`Kick-off! The streets are empty`],do:`empty`},{h:20.8,m:[`خلص الماتش! كلاكسات للصبح`,`Full time! Horns until morning`],do:`surge`}]},{id:`wed`,n:[`الأربعاء: خماسين`,`Wednesday: khamaseen`],sub:[`تراب في كل حتة. سوق بالإحساس`,`Dust everywhere. Drive by feel`],start:13,rent:165,pay:1.3,density:.95,dust:1,zone:`giza`,icon:`🌪️`,beats:[{h:15.5,m:[`العاصفة تقيلة. افتح النور`,`The storm is heavy. Lights on`]}]},{id:`thu`,n:[`الخميس: ليلة الأفراح`,`Thursday: wedding night`],sub:[`كل عرسان مصر على كوبري واحد`,`Every couple in Egypt on one bridge`],start:16,rent:185,pay:1.25,density:1.18,zone:`zamalek`,icon:`💍`,beats:[{h:18.5,m:[`الزفّات نزلت. كل العرايس على النيل`,`The wedding parades are out. Every bride is on the Nile`],do:`surge`}]},{id:`fri`,n:[`الجمعة: لمّة العيلة`,`Friday: family visits`],sub:[`القطارات وصلت. لمّة الجمعة مستنية أهلها`,`The trains are in. Families are waiting for their visitors`],start:14,rent:210,pay:1.6,density:1.1,zone:`ramses`,icon:`🚆`,beats:[{h:14.5,m:[`قطر إسكندرية وصل. في شغل عند المحطة`,`The Alexandria train is in. Look for fares at the station`],do:`surge`},{h:20.5,m:[`الزيارات خلصت. كل واحد راجع على بيته`,`Time to head home after the family visits`],do:`calm`}]}],os=[{id:`gada`,t:`taxiold`,n:[`الجدعة ٧٤`,`El Gada3a 74`],d:[`بالوردية لحد ما تشتريها من الجراج`,`Rented by the shift until you buy it out`],price:0,accel:5,vmax:27,turn:1.08,grip:.95,tough:1.1,seats:1,cool:.85},{id:`beda`,t:`taxi`,n:[`البيضا`,`El Beida`],d:[`ملكك من غير إيراد. تكييف وأجرة أعلى`,`Yours rent-free. AC and better fares`],price:1850,accel:6,vmax:32,turn:1,grip:1.05,tough:1,seats:1.12,cool:1.15},{id:`tok`,t:`tuktuk`,n:[`التوكتوك`,`The Toktok`],d:[`بيعدي من خرم الإبرة، بس بطيء`,`Threads a needle, but slow`],price:1250,accel:5.2,vmax:17,turn:1.35,grip:.9,tough:.6,seats:.8,cool:1.3},{id:`mic`,t:`micro`,n:[`الميكروباص`,`The Microbus`],d:[`محدش بيقف قصاده. شحنة ركاب بأجرة مضاعفة`,`Nobody stands in its way. A full load pays double`],price:3300,accel:5.2,vmax:30,turn:.95,grip:.95,tough:1.8,seats:1.9,cool:.9},{id:`bas`,t:`suv`,n:[`الباشا`,`El Basha`],d:[`زباين التجمع بيحبوها`,`Tagamo3 customers love it`],price:5100,accel:7.2,vmax:38,turn:.96,grip:1.15,tough:1.4,seats:1.55,cool:1.4}],ss=[{id:`seat`,n:[`كسوة كراسي`,`Seat covers`],d:[`راحة أكتر، بقشيش أعلى ٢٥٪ لكل مستوى`,`25% extra comfort tips per level`],price:[75,210,420],icon:`💺`},{id:`ac`,n:[`تكييف موفّر`,`Efficient AC`],d:[`بنزين وسخونة أقل والزبون يستحمل أكتر`,`Less fuel and heat, more patience with AC on`],price:[125,285],icon:`❄️`},{id:`sound`,n:[`سماعات`,`Speakers`],d:[`شغّل الراديو لبقشيش أعلى، خصوصًا لعشاق الأغاني`,`Play the radio for tips, especially from music fans`],price:[95,230],icon:`🔊`},{id:`sign`,n:[`استيكر عاكس`,`Reflective sticker`],d:[`الزباين بيعرفوك بالليل ويدّوك بقشيش أكتر`,`Night riders recognise you and tip more`],price:[145],icon:`✨`},{id:`licence`,n:[`رخصة تشغيل`,`Dispatch permit`],d:[`طلبات أكتر و٦٪ زيادة في الاتفاق. رخصة لكل سواق معاك`,`More calls and 6% higher negotiated fares. One permit per hired driver`],price:[280,510,860],icon:`🪪`},{id:`title`,n:[`تمليك الجدعة`,`Buy out El Gada3a`],d:[`ادفع مرة واحدة ومفيش إيراد تاني. أي عربية بتشتريها ملكك`,`End shift rent on the starter cab. Purchased cars are rent-free`],price:[980],icon:`🔑`},{id:`cool`,n:[`ردياتير`,`Radiator`],d:[`الموتور يستحمل الزحمة والتكييف`,`The engine survives jams with the AC on`],price:[115,295,585],icon:`🌡️`},{id:`tyre`,n:[`كاوتش`,`Tyres`],d:[`يمسك في المطرة ويلف أسرع`,`Grips in the rain and turns quicker`],price:[155,380,740],icon:`🛞`},{id:`brake`,n:[`تيل فرامل`,`Brake pads`],d:[`مسافة وقوف أقصر حتى في المطرة`,`Shorter stopping distance, even in rain`],price:[135,315,625],icon:`🛑`},{id:`eng`,n:[`عمرة موتور`,`Engine rebuild`],d:[`ينطلق أسرع لما الطريق يفتح`,`Pulls away harder when a gap opens`],price:[185,440,890],icon:`⚙️`},{id:`horn`,n:[`كلاكس بحري`,`Ship horn`],d:[`ناس أكتر توسّعلك`,`More drivers let you in`],price:[100,245,495],icon:`📯`},{id:`bump`,n:[`إكصدام حديد`,`Steel bumper`],d:[`الخبطة ما توقفكش بسهولة`,`Hits slow you down less`],price:[120,270,575],icon:`🛡️`},{id:`map`,n:[`تطبيق الزحمة`,`Traffic app`],d:[`يرسملك أسرع طريق مش أقصر طريق`,`Shows the fastest route, not the shortest`],price:[240],icon:`📱`}],cs=[[`ما تبصليش كده`,`Do not look at me like that`],[`سيبها على الله`,`Leave it to God`],[`يا رايح كتّر من الفضايح`,`Go on, make a scene`],[`بحبك يا زحمة`,`I love you, traffic`],[`الصبر مفتاح الكوبري`,`Patience is the key to the bridge`],[`متزمرش، أنا زهقان زيك`,`Do not honk, I am bored too`],[`سواق ومزاجي عالي`,`Driver in a fine mood`],[`رضا الوالدين`,`My parents’ blessing`]],ls=[[0,[`سواق جديد`,`New driver`]],[400,[`أسطى`,`Osta`]],[1200,[`أسطى قديم`,`Seasoned osta`]],[2800,[`معلم الشارع`,`Master of the street`]],[6e3,[`حافظ البلد`,`Knows every alley`]],[12e3,[`ملك الزحمة`,`King of the jam`]]],us=[[`في السواقة الحرة افتح قايمة الوقفة وصوّر معالم القاهرة`,`Free drive · Pause to hunt for Cairo photos`],[`٣ تسليكات ورا بعض في ٨ ثواني ليهم حلاوة`,`Chain 3 passes less than 8s apart for a bonus`],[`وردية وحشة؟ صاحب الجراج هيخفّض الإيراد المرة الجاية`,`Short on rent? The garage discounts your next attempt.`],[`المشاوير بعد نص الليل أقل، بس الاتفاق أحلى`,`Fewer calls after midnight, better negotiated fares.`],[`ثبّت رجلك عالفرامل براحة مع التورتة والكمان`,`Brake gently for the cake and the violin.`],[`كل مشوار في نفس المنطقة بيعلّي سمعتك وأجرتك`,`Local reputation raises your negotiated fares.`],[`أول كيلو داخل في فتحة العداد`,`The first kilometre is included on the meter.`],[`كلاكس قصير: اللي جنبك يوسّعلك. كلاكس طويل: الزبون يزهق`,`Short honk: people let you in. Long honk: your passenger gets annoyed`],[`قرّب من العربيات من غير ما تلمس، كل تسليكة بفلوس`,`Pass close without touching. Every tasleeka pays`],[`الأحمر على الخريطة يعني زحمة. لف من الشارع الجانبي`,`Red on the map means jammed. Go around by a side street`],[`لو الموتور سخن، اقفل التكييف وامشي`,`If the engine overheats, turn the AC off and keep moving`],[`الميكروباص مش هيوسّعلك. ماتحاولش`,`Microbuses will not let you in. Do not try`],[`قول «زوّد» لو الطريق أحمر، الزبون عارف`,`Ask for more if the route is red. The passenger knows`]],Q={v:2,regulars:{},districts:{},badges:[],records:{},relief:0,lang:`ar`,money:0,day:0,week:0,xp:0,car:`gada`,cars:[`gada`],upg:{},best:0,combo:0,passes:0,trips:0,sticker:1,quality:`auto`,sfx:1,mus:.6,amb:.85,steer:`stick`,auto:!1,cam:0,tut:!1,daily:{},zone:`downtown`,station:1};function ds(e){let t;try{t=JSON.parse(e||`{}`)}catch{t={}}(!t||typeof t!=`object`||Array.isArray(t))&&(t={});let n={...Q};for(let e of[`money`,`day`,`week`,`xp`,`best`,`combo`,`passes`,`trips`,`relief`,`sticker`,`cam`,`station`])Number.isSafeInteger(t[e])&&t[e]>=0&&(n[e]=t[e]);n.day>=as.length&&(n.day=0),n.station>=tt.length&&(n.station=Q.station),n.sticker>=cs.length&&(n.sticker=Q.sticker),n.cam>3&&(n.cam=0),n.relief=Math.min(n.relief,3);for(let e of[`auto`,`tut`,`large`])typeof t[e]==`boolean`&&(n[e]=t[e]);for(let e of[`sfx`,`mus`,`amb`])Number.isFinite(t[e])&&(n[e]=Math.min(1,Math.max(0,t[e])));t.amb==null&&Number.isFinite(t.sfx)&&(n.amb=n.sfx),t.lang===`en`&&(n.lang=`en`),t.steer===`tilt`&&(n.steer=`tilt`),typeof t.zone==`string`&&(n.zone=t.zone),[`auto`,`low`,`medium`,`high`,`ultra`].includes(t.quality)&&(n.quality=t.quality),[`system`,`reduced`,`full`].includes(t.motion)&&(n.motion=t.motion),[`auto`,`30`,`battery`].includes(t.power)&&(n.power=t.power),n.cars=os.filter(e=>e.id===Q.car||Array.isArray(t.cars)&&t.cars.includes(e.id)).map(e=>e.id),n.cars.includes(t.car)&&(n.car=t.car),n.badges=Array.isArray(t.badges)?t.badges.filter(e=>typeof e==`string`):[];for(let e of[`regulars`,`districts`,`daily`,`records`]){let r=Object.entries(t[e]??{}).filter(([,t])=>Number.isSafeInteger(t)&&(e===`daily`||Number(t)>=0));n[e]=Object.fromEntries(r)}n.upg={};for(let e of ss){let r=t.upg?.[e.id];Number.isInteger(r)&&r>0&&(n.upg[e.id]=Math.min(e.price.length,r))}return n}function ec(){try{return localStorage.getItem(`zahma`)}catch{return null}}var $=ec(),tc=ds($),nc=ds($),rc=()=>{try{let e=ec();if(e&&e!==$){let t=ds(e);for(let e of Object.keys(t))JSON.stringify(tc[e])===JSON.stringify(nc[e])&&Object.assign(tc,{[e]:t[e]})}let t=JSON.stringify(tc);localStorage.setItem(`zahma`,t),$=t,nc=JSON.parse(t)}catch{}};export{O as A,sn as C,ct as D,tn as E,en as O,un as S,cn as T,V as _,is as a,la as b,cs as c,ts as d,H as f,ca as g,eo as h,as as i,dt as k,us as l,da as m,rc as n,rs as o,na as p,os as r,ls as s,tc as t,ss as u,to as v,an as w,ar as x,ua as y};