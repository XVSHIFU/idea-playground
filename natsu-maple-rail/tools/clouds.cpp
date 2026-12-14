// July. Build a circular belt of convective clouds. Lengths in angular texels.
// Bake once, including an oblique optical depth sweep. At run time sample the
// belt from a fixed world frame, separately from ground and higher cloud decks.
#include <algorithm>
#include <cmath>
#include <random>
#include <vector>
#include <cstdio>
using namespace std;
const int W=6144,H=576,D=220;
const float pi=M_PI;
float lattice[128*128*128];
inline float value(int x,int y,int z){return lattice[(x&127)+((y&127)<<7)+((z&127)<<14)];}
inline float mix(float a,float b,float t){return a+(b-a)*t;}
inline float sat(float x){return min(1.f,max(0.f,x));}
inline float curve(float x){return x*x*(3-2*x);}
float noise(float x,float y,float z){
 int a=floor(x),b=floor(y),c=floor(z);
 x=curve(x-a);y=curve(y-b);z=curve(z-c);
 auto slice=[&](int i) {
  return mix(mix(value(a,b,i),value(a+1,b,i),x),mix(value(a,b+1,i),value(a+1,b+1,i),x),y);
 };
 return mix(slice(c),slice(c+1),z);
}
struct Puff{float x,y,z,r,h,d;};
struct Bank{float angle,w,h,base;};
vector<Puff> cells;
unsigned char pixels[H][W][3];
mt19937 engine(19139);
float roll(float a,float b){return a+(b-a)*float(engine())/4294967296.f;}
int main(){
 for(auto &v:lattice)v=roll(-1,1);
 for(Bank b:vector<Bank>{{-2.925,230,114,58},{-2.27,403,305,65},{-1.61,188,85,121},{-1.21,186,126,92},{-.54,490,339,74},{-.14,219,153,55},{.325,222,72,124},{1.16,366,202,69},{1.63,238,104,82},{2.02,121,59,128},{2.51,415,348,66},{3.01,155,65,120}}){
   float mid=.5f*W+b.angle*W/(2*pi),lean=roll(-.27,.22)*b.w;
   auto add=[&](float x,float y,float z,float r,float h,float d){
     cells.push_back({x,y,z,r,h,d});
     int n=round(r*.29f);
     for(int k=0;k<n;k++){
       float angle=roll(0,2*pi),a=roll(-.49,1.28),f=roll(.16,.57);
       cells.push_back({x+cosf(angle)*r*cosf(a)*.93f,y+h*sinf(a)*.915f,z+sinf(angle)*d*cosf(a)*.89f,r*f,h*f*roll(.63,1.12),d*f});
     }
   };
   for(int i=0;i<42;i++){
     float t=roll(-1,1),r=roll(.061,.27)*b.w*(1-.62*abs(t));
     float h=min(b.h*.44f,r*roll(.41,1.04));
     add(mid+t*b.w,b.base+h*roll(.27,1.1),roll(60,160),r,h,min(55.f,r*roll(.65,1.3)));
   }
   for(int j=0;j<11;j++){
     float t=roll(-.64,.64),peak=(1-abs(t)*1.18)*roll(.44,.88);
     if(!j){t=0;peak=.935;}
     float x=mid+lean+b.w*t,z=roll(59,151);
     float width=b.w*roll(.13,.295);
     for(int i=0;i<5;i++){
       float f=peak*(.18+i*.182);
       float r=width*roll(.68,1.11)*(1.35-f*.75);
       add(x+b.h*.111*f+roll(-.37,.37)*r,b.base+b.h*f,z+roll(-18,18),r,
           min(r*roll(.79,1.39),b.h*roll(.21,.36)),min(r,49.f));
     }
   }
 }
 // Work in strips with a guard on the sun side.
 #pragma omp parallel for schedule(dynamic)
 for(int tile=0; tile<W; tile+=256) {
   const int N=512;
   vector<float> medium(N*D*H,0);
   const int off=tile-128;
   for(auto c:cells) {
     if(c.x+c.r<off||c.x-c.r>off+N)continue;
     int x0=max(0,int(c.x-off-c.r)),x1=min(N,int(c.x-off+c.r+1));
     for(int y=max(15,int(c.y-c.h));y<min(H,int(c.y+c.h+1));y++)
       for(int z=max(0,int(c.z-c.d));z<min(D,int(c.z+c.d+1));z++){
          float a=(y-c.y)/c.h,b=(z-c.z)/c.d,p=1-a*a-b*b;
          if(p<=0)continue;
          float *v=medium.data()+(y*D+z)*N;
          for(int x=x0;x<x1;x++){
             float u=(off+x-c.x)/c.r;
             v[x]=max(v[x],(p-u*u)*min(30.f,c.r*.52f)+2.3f);
          }
       }
   }
   vector<float> field(N*H*D);
   for(int y=5;y<H-1;y++)for(int z=2;z<D-1;z++)for(int x=4;x<N-4;x++){
      int k=(y*D+z)*N+x;
      if(medium[k]==0 && medium[k-3]+medium[k+3]+medium[k-N]+medium[k+N]+medium[k-N*D]+medium[k+N*D]==0) continue;
      float a=(off+x)*.0265f,b=y*.0265f,c=z*.0265f;
      int dx=round(noise(a,b,c)*10+noise(2.83*a,2.83*b,2.83*c)*4);
      int dy=round(noise(a,b+29,c)*9+noise(2.13*a,2.13*b+4,2.13*c)*5);
      float d=medium[(clamp(y+dy,0,H-1)*D+z)*N+clamp(x+dx,0,N-1)];
      if(d==0) continue;
      float f=d-5.4+5.1*noise(a+47,b,c);
      if(f<9) {
       float s=1.92,w=5;
       for(int j=0;j<5;j++){
         f+=w*noise(a*s+11,b*s,c*s);
         s*=2.09;w*=.63;
       }
      }
      float density=curve(sat(f*.19f))*curve(sat((y-33+noise(a,b,c)*12)*.028f));
      field[k]=density*curve(sat(min(z,D-z)*.037f));
   }
   // Optical depth from the sun to each cell, then from the eye.
   vector<float> above(N*D),next(N*D);
   float sx[N],sz[N];
   for(int x=0;x<N;x++){
     float a=.81849f-((off+x)*2*pi/W-pi);
     sx[x]=1.42*sinf(a);sz[x]=-1.42*cosf(a);
   }
   for(int y=H-1;y>=0;y--){
     for(int z=2;z<D-2;z++)for(int x=2;x<N-2;x++){
       float tx=x+sx[x],tz=z+sz[x];
       int a=int(tx),b=int(tz),i=a+b*N,j=z*N+x,k=y*D*N+j;
       float optical=mix(mix(above[i],above[i+1],tx-a),mix(above[i+N],above[i+N+1],tx-a),tz-b);
       next[j]=optical+field[k];
       medium[k]=.63*expf(-.162*optical)+.37*expf(-.028*optical);
     }
     above.swap(next);
     for(int x=128;x<384;x++){
       float tr=1,s=0,powder=0;
       for(int z=0;z<D&&tr>.002;z++){
         int k=(y*D+z)*N+x;
         if(field[k]<=0)continue;
         float delta=1-expf(-.194*field[k]);
         s+=delta*tr*medium[k];
         powder+=delta*tr*(1-field[k]);
         tr*=1-delta;
       }
       // Fade only the two tiny tails reaching the meridian to zero.
       // This seam lies in the clear interval between the large banks.
       float end=curve(sat(min(x+off,W-1-x-off)/40.f));
       s*=end;powder*=end;tr=1-(1-tr)*end;
       auto rgb=pixels[H-1-y][x+off];
       rgb[0]=round(255*sat(s));
       rgb[1]=round(255*sat(1-tr));
       rgb[2]=round(255*sat(powder));
     }
   }
 }
 fwrite(pixels,1,sizeof pixels,stdout);
}
